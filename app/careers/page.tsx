import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Briefcase, Users, TrendingUp, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "Careers | Join Creative Fusion Team",
  description:
    "Explore career opportunities at Creative Fusion LLC. Join our creative team in Dubai, UAE and work on exciting projects across the GCC region.",
}

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Briefcase className="w-16 h-16 mx-auto mb-4 text-[#C4D600]" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Join Our Team</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Build your career with Creative Fusion LLC. We're always looking for talented individuals to join our
              growing team in Dubai, UAE.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto mt-16 mb-16">
            <div className="text-center p-6">
              <Users className="w-12 h-12 mx-auto mb-4 text-[#C4D600]" />
              <h3 className="font-bold text-lg mb-2">Collaborative Culture</h3>
              <p className="text-gray-600">Work with talented professionals across multiple disciplines</p>
            </div>
            <div className="text-center p-6">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-[#C4D600]" />
              <h3 className="font-bold text-lg mb-2">Career Growth</h3>
              <p className="text-gray-600">Continuous learning and development opportunities</p>
            </div>
            <div className="text-center p-6">
              <Globe className="w-12 h-12 mx-auto mb-4 text-[#C4D600]" />
              <h3 className="font-bold text-lg mb-2">Global Projects</h3>
              <p className="text-gray-600">Work on exciting campaigns across UAE and GCC region</p>
            </div>
            <div className="text-center p-6">
              <Briefcase className="w-12 h-12 mx-auto mb-4 text-[#C4D600]" />
              <h3 className="font-bold text-lg mb-2">Competitive Benefits</h3>
              <p className="text-gray-600">Attractive compensation and benefits package</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Current Openings</h2>
            <p className="text-gray-600 mb-8">We're currently accepting applications for the following positions:</p>

            <div className="space-y-4 mb-8">
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-2">Senior Graphic Designer</h3>
                <p className="text-gray-600 mb-2">Dubai, UAE • Full-time</p>
                <p className="text-gray-700">
                  Looking for an experienced graphic designer with 5+ years experience in branding and digital design.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-2">Digital Marketing Specialist</h3>
                <p className="text-gray-600 mb-2">Dubai, UAE • Full-time</p>
                <p className="text-gray-700">
                  Seeking a digital marketing expert with proven experience in SEO, social media, and paid advertising.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-2">Web Developer</h3>
                <p className="text-gray-600 mb-2">Dubai, UAE • Full-time</p>
                <p className="text-gray-700">
                  Full-stack developer with experience in React, Next.js, and modern web technologies.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-lg mb-2">Content Creator / Videographer</h3>
                <p className="text-gray-600 mb-2">Dubai, UAE • Full-time</p>
                <p className="text-gray-700">
                  Creative videographer with skills in shooting, editing, and producing engaging video content.
                </p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-600 mb-6">Interested in joining our team?</p>
              <Link
                href="/contact"
                className="inline-block bg-[#C4D600] text-[#1C1C1C] px-8 py-3 rounded-lg font-semibold hover:bg-[#a8b500] transition-colors"
              >
                Apply Now
              </Link>
              <p className="text-sm text-gray-500 mt-4">Send your CV and portfolio to: careers@creativefusion.llc</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
