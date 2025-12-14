"use client"

import Link from "next/link"
import Image from "next/image"
import { Building2, User, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function LoginSelectionPage() {
  const brandColor = "#C4D600"
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-5xl">
        {/* Logo/Brand */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block">
            <Image
              src="/images/creative-20fusion.jpg"
              alt="Creative Fusion"
              width={80}
              height={80}
              className="mx-auto mb-4 rounded-2xl shadow-xl"
            />
            <h1 className="text-3xl font-bold text-gray-900">Creative Fusion</h1>
            <p className="text-gray-600 mt-2">Welcome back! Please select your account type</p>
          </Link>
        </div>

        {/* Login Type Selection Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Client Login Card */}
          <div
            onClick={() => router.push("/client/login")}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-[#C4D600] transform hover:-translate-y-1 cursor-pointer"
          >
            <div className="text-center">
              <div
                className="h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${brandColor}20` }}
              >
                <Building2 className="h-8 w-8" style={{ color: brandColor }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Client Login</h2>
              <p className="text-gray-600 text-sm mb-6">Book services, manage projects, and track your campaigns</p>
              <Button
                className="w-full text-black font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: brandColor }}
              >
                Login as Client
              </Button>
              <p className="text-xs text-gray-500 mt-4">
                New here?{" "}
                <Link
                  href="/register"
                  className="font-medium hover:underline"
                  style={{ color: brandColor }}
                  onClick={(e) => e.stopPropagation()}
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>

          {/* Talent Login Card */}
          <div
            onClick={() => router.push("/talent/login")}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-[#C4D600] transform hover:-translate-y-1 cursor-pointer"
          >
            <div className="text-center">
              <div
                className="h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${brandColor}20` }}
              >
                <User className="h-8 w-8" style={{ color: brandColor }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Talent Login</h2>
              <p className="text-gray-600 text-sm mb-6">Manage bookings, update portfolio, and track your earnings</p>
              <Button
                className="w-full text-black font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: brandColor }}
              >
                Login as Talent
              </Button>
              <p className="text-xs text-gray-500 mt-4">
                Join us?{" "}
                <Link
                  href="/talent/register"
                  className="font-medium hover:underline"
                  style={{ color: brandColor }}
                  onClick={(e) => e.stopPropagation()}
                >
                  Apply as talent
                </Link>
              </p>
            </div>
          </div>

          {/* Admin Login Card */}
          <div
            onClick={() => router.push("/admin/login")}
            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-transparent hover:border-[#C4D600] transform hover:-translate-y-1 cursor-pointer"
          >
            <div className="text-center">
              <div
                className="h-16 w-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: `${brandColor}20` }}
              >
                <Shield className="h-8 w-8" style={{ color: brandColor }} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Admin Login</h2>
              <p className="text-gray-600 text-sm mb-6">Manage operations, users, bookings, and platform settings</p>
              <Button
                className="w-full text-black font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: brandColor }}
              >
                Login as Admin
              </Button>
              <p className="text-xs text-gray-500 mt-4">Restricted access only</p>
            </div>
          </div>
        </div>

        {/* Back to Website */}
        <div className="mt-8 text-center">
          <Link href="/" className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
            ← Back to website
          </Link>
        </div>
      </div>
    </div>
  )
}
