import { CategoryPageTemplate } from "@/components/services/category-page-template"

export const metadata = {
  title: "Local SEO | SEO Services | Creative Fusion",
  description: "Local SEO services for businesses. Google Business Profile optimization and local search visibility.",
}

export default function LocalSeoPage() {
  return (
    <CategoryPageTemplate
      title="Local SEO"
      subtitle="Dominate Local Search"
      description="Local SEO helps businesses appear in local search results and Google Maps. We optimize your Google Business Profile and local citations for maximum visibility."
      parentService={{ name: "Digital Marketing", href: "/services/digital-marketing" }}
      subService={{ name: "SEO Services", href: "/services/digital-marketing/seo" }}
      heroImage="/local-seo-google-maps.jpg"
      benefits={[
        { title: "Maps", description: "Google Maps visibility" },
        { title: "Local Pack", description: "Top 3 positions" },
        { title: "Reviews", description: "Reputation management" },
        { title: "Traffic", description: "Local customers" },
      ]}
      process={[
        { step: 1, title: "Audit", description: "Local presence analysis" },
        { step: 2, title: "GBP", description: "Google Business optimization" },
        { step: 3, title: "Citations", description: "Directory consistency" },
        { step: 4, title: "Reviews", description: "Review strategy" },
        { step: 5, title: "Monitoring", description: "Rank tracking" },
      ]}
      pricing={[
        {
          name: "Starter",
          price: "AED 1,500/mo",
          features: ["GBP Optimization", "10 Citations", "Monthly Report"],
          popular: false,
        },
        {
          name: "Business",
          price: "AED 3,000/mo",
          features: ["Full Local SEO", "30 Citations", "Review Management"],
          popular: true,
        },
        {
          name: "Multi-Location",
          price: "AED 6,000/mo",
          features: ["Multiple Locations", "50+ Citations", "Reputation Suite"],
          popular: false,
        },
      ]}
      faqs={[
        {
          question: "What is Google Business Profile?",
          answer: "GBP is your free business listing on Google that appears in Maps and local search results.",
        },
        {
          question: "How important are reviews?",
          answer: "Very important - reviews significantly impact local rankings and customer decisions.",
        },
      ]}
      relatedCategories={[
        { name: "On-Page SEO", href: "/services/digital-marketing/seo/on-page" },
        { name: "Google Ads", href: "/services/digital-marketing/ppc/google-ads" },
        { name: "Reputation Management", href: "/services/digital-marketing/social-media/reputation" },
      ]}
    />
  )
}
