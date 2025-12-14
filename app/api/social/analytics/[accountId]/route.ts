import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

async function fetchInstagramInsights(accessToken: string, userId: string) {
  const response = await fetch(
    `https://graph.instagram.com/v18.0/${userId}?fields=username,followers_count,follows_count,media_count,profile_picture_url&access_token=${accessToken}`,
  )
  return response.json()
}

async function fetchFacebookInsights(accessToken: string, pageId: string) {
  const response = await fetch(
    `https://graph.facebook.com/v18.0/${pageId}?fields=followers_count,fan_count,posts{likes.summary(true),comments.summary(true),shares}&access_token=${accessToken}`,
  )
  return response.json()
}

async function fetchTwitterInsights(accessToken: string, userId: string) {
  const response = await fetch(`https://api.twitter.com/2/users/${userId}?user.fields=public_metrics`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  return response.json()
}

export async function GET(request: Request, { params }: { params: Promise<{ accountId: string }> }) {
  const { accountId } = await params

  try {
    const supabase = await createClient()

    // Get account and credentials
    const { data: account, error: accountError } = await supabase
      .from("social_accounts")
      .select("*, smm_api_credentials(*)")
      .eq("id", accountId)
      .single()

    if (accountError || !account) {
      return NextResponse.json({ error: "Account not found" }, { status: 404 })
    }

    const credentials = account.smm_api_credentials?.[0]
    if (!credentials || !credentials.is_valid) {
      return NextResponse.json(
        {
          error: "Account not connected via API",
          manual_entry_required: true,
        },
        { status: 400 },
      )
    }

    let insights
    switch (account.platform) {
      case "instagram":
        insights = await fetchInstagramInsights(credentials.access_token, credentials.api_user_id || "me")
        break
      case "facebook":
        insights = await fetchFacebookInsights(credentials.access_token, credentials.api_page_id || "me")
        break
      case "twitter":
        insights = await fetchTwitterInsights(credentials.access_token, credentials.api_user_id || "")
        break
      default:
        return NextResponse.json(
          {
            error: "Analytics not supported for this platform via API",
            manual_entry_required: true,
          },
          { status: 400 },
        )
    }

    // Store analytics in database
    const analyticsData = {
      social_account_id: accountId,
      date: new Date().toISOString().split("T")[0],
      followers_count: insights.followers_count || insights.data?.public_metrics?.followers_count || 0,
      following_count: insights.follows_count || insights.data?.public_metrics?.following_count || 0,
      posts_count: insights.media_count || insights.data?.public_metrics?.tweet_count || 0,
      engagement_rate: 0, // Calculate based on recent posts
      impressions: 0,
      reach: 0,
    }

    await supabase.from("smm_analytics").upsert(analyticsData, {
      onConflict: "social_account_id,date",
    })

    // Update social account with latest stats
    await supabase
      .from("social_accounts")
      .update({
        followers_count: analyticsData.followers_count,
        following_count: analyticsData.following_count,
        posts_count: analyticsData.posts_count,
      })
      .eq("id", accountId)

    return NextResponse.json({ success: true, analytics: analyticsData, raw: insights })
  } catch (error) {
    console.error("Analytics error:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
