"use client"

import { Badge } from "@/components/ui/badge"
import { TrendingDown } from "lucide-react"

export function HealthScoreWidget() {
  const score = 68
  const trend = -2.3 // Negative means improvement

  const getScoreColor = (score: number) => {
    if (score >= 75) return "success"
    if (score >= 50) return "warning"
    return "destructive"
  }

  const scoreColor = getScoreColor(score)

  return (
    <div className="space-y-4">
      {/* Score Display */}
      <div className="flex items-center justify-center py-6">
        <div className="relative">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle cx="64" cy="64" r="56" fill="none" stroke="oklch(0.20 0.025 240)" strokeWidth="12" />
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke={`var(--color-${scoreColor})`}
              strokeWidth="12"
              strokeDasharray={2 * Math.PI * 56}
              strokeDashoffset={2 * Math.PI * 56 * (1 - score / 100)}
              className="transition-all duration-1000"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-bold text-foreground">{score}</div>
              <div className="text-xs text-muted-foreground">/100</div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center justify-center gap-2">
        <Badge variant="outline" className={`border-${scoreColor} text-${scoreColor}`}>
          Niveau de Risque Modéré
        </Badge>
        <div className="flex items-center gap-1 text-xs text-success">
          <TrendingDown className="w-3 h-3" />
          <span>{Math.abs(trend)}%</span>
        </div>
      </div>

      {/* Metrics */}
      <div className="space-y-3 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Santé Cardiovasculaire</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-warning" style={{ width: "68%" }} />
            </div>
            <span className="text-xs text-foreground font-medium">68%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Compliance Thérapeutique</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-success" style={{ width: "85%" }} />
            </div>
            <span className="text-xs text-foreground font-medium">85%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Contrôle des Facteurs</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-warning" style={{ width: "72%" }} />
            </div>
            <span className="text-xs text-foreground font-medium">72%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
