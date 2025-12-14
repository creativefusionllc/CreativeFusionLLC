import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageCircle, Clock } from "lucide-react"
import Link from "next/link"

export default async function MessagesPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect("/login")

  // Get client
  const { data: client } = await supabase.from("clients").select("id").eq("user_id", user.id).single()

  if (!client) redirect("/login")

  // Get conversations
  const { data: conversations } = await supabase
    .from("conversations")
    .select(`
      *,
      talent:talent_profiles(*)
    `)
    .eq("client_id", client.id)
    .order("last_message_at", { ascending: false })

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-[#2C2C2C] mb-8">Messages</h1>

          {!conversations || conversations.length === 0 ? (
            <Card className="p-12 text-center">
              <MessageCircle className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No conversations yet</h3>
              <p className="text-gray-600 mb-6">Start chatting with talent from our marketplace</p>
              <Link href="/talent">
                <button className="bg-[#C4D600] text-[#2C2C2C] px-6 py-3 rounded-lg hover:bg-[#a8b800] font-semibold">
                  Browse Talent
                </button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {conversations.map((conv) => (
                <Link key={conv.id} href={`/messages/${conv.id}`}>
                  <Card className="p-4 hover:shadow-lg transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-14 w-14">
                        <AvatarImage src={conv.talent.profile_image || "/placeholder.svg"} />
                        <AvatarFallback>{conv.talent.full_name?.[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{conv.talent.full_name}</h3>
                          {conv.talent.is_verified && (
                            <Badge className="bg-[#C4D600] text-[#2C2C2C] text-xs">Verified</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-1">{conv.last_message}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          {conv.last_message_at
                            ? new Date(conv.last_message_at).toLocaleDateString()
                            : "No messages yet"}
                        </div>
                      </div>
                      {conv.unread_count_client > 0 && (
                        <Badge className="bg-[#C4D600] text-[#2C2C2C]">{conv.unread_count_client}</Badge>
                      )}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
