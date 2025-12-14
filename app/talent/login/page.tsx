"use client"

import type React from "react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import Image from "next/image"
import { AlertCircle, Loader2, Eye, EyeOff } from "lucide-react"

export default function TalentLoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Check if this is a talent account
    const { data: talentCheck } = await supabase
      .from("clients")
      .select("user_type, account_status, email_verified")
      .eq("email", email)
      .single()

    if (talentCheck && talentCheck.user_type !== "talent") {
      setError("This email is registered as a client. Please use the client login.")
      setLoading(false)
      return
    }

    if (talentCheck && !talentCheck.email_verified) {
      setError("Please verify your email before logging in.")
      setLoading(false)
      return
    }

    if (talentCheck && talentCheck.account_status === "suspended") {
      setError("Your account has been suspended. Please contact support.")
      setLoading(false)
      return
    }

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (loginError) {
      setError(loginError.message)
      setLoading(false)
      return
    }

    if (data.user) {
      window.location.href = "/talent/dashboard"
    }
  }

  return (
    <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <Image
              src="/images/creative-20fusion.jpg"
              alt="Creative Fusion"
              width={64}
              height={64}
              className="mx-auto mb-3 rounded-2xl shadow-lg"
            />
            <h1 className="text-2xl font-bold text-white">Creative Fusion</h1>
            <p className="text-gray-400 text-sm mt-1">Talent Portal</p>
          </Link>
        </div>
        {/* </CHANGE> */}

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Talent Login</h2>
            <p className="text-gray-500 text-sm mt-1">Sign in to manage your bookings and earnings</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <Label htmlFor="email" className="text-gray-700">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="mt-1.5 h-11"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-gray-700">
                  Password
                </Label>
                <Link href="/forgot-password" className="text-xs hover:underline text-[#C4D600]">
                  Forgot password?
                </Link>
              </div>
              <div className="relative mt-1.5">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#C4D600] hover:bg-[#a8b800] text-black font-semibold text-base"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-600 text-sm">
              New talent?{" "}
              <Link href="/talent/register" className="text-[#C4D600] hover:underline font-medium">
                Create talent account
              </Link>
            </p>
            <p className="text-gray-500 text-xs mt-3">
              Looking to book talent?{" "}
              <Link href="/login" className="text-[#C4D600] hover:underline">
                Client login
              </Link>
            </p>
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
