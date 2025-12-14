"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, X } from "lucide-react"

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)
  const [isIOS, setIsIOS] = useState(false)

  useEffect(() => {
    // Check if on iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream
    setIsIOS(isIOSDevice)

    // Check if already installed
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches
    if (isStandalone) return

    // Listen for install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      // Show prompt after a delay
      setTimeout(() => setShowPrompt(true), 3000)
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstall)

    // For iOS, show custom prompt
    if (isIOSDevice && !isStandalone) {
      const hasSeenPrompt = localStorage.getItem("pwa-prompt-seen")
      if (!hasSeenPrompt) {
        setTimeout(() => setShowPrompt(true), 3000)
      }
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      setShowPrompt(false)
    }
    setDeferredPrompt(null)
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    localStorage.setItem("pwa-prompt-seen", "true")
  }

  if (!showPrompt) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white rounded-2xl shadow-2xl border p-4 z-50 animate-fade-in-up">
      <button onClick={handleDismiss} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
        <X className="h-5 w-5" />
      </button>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-[#C4D600] rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="font-bold text-white text-lg">CF</span>
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-gray-900 mb-1">Install Creative Fusion</h3>
          <p className="text-sm text-gray-600 mb-3">
            {isIOS
              ? "Tap the share button and select 'Add to Home Screen' for quick access."
              : "Install our app for quick access to your dashboard, bookings, and more."}
          </p>

          {!isIOS && deferredPrompt && (
            <Button onClick={handleInstall} className="bg-[#C4D600] hover:bg-[#a8b800] text-black w-full">
              <Download className="h-4 w-4 mr-2" />
              Install App
            </Button>
          )}

          {isIOS && (
            <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3">
              <p className="flex items-center gap-2">
                <span>1. Tap</span>
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L12 14M12 2L8 6M12 2L16 6" stroke="currentColor" strokeWidth="2" fill="none" />
                  <rect x="4" y="12" width="16" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
                <span>Share button</span>
              </p>
              <p>2. Select "Add to Home Screen"</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
