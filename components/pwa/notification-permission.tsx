"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Bell, X } from "lucide-react"

export function NotificationPermission() {
  const [showPrompt, setShowPrompt] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission | null>(null)

  useEffect(() => {
    if (!("Notification" in window)) return

    setPermission(Notification.permission)

    if (Notification.permission === "default") {
      const hasSeenPrompt = localStorage.getItem("notification-prompt-seen")
      if (!hasSeenPrompt) {
        setTimeout(() => setShowPrompt(true), 10000)
      }
    }
  }, [])

  const handleEnable = async () => {
    const result = await Notification.requestPermission()
    setPermission(result)
    setShowPrompt(false)
    localStorage.setItem("notification-prompt-seen", "true")

    if (result === "granted") {
      new Notification("Notifications Enabled", {
        body: "You'll receive updates about your bookings and promotions.",
        icon: "/icons/icon-192x192.jpg",
      })
    }
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    localStorage.setItem("notification-prompt-seen", "true")
  }

  if (!showPrompt || permission !== "default") return null

  return (
    <div className="fixed top-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white rounded-2xl shadow-2xl border p-4 z-50 animate-fade-in-up">
      <button onClick={handleDismiss} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
        <X className="h-5 w-5" />
      </button>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <Bell className="h-6 w-6 text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 mb-1">Enable Notifications</h3>
          <p className="text-sm text-gray-600 mb-3">
            Get instant updates about your bookings, wallet transactions, and special promotions.
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleDismiss} className="flex-1 bg-transparent">
              Later
            </Button>
            <Button size="sm" onClick={handleEnable} className="flex-1 bg-[#C4D600] hover:bg-[#a8b800] text-black">
              Enable
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
