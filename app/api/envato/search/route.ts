import { type NextRequest, NextResponse } from "next/server"
import { getEnvatoClient } from "@/lib/envato/envato-client"
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get("q") || ""
    const type = searchParams.get("type") || ""
    const page = Number.parseInt(searchParams.get("page") || "1")
    const perPage = Number.parseInt(searchParams.get("per_page") || "20")

    if (!query) {
      return NextResponse.json({ error: "Query parameter required" }, { status: 400 })
    }

    const envatoClient = await getEnvatoClient()
    const results = await envatoClient.searchAssets(query, {
      type,
      page,
      perPage,
    })

    // Log search history
    const cookieStore = await cookies()
    const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    })

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) {
      await supabase.from("envato_search_history").insert({
        search_query: query,
        filters: { type: type || null },
        results_count: results.total,
        user_id: user.id,
      })
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error("Envato search API error:", error)
    return NextResponse.json({ error: "Failed to search Envato assets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { assetId, clientId, usedIn, usageContext } = body

    const cookieStore = await cookies()
    const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    })

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Record asset usage
    const { error } = await supabase.from("envato_client_usage").insert({
      client_id: clientId,
      asset_id: assetId,
      used_in: usedIn,
      usage_context: usageContext,
    })

    if (error) {
      console.error("Failed to record usage:", error)
      return NextResponse.json({ error: "Failed to record asset usage" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Envato usage tracking error:", error)
    return NextResponse.json({ error: "Failed to track asset usage" }, { status: 500 })
  }
}
