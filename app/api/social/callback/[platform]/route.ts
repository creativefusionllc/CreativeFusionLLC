import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

const TOKEN_URLS: Record<string, string> = {
  instagram: "https://api.instagram.com/oauth/access_token",
  facebook: "https://graph.facebook.com/v18.0/oauth/access_token",
  twitter: "https://api.twitter.com/2/oauth2/token",
  linkedin: "https://www.linkedin.com/oauth/v2/accessToken",
  tiktok: "https://open.tiktokapis.com/v2/oauth/token/",
  youtube: "https://oauth2.googleapis.com/token",
}

export async function GET(request: Request, { params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")
  const state = searchParams.get("state")
  const error = searchParams.get("error")

  if (error) {
    return NextResponse.redirect(new URL(`/admin/social-media?error=${error}`, request.url))
  }

  if (!code || !state) {
    return NextResponse.redirect(new URL("/admin/social-media?error=missing_params", request.url))
  }

  try {
    // Decode state
    const stateData = JSON.parse(Buffer.from(state, "base64").toString())
    const { clientId, accountId } = stateData

    // Get token URL and credentials
    const tokenUrl = TOKEN_URLS[platform]
    const clientIdEnv =
      platform === "facebook"
        ? "FACEBOOK_APP_ID"
        : platform === "youtube"
          ? "GOOGLE_CLIENT_ID"
          : platform === "tiktok"
            ? "TIKTOK_CLIENT_KEY"
            : `${platform.toUpperCase()}_CLIENT_ID`
    const clientSecretEnv =
      platform === "facebook"
        ? "FACEBOOK_APP_SECRET"
        : platform === "youtube"
          ? "GOOGLE_CLIENT_SECRET"
          : platform === "tiktok"
            ? "TIKTOK_CLIENT_SECRET"
            : `${platform.toUpperCase()}_CLIENT_SECRET`

    const platformClientId = process.env[clientIdEnv]
    const platformClientSecret = process.env[clientSecretEnv]

    if (!platformClientId || !platformClientSecret) {
      return NextResponse.redirect(new URL("/admin/social-media?error=not_configured", request.url))
    }

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || request.headers.get("origin") || "http://localhost:3000"
    const redirectUri = `${baseUrl}/api/social/callback/${platform}`

    // Exchange code for token
    const tokenResponse = await fetch(tokenUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: platformClientId,
        client_secret: platformClientSecret,
        code,
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
      }),
    })

    const tokenData = await tokenResponse.json()

    if (tokenData.error) {
      console.error("Token error:", tokenData)
      return NextResponse.redirect(new URL(`/admin/social-media?error=${tokenData.error}`, request.url))
    }

    // Store credentials in database
    const supabase = await createClient()

    // Calculate token expiry
    const expiresIn = tokenData.expires_in || 3600
    const tokenExpiresAt = new Date(Date.now() + expiresIn * 1000).toISOString()

    // Update or create API credentials
    const { error: dbError } = await supabase.from("smm_api_credentials").upsert(
      {
        social_account_id: accountId,
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token || null,
        token_expires_at: tokenExpiresAt,
        api_user_id: tokenData.user_id || tokenData.open_id || null,
        is_valid: true,
        last_synced_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "social_account_id",
      },
    )

    if (dbError) {
      console.error("DB error:", dbError)
      return NextResponse.redirect(new URL("/admin/social-media?error=db_error", request.url))
    }

    // Update social account to mark as API connected
    await supabase.from("social_accounts").update({ api_connected: true }).eq("id", accountId)

    return NextResponse.redirect(new URL("/admin/social-media?success=connected", request.url))
  } catch (err) {
    console.error("OAuth callback error:", err)
    return NextResponse.redirect(new URL("/admin/social-media?error=unknown", request.url))
  }
}
