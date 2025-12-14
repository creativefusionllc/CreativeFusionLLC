"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { AlertCircle, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AuthErrorPage() {
  const searchParams = useSearchParams()
  const message = searchParams.get("message") || "unknown-error"

  const errorMessages: Record<string, { title: string; description: string }> = {
    "verification-failed": {
      title: "Verification Failed",
      description: "The verification link is invalid or has expired. Please request a new verification email.",
    },
    "email-not-confirmed": {
      title: "Email Not Confirmed",
      description: "Please confirm your email address before logging in. Check your inbox for the verification link.",
    },
    "invalid-credentials": {
      title: "Invalid Credentials",
      description: "The email or password you entered is incorrect. Please try again.",
    },
    "user-not-found": {
      title: "User Not Found",
      description: "No account exists with this email address. Please register first.",
    },
    "unknown-error": {
      title: "Something Went Wrong",
      description: "An unexpected error occurred. Please try again later.",
    },
  }

  const error = errorMessages[message] || errorMessages["unknown-error"]

  return (
    <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{error.title}</h2>
            <p className="text-gray-600 mb-6">{error.description}</p>

            {message === "verification-failed" && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-blue-900 mb-1">Need a new verification link?</p>
                    <p className="text-sm text-blue-700">
                      Contact support or try registering again with the same email to receive a new verification link.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <Link href="/register" className="block">
                <Button className="w-full h-12 bg-[#C4D600] hover:bg-[#a8b800] text-black font-semibold">
                  Create Account
                </Button>
              </Link>
              <Link href="/login" className="block">
                <Button variant="outline" className="w-full h-12 bg-transparent">
                  Back to Login
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/" className="text-gray-400 text-sm hover:text-white transition-colors">
            ← Back to website
          </Link>
        </div>
      </div>
    </div>
  )
}
