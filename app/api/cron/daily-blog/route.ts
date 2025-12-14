import { publishDailyBlog } from "@/lib/ai/blog-automation"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"
export const maxDuration = 60 // Reduced maxDuration from 300 to 60 seconds to comply with Vercel limits

export async function GET(request: Request) {
  try {
    // Verify cron secret to prevent unauthorized access
    const authHeader = request.headers.get("authorization")
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    console.log("[v0] Daily blog cron job started")

    const success = await publishDailyBlog()

    if (success) {
      return NextResponse.json({
        success: true,
        message: "Daily blog post published successfully",
        timestamp: new Date().toISOString(),
      })
    } else {
      return NextResponse.json({
        success: false,
        message: "Blog post already published today or generation failed",
        timestamp: new Date().toISOString(),
      })
    }
  } catch (error) {
    console.error("[v0] Daily blog cron error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
