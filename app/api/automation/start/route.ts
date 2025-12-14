import { NextResponse } from "next/server"
import { automationEngine } from "@/lib/ai/automation-engine"

export async function POST() {
  try {
    await automationEngine.start()
    return NextResponse.json({
      success: true,
      message: "AI Automation Engine started successfully",
      features: [
        "24/7 Website Monitoring",
        "Auto SEO Optimization",
        "GMB Review Auto-Reply",
        "Social Content Generation",
        "Lead Scoring & Nurturing",
        "Auto Post Publishing",
      ],
    })
  } catch (error) {
    console.error("[v0] Failed to start automation:", error)
    return NextResponse.json({ success: false, error: "Failed to start automation engine" }, { status: 500 })
  }
}
