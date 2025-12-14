"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X, Download, Smartphone, Bell, BellOff } from "lucide-react"

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showInstallPrompt, setShowInstallPrompt] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const [showNotificationPrompt, setShowNotificationPrompt] = useState(false)

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true)
    }

    // Check notification permission
    if ("Notification" in window) {
      setNotificationsEnabled(Notification.permission === "granted")
    }

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)

      // Show prompt after delay if not dismissed before
      const dismissed = localStorage.getItem("pwa-install-dismissed")
      if (!dismissed) {
        setTimeout(() => setShowInstallPrompt(true), 3000)
      }
    }

    // Listen for app installed
    const handleAppInstalled = () => {
      setIsInstalled(true)
      setShowInstallPrompt(false)
      setDeferredPrompt(null)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
    window.addEventListener("appinstalled", handleAppInstalled)

    // Register service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("SW registered:", registration.scope)
        })
        .catch((error) => {
          console.log("SW registration failed:", error)
        })
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt)
      window.removeEventListener("appinstalled", handleAppInstalled)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      setIsInstalled(true)
    }

    setDeferredPrompt(null)
    setShowInstallPrompt(false)
  }

  const handleDismiss = () => {
    setShowInstallPrompt(false)
    localStorage.setItem("pwa-install-dismissed", "true")
  }

  const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      alert("This browser does not support notifications")
      return
    }

    const permission = await Notification.requestPermission()

    if (permission === "granted") {
      setNotificationsEnabled(true)
      setShowNotificationPrompt(false)

      // Show test notification
      new Notification("Notifications Enabled!", {
        body: "You will now receive updates from Creative Fusion",
        icon: "/icons/icon-192x192.jpg",
      })
    }
  }

  // Install prompt banner
  if (showInstallPrompt && !isInstalled) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-r from-[#0A0A0A] to-[#1C1C1C] border-t border-[#C4D600]/30 shadow-lg">
        <div className="max-w-lg mx-auto flex items-center gap-4">
          <div className="w-12 h-12 bg-[#C4D600]/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Smartphone className="h-6 w-6 text-[#C4D600]" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white text-sm">Install Creative Fusion App</h3>
            <p className="text-xs text-gray-400">Quick access to your dashboard, bookings & wallet</p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white" onClick={handleDismiss}>
              <X className="h-4 w-4" />
            </Button>
            <Button size="sm" className="bg-[#C4D600] text-black hover:bg-[#a8b800]" onClick={handleInstall}>
              <Download className="h-4 w-4 mr-1" />
              Install
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Notification prompt (shown after install or on dashboard)
  if (showNotificationPrompt && !notificationsEnabled) {
    return (
      <div className="fixed bottom-4 right-4 z-50 p-4 bg-[#1C1C1C] border border-white/10 rounded-xl shadow-xl max-w-sm">
        <button
          onClick={() => setShowNotificationPrompt(false)}
          className="absolute top-2 right-2 text-gray-500 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-[#C4D600]/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Bell className="h-5 w-5 text-[#C4D600]" />
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">Enable Notifications</h3>
            <p className="text-xs text-gray-400 mt-1">Get updates on bookings, invoices, and special offers</p>
            <Button
              size="sm"
              className="mt-3 bg-[#C4D600] text-black hover:bg-[#a8b800]"
              onClick={requestNotificationPermission}
            >
              Enable Notifications
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return null
}

// Notification toggle button for settings
export function NotificationToggle() {
  const [enabled, setEnabled] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if ("Notification" in window) {
      setEnabled(Notification.permission === "granted")
    }
  }, [])

  const toggle = async () => {
    if (!("Notification" in window)) {
      alert("Notifications not supported")
      return
    }

    setLoading(true)

    if (enabled) {
      // Can't programmatically disable, guide user
      alert("To disable notifications, please use your browser settings")
    } else {
      const permission = await Notification.requestPermission()
      setEnabled(permission === "granted")
    }

    setLoading(false)
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        enabled ? "bg-[#C4D600]/20 text-[#C4D600]" : "bg-white/5 text-gray-400 hover:bg-white/10"
      }`}
    >
      {enabled ? (
        <>
          <Bell className="h-4 w-4" />
          <span className="text-sm">Notifications On</span>
        </>
      ) : (
        <>
          <BellOff className="h-4 w-4" />
          <span className="text-sm">Enable Notifications</span>
        </>
      )}
    </button>
  )
}
