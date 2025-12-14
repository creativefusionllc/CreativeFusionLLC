import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

// Platform-specific post functions
async function postToInstagram(accessToken: string, content: string, mediaUrls: string[]) {
  // Step 1: Create media container
  const igUserId = "me" // This should come from stored credentials

  if (mediaUrls.length === 0) {
    return { error: "Instagram requires at least one image or video" }
  }

  const mediaUrl = mediaUrls[0]
  const isVideo = mediaUrl.includes(".mp4") || mediaUrl.includes(".mov")

  const containerResponse = await fetch(`https://graph.instagram.com/v18.0/${igUserId}/media`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      media_type: isVideo ? "REELS" : "IMAGE",
      [isVideo ? "video_url" : "image_url"]: mediaUrl,
      caption: content,
      access_token: accessToken,
    }),
  })

  const containerData = await containerResponse.json()
  if (containerData.error) {
    return { error: containerData.error.message }
  }

  // Step 2: Publish container
  const publishResponse = await fetch(`https://graph.instagram.com/v18.0/${igUserId}/media_publish`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      creation_id: containerData.id,
      access_token: accessToken,
    }),
  })

  const publishData = await publishResponse.json()
  return publishData
}

async function postToFacebook(accessToken: string, pageId: string, content: string, mediaUrls: string[]) {
  const endpoint =
    mediaUrls.length > 0
      ? `https://graph.facebook.com/v18.0/${pageId}/photos`
      : `https://graph.facebook.com/v18.0/${pageId}/feed`

  const body: Record<string, string> = {
    access_token: accessToken,
    message: content,
  }

  if (mediaUrls.length > 0) {
    body.url = mediaUrls[0]
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })

  return response.json()
}

async function postToTwitter(accessToken: string, content: string) {
  const response = await fetch("https://api.twitter.com/2/tweets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text: content }),
  })

  return response.json()
}

async function postToLinkedIn(accessToken: string, userId: string, content: string) {
  const response = await fetch("https://api.linkedin.com/v2/ugcPosts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0",
    },
    body: JSON.stringify({
      author: `urn:li:person:${userId}`,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: { text: content },
          shareMediaCategory: "NONE",
        },
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
      },
    }),
  })

  return response.json()
}

async function postToTikTok(accessToken: string, content: string, videoUrl: string) {
  // Step 1: Initialize post
  const initResponse = await fetch("https://open.tiktokapis.com/v2/post/publish/video/init/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      post_info: {
        title: content.substring(0, 150),
        privacy_level: "PUBLIC_TO_EVERYONE",
      },
      source_info: {
        source: "PULL_FROM_URL",
        video_url: videoUrl,
      },
    }),
  })

  return initResponse.json()
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const body = await request.json()
    const { content_id, platform, account_id } = body

    // Get content details
    const { data: content, error: contentError } = await supabase
      .from("content_calendar")
      .select("*")
      .eq("id", content_id)
      .single()

    if (contentError || !content) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 })
    }

    // Get API credentials
    const { data: credentials, error: credError } = await supabase
      .from("smm_api_credentials")
      .select("*")
      .eq("social_account_id", account_id)
      .single()

    if (credError || !credentials) {
      return NextResponse.json(
        {
          error: "Account not connected. Please connect via OAuth first.",
          needs_oauth: true,
        },
        { status: 400 },
      )
    }

    // Check if token is expired
    if (new Date(credentials.token_expires_at) < new Date()) {
      return NextResponse.json(
        {
          error: "Token expired. Please reconnect the account.",
          needs_oauth: true,
        },
        { status: 400 },
      )
    }

    let result
    const caption =
      `${content.caption || ""}\n\n${(content.hashtags || []).map((h: string) => `#${h}`).join(" ")}`.trim()

    switch (platform) {
      case "instagram":
        result = await postToInstagram(credentials.access_token, caption, content.media_urls || [])
        break
      case "facebook":
        result = await postToFacebook(
          credentials.access_token,
          credentials.api_page_id || "",
          caption,
          content.media_urls || [],
        )
        break
      case "twitter":
        result = await postToTwitter(credentials.access_token, caption)
        break
      case "linkedin":
        result = await postToLinkedIn(credentials.access_token, credentials.api_user_id || "", caption)
        break
      case "tiktok":
        if (!content.media_urls?.[0]) {
          return NextResponse.json({ error: "TikTok requires a video" }, { status: 400 })
        }
        result = await postToTikTok(credentials.access_token, caption, content.media_urls[0])
        break
      default:
        return NextResponse.json({ error: "Unsupported platform" }, { status: 400 })
    }

    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    // Update content status to published
    await supabase
      .from("content_calendar")
      .update({
        status: "published",
        published_at: new Date().toISOString(),
      })
      .eq("id", content_id)

    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error("Post error:", error)
    return NextResponse.json({ error: "Failed to post content" }, { status: 500 })
  }
}
