import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Book Our Services",
}

export default function BookingRedirect() {
  redirect("/contact")
}
