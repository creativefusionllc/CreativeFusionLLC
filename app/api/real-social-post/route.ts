import { type NextRequest, NextResponse } from "next/server"
import { postToSocialMedia } from "@/lib/real-social-media-poster"

export async function POST(request: NextRequest) {
  try {
    const { accountId, caption, mediaUrls, platform } = await request.json()

    if (!accountId || !caption || !platform) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    console.log("[v0] Posting REAL content to", platform)

    // Actually post to the social media platform
    const result = await postToSocialMedia(accountId, {
      caption,
      mediaUrls: mediaUrls || [],
      platform,
    })

    return NextResponse.json({
      success: true,
      ...result,
      postedAt: new Date().toISOString(),
    })
  } catch (error: any) {
    console.error("[v0] Real social posting error:", error)
    return NextResponse.json({ error: error.message || "Failed to post to social media" }, { status: 500 })
  }
}
