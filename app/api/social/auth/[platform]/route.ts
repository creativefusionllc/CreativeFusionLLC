import { NextResponse } from "next/server"

// OAuth configuration for each platform
const OAUTH_CONFIG: Record<
  string,
  {
    authUrl: string
    scopes: string[]
    clientIdEnv: string
    clientSecretEnv: string
  }
> = {
  instagram: {
    authUrl: "https://api.instagram.com/oauth/authorize",
    scopes: ["instagram_business_basic", "instagram_business_content_publish", "instagram_business_manage_messages"],
    clientIdEnv: "INSTAGRAM_CLIENT_ID",
    clientSecretEnv: "INSTAGRAM_CLIENT_SECRET",
  },
  facebook: {
    authUrl: "https://www.facebook.com/v18.0/dialog/oauth",
    scopes: [
      "pages_manage_posts",
      "pages_read_engagement",
      "pages_show_list",
      "instagram_basic",
      "instagram_content_publish",
    ],
    clientIdEnv: "FACEBOOK_APP_ID",
    clientSecretEnv: "FACEBOOK_APP_SECRET",
  },
  twitter: {
    authUrl: "https://twitter.com/i/oauth2/authorize",
    scopes: ["tweet.read", "tweet.write", "users.read", "offline.access"],
    clientIdEnv: "TWITTER_CLIENT_ID",
    clientSecretEnv: "TWITTER_CLIENT_SECRET",
  },
  linkedin: {
    authUrl: "https://www.linkedin.com/oauth/v2/authorization",
    scopes: ["r_liteprofile", "r_emailaddress", "w_member_social"],
    clientIdEnv: "LINKEDIN_CLIENT_ID",
    clientSecretEnv: "LINKEDIN_CLIENT_SECRET",
  },
  tiktok: {
    authUrl: "https://www.tiktok.com/v2/auth/authorize",
    scopes: ["user.info.basic", "video.publish", "video.list"],
    clientIdEnv: "TIKTOK_CLIENT_KEY",
    clientSecretEnv: "TIKTOK_CLIENT_SECRET",
  },
  youtube: {
    authUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    scopes: ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube.readonly"],
    clientIdEnv: "GOOGLE_CLIENT_ID",
    clientSecretEnv: "GOOGLE_CLIENT_SECRET",
  },
}

export async function GET(request: Request, { params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params
  const { searchParams } = new URL(request.url)
  const clientId = searchParams.get("client_id")
  const accountId = searchParams.get("account_id")

  const config = OAUTH_CONFIG[platform]
  if (!config) {
    return NextResponse.json({ error: "Unsupported platform" }, { status: 400 })
  }

  const platformClientId = process.env[config.clientIdEnv]
  if (!platformClientId) {
    return NextResponse.json(
      {
        error: `${platform} OAuth not configured. Please add ${config.clientIdEnv} and ${config.clientSecretEnv} to environment variables.`,
        setup_required: true,
        env_vars_needed: [config.clientIdEnv, config.clientSecretEnv],
      },
      { status: 400 },
    )
  }

  // Build redirect URI
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || request.headers.get("origin") || "http://localhost:3000"
  const redirectUri = `${baseUrl}/api/social/callback/${platform}`

  // Store state for security (includes client and account IDs)
  const state = Buffer.from(JSON.stringify({ clientId, accountId, timestamp: Date.now() })).toString("base64")

  // Build OAuth URL
  const authUrl = new URL(config.authUrl)
  authUrl.searchParams.set("client_id", platformClientId)
  authUrl.searchParams.set("redirect_uri", redirectUri)
  authUrl.searchParams.set("response_type", "code")
  authUrl.searchParams.set("scope", config.scopes.join(" "))
  authUrl.searchParams.set("state", state)

  // Platform-specific params
  if (platform === "twitter") {
    authUrl.searchParams.set("code_challenge", "challenge")
    authUrl.searchParams.set("code_challenge_method", "plain")
  }
  if (platform === "youtube") {
    authUrl.searchParams.set("access_type", "offline")
    authUrl.searchParams.set("prompt", "consent")
  }

  return NextResponse.json({ auth_url: authUrl.toString() })
}
