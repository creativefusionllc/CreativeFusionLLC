"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function getOrCreateConversation(talentId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  // Get client_id from clients table
  const { data: client } = await supabase.from("clients").select("id").eq("user_id", user.id).single()

  if (!client) throw new Error("Client not found")

  // Check if conversation exists
  const { data: existing } = await supabase
    .from("conversations")
    .select("*")
    .eq("client_id", client.id)
    .eq("talent_id", talentId)
    .single()

  if (existing) return existing

  // Create new conversation
  const { data: newConv, error } = await supabase
    .from("conversations")
    .insert({
      client_id: client.id,
      talent_id: talentId,
      status: "active",
    })
    .select()
    .single()

  if (error) throw error
  return newConv
}

export async function sendMessage(conversationId: string, messageText: string, senderType: "client" | "talent") {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  // Check for blocked patterns
  const { data: patterns } = await supabase
    .from("blocked_patterns")
    .select("pattern, pattern_type")
    .eq("is_active", true)

  let blockedContent = false
  patterns?.forEach((p) => {
    const regex = new RegExp(p.pattern, "gi")
    if (regex.test(messageText)) {
      blockedContent = true
      messageText = messageText.replace(regex, "[BLOCKED]")
    }
  })

  // Insert message
  const { data: message, error } = await supabase
    .from("messages")
    .insert({
      conversation_id: conversationId,
      sender_id: user.id,
      sender_type: senderType,
      message_text: messageText,
      is_read: false,
    })
    .select()
    .single()

  if (error) throw error

  // Update conversation last message
  await supabase
    .from("conversations")
    .update({
      last_message: messageText.substring(0, 100),
      last_message_at: new Date().toISOString(),
      ...(senderType === "client"
        ? { unread_count_talent: supabase.rpc("increment") }
        : { unread_count_client: supabase.rpc("increment") }),
    })
    .eq("id", conversationId)

  revalidatePath("/messages")

  return { message, blockedContent }
}

export async function sendQuote(
  conversationId: string,
  talentId: string,
  clientId: string,
  quoteData: {
    serviceDescription: string
    baseAmount: number
    usageRights: string
    deliverables: string
    timeline: string
  },
) {
  const supabase = await createClient()

  const platformCommission = 15 // 15% commission
  const platformFee = (quoteData.baseAmount * platformCommission) / 100
  const totalAmount = quoteData.baseAmount + platformFee

  const { data: quote, error } = await supabase
    .from("talent_quotes")
    .insert({
      conversation_id: conversationId,
      talent_id: talentId,
      client_id: clientId,
      service_description: quoteData.serviceDescription,
      base_amount: quoteData.baseAmount,
      platform_fee: platformFee,
      total_amount: totalAmount,
      platform_commission_percent: platformCommission,
      usage_rights: quoteData.usageRights,
      deliverables: quoteData.deliverables,
      timeline: quoteData.timeline,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    })
    .select()
    .single()

  if (error) throw error

  // Send quote message
  await sendMessage(
    conversationId,
    `📋 Quote sent: ${quoteData.serviceDescription} - AED ${totalAmount.toFixed(2)} (incl. 15% platform fee)`,
    "talent",
  )

  revalidatePath("/messages")
  return quote
}

export async function acceptQuote(quoteId: string) {
  const supabase = await createClient()

  const { data: quote } = await supabase.from("talent_quotes").select("*").eq("id", quoteId).single()

  if (!quote) throw new Error("Quote not found")

  // Update quote status
  await supabase
    .from("talent_quotes")
    .update({
      status: "accepted",
      accepted_at: new Date().toISOString(),
    })
    .eq("id", quoteId)

  revalidatePath("/messages")
  return { success: true, quote }
}
