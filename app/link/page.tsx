import type { Metadata } from "next"
import Link from "next/link"
import {
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Sparkles,
  Camera,
  Video,
  Palette,
  Globe,
  Megaphone,
  Gift,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Creative Fusion | All Links",
  description:
    "Your gateway to Creative Fusion - Branding, Marketing, Photography, and Digital Solutions in Sharjah, UAE",
  openGraph: {
    title: "Creative Fusion | All Links",
    description: "Your gateway to Creative Fusion - Branding, Marketing, Photography, and Digital Solutions",
    type: "website",
  },
}

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://instagram.com/creativefusion.llc",
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
  },
  { name: "Facebook", icon: Facebook, url: "https://facebook.com/creativefusionagency", color: "bg-blue-600" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/company/creative-fusion-llc", color: "bg-blue-700" },
  { name: "YouTube", icon: Youtube, url: "https://youtube.com/@CreativeFusionLLC", color: "bg-red-600" },
  { name: "TikTok", icon: Sparkles, url: "https://tiktok.com/@creativefusion", color: "bg-black" },
]

const quickLinks = [
  { name: "Our Website", url: "/", icon: Globe, description: "Explore our full website" },
  { name: "Client Portal", url: "/client/login", icon: ExternalLink, description: "Access your dashboard" },
  { name: "Book a Service", url: "/contact", icon: Sparkles, description: "Start your project" },
  { name: "View Portfolio", url: "/portfolio", icon: Camera, description: "See our work" },
]

const services = [
  { name: "Creative Branding", icon: Palette, url: "/services/creative-branding" },
  { name: "Photography", icon: Camera, url: "/services/photography" },
  { name: "Videography", icon: Video, url: "/services/videography" },
  { name: "Digital Marketing", icon: Megaphone, url: "/services/digital-marketing" },
  { name: "Web Development", icon: Globe, url: "/services/web-development" },
  { name: "Gift Items", icon: Gift, url: "/services/gift-items" },
]

const promos = [
  { title: "New Client Offer", description: "15% off your first booking", code: "WELCOME15" },
  { title: "Summer Special", description: "AED 200 off photography", code: "SUMMER200" },
]

export default function SuperSitePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <header className="pt-12 pb-8 px-4 text-center">
        <div className="w-24 h-24 mx-auto mb-4 bg-[#C4D600] rounded-full flex items-center justify-center">
          <span className="text-3xl font-bold text-black">CF</span>
        </div>
        <h1 className="text-2xl font-bold mb-2">Creative Fusion</h1>
        <p className="text-gray-400 text-sm max-w-xs mx-auto">Branding • Marketing • Photography • Digital Solutions</p>
        <p className="text-gray-500 text-xs mt-2 flex items-center justify-center gap-1">
          <MapPin className="h-3 w-3" />
          Sharjah, UAE
        </p>
      </header>

      <main className="max-w-md mx-auto px-4 pb-12">
        {/* Quick Actions */}
        <section className="mb-8">
          <div className="grid grid-cols-2 gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.name}
                href={link.url}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 transition-all hover:scale-105"
              >
                <link.icon className="h-6 w-6 text-[#C4D600] mb-2" />
                <h3 className="font-medium text-sm">{link.name}</h3>
                <p className="text-xs text-gray-400">{link.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Current Promos */}
        {promos.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Current Offers</h2>
            <div className="space-y-2">
              {promos.map((promo, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-r from-[#C4D600]/20 to-[#C4D600]/10 border border-[#C4D600]/30 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-sm text-[#C4D600]">{promo.title}</h3>
                      <p className="text-xs text-gray-400">{promo.description}</p>
                    </div>
                    <span className="bg-[#C4D600] text-black text-xs font-bold px-3 py-1 rounded-full">
                      {promo.code}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Services */}
        <section className="mb-8">
          <h2 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Our Services</h2>
          <div className="grid grid-cols-3 gap-2">
            {services.map((service) => (
              <Link
                key={service.name}
                href={service.url}
                className="bg-white/5 hover:bg-white/10 rounded-xl p-3 text-center transition-all hover:scale-105"
              >
                <service.icon className="h-5 w-5 mx-auto mb-1 text-[#C4D600]" />
                <span className="text-xs">{service.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Social Links */}
        <section className="mb-8">
          <h2 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Follow Us</h2>
          <div className="space-y-2">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 ${social.color} hover:opacity-90 rounded-xl p-4 transition-all hover:scale-[1.02]`}
              >
                <social.icon className="h-5 w-5" />
                <span className="font-medium">{social.name}</span>
                <ExternalLink className="h-4 w-4 ml-auto opacity-50" />
              </a>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="mb-8">
          <h2 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Contact Us</h2>
          <div className="bg-white/5 rounded-xl p-4 space-y-3">
            <a
              href="tel:+971501234567"
              className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4 text-[#C4D600]" />
              <span className="text-sm">+971 50 123 4567</span>
            </a>
            <a
              href="mailto:hello@creativefusion.llc"
              className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4 text-[#C4D600]" />
              <span className="text-sm">hello@creativefusion.llc</span>
            </a>
            <a
              href="https://maps.google.com/?q=Sharjah+Media+City"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors"
            >
              <MapPin className="h-4 w-4 text-[#C4D600]" />
              <span className="text-sm">Sharjah Media City, UAE</span>
            </a>
          </div>
        </section>

        {/* CTA */}
        <section>
          <Link
            href="/contact"
            className="block w-full bg-[#C4D600] hover:bg-[#a8b800] text-black font-bold text-center py-4 rounded-xl transition-all hover:scale-[1.02]"
          >
            Start Your Project Today
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-xs">
        <p>© 2025 Creative Fusion LLC. All rights reserved.</p>
        <p className="mt-1">Sharjah, United Arab Emirates</p>
      </footer>
    </div>
  )
}
