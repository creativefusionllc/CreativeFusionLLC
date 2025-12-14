"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bot, CheckCircle2, PlayCircle, StopCircle, Zap } from "lucide-react"
import { toast } from "sonner"

export default function AutomationPage() {
  const [isRunning, setIsRunning] = useState(false)
  const [loading, setLoading] = useState(false)

  const startAutomation = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/automation/start", {
        method: "POST",
      })
      const data = await response.json()
      if (data.success) {
        setIsRunning(true)
        toast.success("AI Automation Engine started!")
      } else {
        toast.error("Failed to start automation")
      }
    } catch (error) {
      toast.error("Error starting automation")
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      title: "Website Monitoring",
      description: "24/7 uptime & performance monitoring with auto-alerts",
      icon: "🌐",
    },
    {
      title: "SEO Auto-Optimization",
      description: "AI generates and applies SEO improvements automatically",
      icon: "🔍",
    },
    {
      title: "GMB Auto-Reply",
      description: "Responds to Google Business reviews instantly",
      icon: "⭐",
    },
    {
      title: "Social Content AI",
      description: "Generates engaging posts for all platforms",
      icon: "📱",
    },
    {
      title: "Lead Scoring",
      description: "AI scores all leads and prioritizes hot prospects",
      icon: "🎯",
    },
    {
      title: "Lead Nurturing",
      description: "Sends personalized emails to warm leads automatically",
      icon: "💌",
    },
    {
      title: "Auto Publishing",
      description: "Publishes scheduled content at optimal times",
      icon: "📤",
    },
    {
      title: "AI Action Log",
      description: "Full transparency - see everything AI does",
      icon: "📋",
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">AI Automation Engine</h1>
            <p className="text-muted-foreground">Fully autonomous marketing, SEO & lead generation AI</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant={isRunning ? "default" : "secondary"} className="gap-2">
              {isRunning ? <CheckCircle2 className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              {isRunning ? "Running" : "Stopped"}
            </Badge>
            <Button onClick={startAutomation} disabled={loading || isRunning} size="lg">
              {isRunning ? (
                <>
                  <StopCircle className="mr-2 h-5 w-5" />
                  Stop Engine
                </>
              ) : (
                <>
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Start Automation
                </>
              )}
            </Button>
          </div>
        </div>

        <Card className="border-green-500/20 bg-green-500/5">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-green-500/10 p-3">
                <Zap className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold text-green-700 dark:text-green-400">100% Automated Operations</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Click "Start Automation" to enable AI-powered 24/7 monitoring, content generation, lead scoring, and
                  auto-publishing across all clients. The AI will work autonomously and log all actions for
                  transparency.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{feature.icon}</span>
                  {isRunning && <Badge variant="outline">Active</Badge>}
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
