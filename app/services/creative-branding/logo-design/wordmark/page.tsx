import { CategoryPageTemplate } from "@/components/services/category-page-template"

export const metadata = {
  title: "Wordmark Logo Design | Creative Branding | Creative Fusion",
  description:
    "Professional wordmark logo design services. Text-based logos that make your brand name memorable and distinctive.",
}

export default function WordmarkPage() {
  return (
    <CategoryPageTemplate
      title="Wordmark Logo Design"
      subtitle="Text-Based Brand Identity"
      description="Wordmark logos use stylized typography to transform your brand name into a visual identity. Perfect for brands with unique names that want to build strong name recognition."
      parentService={{ name: "Creative Branding", href: "/services/creative-branding" }}
      subService={{ name: "Logo Design", href: "/services/creative-branding/logo-design" }}
      heroImage="/wordmark-logo-design-typography.jpg"
      benefits={[
        { title: "Name Recognition", description: "Build instant brand recall with distinctive typography" },
        { title: "Versatile Usage", description: "Works across all media from business cards to billboards" },
        { title: "Timeless Appeal", description: "Clean designs that remain relevant for years" },
        { title: "Professional Look", description: "Sophisticated appearance for corporate brands" },
      ]}
      process={[
        { step: 1, title: "Brand Analysis", description: "Understanding your brand personality and values" },
        { step: 2, title: "Typography Research", description: "Exploring fonts that match your brand voice" },
        { step: 3, title: "Concept Development", description: "Creating multiple wordmark variations" },
        { step: 4, title: "Refinement", description: "Perfecting kerning, weight, and details" },
        { step: 5, title: "Delivery", description: "Final files in all formats needed" },
      ]}
      pricing={[
        { name: "Starter", price: "AED 1,500", features: ["3 Concepts", "2 Revisions", "Basic Files"], popular: false },
        {
          name: "Professional",
          price: "AED 3,000",
          features: ["5 Concepts", "Unlimited Revisions", "All File Formats", "Brand Guidelines"],
          popular: true,
        },
        {
          name: "Premium",
          price: "AED 5,000",
          features: ["8 Concepts", "Unlimited Revisions", "Full Brand Package", "Social Media Kit"],
          popular: false,
        },
      ]}
      faqs={[
        {
          question: "What is a wordmark logo?",
          answer: "A wordmark is a text-only logo that uses custom typography to display your brand name.",
        },
        {
          question: "When should I use a wordmark?",
          answer:
            "Wordmarks work best when your brand name is short, unique, and you want to build strong name recognition.",
        },
      ]}
      relatedCategories={[
        { name: "Lettermark Logos", href: "/services/creative-branding/logo-design/lettermark" },
        { name: "Combination Logos", href: "/services/creative-branding/logo-design/combination" },
        { name: "Emblem Logos", href: "/services/creative-branding/logo-design/emblem" },
      ]}
    />
  )
}
