"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, AlertCircle, CheckCircle } from "lucide-react"
import { sendMessage } from "@/app/actions/messaging"
import { createClient } from "@/lib/supabase/client"

interface Message {
  id: string
  message_text: string
  sender_type: "client" | "talent"
  is_read: boolean
  created_at: string
}

export function ChatWindow({
  conversationId,
  talentProfile,
  currentUserType,
}: {
  conversationId: string
  talentProfile: any
  currentUserType: "client" | "talent"
}) {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [blockedWarning, setBlockedWarning] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const supabase = createClient()

  // Load messages
  useEffect(() => {
    loadMessages()

    // Subscribe to new messages (Supabase Realtime)
    const channel = supabase
      .channel(`conversation-${conversationId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message])
          scrollToBottom()
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [conversationId])

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  async function loadMessages() {
    const { data } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })

    if (data) setMessages(data)
  }

  async function handleSend() {
    if (!newMessage.trim()) return

    setSending(true)
    setBlockedWarning(false)

    try {
      const result = await sendMessage(conversationId, newMessage, currentUserType)

      if (result.blockedContent) {
        setBlockedWarning(true)
      }

      setNewMessage("")
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="flex flex-col h-[600px] bg-white border border-gray-200 rounded-lg">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-200 bg-[#2C2C2C] text-white rounded-t-lg">
        <Avatar className="h-10 w-10">
          <AvatarImage src={talentProfile.profile_image || "/placeholder.svg"} />
          <AvatarFallback>{talentProfile.full_name?.[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-semibold">{talentProfile.full_name}</h3>
          <p className="text-sm text-gray-300">{talentProfile.stage_name}</p>
        </div>
        {talentProfile.is_verified && (
          <Badge className="bg-[#C4D600] text-[#2C2C2C]">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender_type === currentUserType ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[70%] rounded-lg p-3 ${
                msg.sender_type === currentUserType ? "bg-[#C4D600] text-[#2C2C2C]" : "bg-gray-100 text-gray-900"
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{msg.message_text}</p>
              <span className="text-xs opacity-70 mt-1 block">
                {new Date(msg.created_at).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Warning */}
      {blockedWarning && (
        <div className="mx-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-yellow-900">Contact Info Blocked</p>
            <p className="text-yellow-700">Please keep all communication on platform for your protection.</p>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <Textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 min-h-[60px] resize-none"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
          />
          <Button
            onClick={handleSend}
            disabled={sending || !newMessage.trim()}
            className="bg-[#C4D600] text-[#2C2C2C] hover:bg-[#a8b800] h-[60px] px-6"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          All transactions must go through our platform for escrow protection
        </p>
      </div>
    </div>
  )
}
