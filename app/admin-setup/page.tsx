import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2, UserPlus, LogIn, Upload, Eye } from "lucide-react"

export default function AdminSetupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1C1C1C] to-gray-900">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Creative Fusion LLC</h1>
          <h2 className="text-3xl font-semibold text-[#C4D600] mb-2">Admin Setup Guide</h2>
          <p className="text-gray-400 text-lg">Get started with your CMS in 3 easy steps</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-[#C4D600] to-[#b0c200] p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900">Welcome to Your CMS Dashboard</h3>
            <p className="text-gray-800 mt-2">Follow these simple steps to access your admin panel</p>
          </div>

          <div className="p-8 space-y-8">
            {/* Step 1 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#C4D600] flex items-center justify-center text-gray-900 font-bold text-xl">
                1
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-[#C4D600]" />
                  Create Your Admin Account
                </h4>
                <p className="text-gray-600 mb-4">
                  First time setup - Create your admin account with email and password
                </p>
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-[#C4D600] mb-4">
                  <p className="font-semibold text-gray-900 mb-2">Example credentials:</p>
                  <p className="text-sm text-gray-700">Email: admin@creativefusion.llc</p>
                  <p className="text-sm text-gray-700">Password: Admin123 (or create your own)</p>
                </div>
                <Button size="lg" className="bg-[#C4D600] text-gray-900 hover:bg-[#b0c200] font-semibold" asChild>
                  <Link href="/auth/signup">
                    <UserPlus className="mr-2 h-5 w-5" />
                    Create Account Now
                  </Link>
                </Button>
              </div>
            </div>

            <div className="border-t border-gray-200"></div>

            {/* Step 2 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#C4D600] flex items-center justify-center text-gray-900 font-bold text-xl">
                2
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <LogIn className="h-5 w-5 text-[#E8573F]" />
                  Login to Admin Panel
                </h4>
                <p className="text-gray-600 mb-4">
                  After creating your account, use the same email and password to login
                </p>
                <Button size="lg" className="bg-[#E8573F] text-white hover:bg-[#d74d35] font-semibold" asChild>
                  <Link href="/auth/login">
                    <LogIn className="mr-2 h-5 w-5" />
                    Login Here
                  </Link>
                </Button>
              </div>
            </div>

            <div className="border-t border-gray-200"></div>

            {/* Step 3 */}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#C4D600] flex items-center justify-center text-gray-900 font-bold text-xl">
                3
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Upload className="h-5 w-5 text-[#C4D600]" />
                  Manage Your Content
                </h4>
                <p className="text-gray-600 mb-4">Access admin features to upload images and manage bookings</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Portfolio Management</h5>
                    <p className="text-sm text-gray-600 mb-3">Upload and manage portfolio images</p>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <Link href="/admin/portfolio">
                        <Upload className="mr-2 h-4 w-4" />
                        Go to Portfolio
                      </Link>
                    </Button>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h5 className="font-semibold text-gray-900 mb-2">Bookings Management</h5>
                    <p className="text-sm text-gray-600 mb-3">View and manage customer inquiries</p>
                    <Button size="sm" variant="outline" className="w-full bg-transparent" asChild>
                      <Link href="/admin/bookings">
                        <Eye className="mr-2 h-4 w-4" />
                        View Bookings
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 text-center border-t">
            <p className="text-sm text-gray-600 mb-4">Need help? Contact support at info@creativefusion.llc</p>
            <Button variant="outline" asChild>
              <Link href="/">Back to Website</Link>
            </Button>
          </div>
        </div>

        <div className="mt-8 bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
          <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-[#C4D600]" />
            Quick Access Links
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <Link href="/auth/signup" className="text-[#C4D600] hover:underline">
              → Create Account
            </Link>
            <Link href="/auth/login" className="text-[#C4D600] hover:underline">
              → Admin Login
            </Link>
            <Link href="/admin" className="text-[#C4D600] hover:underline">
              → Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
