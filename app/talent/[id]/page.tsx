import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { TalentDetailPage } from "@/components/talent/talent-detail-page"

export default function TalentProfile({ params }: { params: { id: string } }) {
  return (
    <>
      <Header />
      <TalentDetailPage talentId={params.id} />
      <Footer />
      <WhatsAppButton />
    </>
  )
}
