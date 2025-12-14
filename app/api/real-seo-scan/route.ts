import { type NextRequest, NextResponse } from "next/server"
import { scanWebsite, checkKeywordRankings } from "@/lib/real-seo-scanner"

export async function POST(request: NextRequest) {
  try {
    const { url, keywords } = await request.json()

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 })
    }

    console.log("[v0] Starting REAL SEO scan for:", url)

    // Run REAL website scan
    const scanResults = await scanWebsite(url)

    // Check REAL keyword rankings if provided
    let rankings = []
    if (keywords && keywords.length > 0) {
      rankings = await checkKeywordRankings(url, keywords)
    }

    return NextResponse.json({
      success: true,
      scan: scanResults,
      keywords: rankings,
      scannedAt: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error("[v0] Real SEO scan error:", error)
    return NextResponse.json({ error: error.message || "Failed to scan website" }, { status: 500 })
  }
}
