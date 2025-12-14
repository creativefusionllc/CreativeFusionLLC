// Layout wrapper for all service pages to add canonical URLs

import type { ReactNode } from "react"

export default function ServiceSubcategoryLayout({
  children,
  params,
}: {
  children: ReactNode
  params: { category: string; subcategory: string }
}) {
  // Canonical URL is added via metadata in each page.tsx
  return <>{children}</>
}

// Metadata will be added to each individual page.tsx file
