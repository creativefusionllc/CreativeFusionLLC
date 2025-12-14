import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { clientId, title, body, type } = await request.json()

    // Store notification in database
    const { data, error } = await supabase
      .from("notifications")
      .insert({
        client_id: clientId,
        title,
        body,
        type,
        read: false,
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ success: true, notification: data })
  } catch (error) {
    console.error("Notification error:", error)
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
  }
}
