import { createClient } from "@/lib/supabase/server"

export async function getOrCreateClient(userId: string, userEmail?: string, userMetadata?: Record<string, string>) {
  const supabase = await createClient()

  let { data: client } = await supabase.from("clients").select("*").eq("user_id", userId).maybeSingle()

  if (!client && userEmail) {
    const { data: clientByEmail } = await supabase.from("clients").select("*").eq("email", userEmail).maybeSingle()

    if (clientByEmail) {
      // Update existing client with the user_id
      const { data: updatedClient } = await supabase
        .from("clients")
        .update({ user_id: userId })
        .eq("id", clientByEmail.id)
        .select()
        .single()

      client = updatedClient || clientByEmail
    }
  }

  if (!client) {
    const { data: newClient, error: insertError } = await supabase
      .from("clients")
      .insert({
        user_id: userId,
        name: userMetadata?.name || userEmail?.split("@")[0] || "Client",
        email: userEmail || "",
        company_name: userMetadata?.company || "",
        phone: userMetadata?.phone || "",
        wallet_balance: 0,
        points_balance: 0,
      })
      .select()
      .single()

    if (!insertError && newClient) {
      client = newClient
    }
  }

  return client
}
