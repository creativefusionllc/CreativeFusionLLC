"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Loader2 } from "lucide-react"

export default function LogoutPage() {
  const [status, setStatus] = useState("Logging out...")
  const supabase = createClient()

  useEffect(() => {
    async function handleLogout() {
      try {
        // Sign out from Supabase
        const { error } = await supabase.auth.signOut()

        if (error) {
          setStatus("Error logging out. Redirecting...")
          console.error("Logout error:", error)
        } else {
          setStatus("Successfully logged out!")
        }

        // Clear any local storage
        if (typeof window !== "undefined") {
          localStorage.clear()
          sessionStorage.clear()
        }

        // Wait a moment then redirect
        await new Promise((resolve) => setTimeout(resolve, 1000))
        window.location.href = "/"
      } catch (err) {
        console.error("Logout error:", err)
        setStatus("Error occurred. Redirecting...")
        await new Promise((resolve) => setTimeout(resolve, 1000))
        window.location.href = "/"
      }
    }

    handleLogout()
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="h-12 w-12 animate-spin text-[#C4D600] mx-auto mb-4" />
        <p className="text-lg text-gray-700">{status}</p>
      </div>
    </div>
  )
}
