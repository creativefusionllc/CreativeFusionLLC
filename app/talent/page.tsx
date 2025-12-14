import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { TalentHeroSection } from "@/components/talent/talent-hero-section"
import { TalentMarketplace } from "@/components/talent/talent-marketplace"

export const metadata = {
  title: "Creative Talent Hub | Hire Models & Influencers Dubai, UAE, GCC & Global | Creative Fusion LLC",
  description:
    "Creative Talent Hub - Book verified models and influencers for your campaigns in UAE, GCC and globally. Split pricing, usage rights, and professional talent management.",
  keywords: [
    "creative talent hub",
    "hire models dubai",
    "book influencers uae",
    "fashion models gcc",
    "instagram influencers dubai",
    "talent booking platform",
    "model agency sharjah",
  ],
}

export default function TalentPage() {
  return (
    <>
      <Header />
      <TalentHeroSection />
      <TalentMarketplace />
      <Footer />
      <WhatsAppButton />
    </>
  )
}
