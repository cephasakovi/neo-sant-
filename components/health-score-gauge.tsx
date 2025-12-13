"use client"

import { Badge } from "@/components/ui/badge"
import { TrendingDown, TrendingUp } from "lucide-react"

export function HealthScoreGauge() {
  const score = 68
  const trend = -2.3 // Negative means improvement
  const previousScore = score - trend

  const getScoreColor = (score: number) => {
    if (score >= 75) return { color: "#10b981", label: "Optimal" }
    if (score >= 50) return { color: "#fbbf24", label: "Modéré" }
    return { color: "#ef4444", label: "Critique" }
  }

  const scoreInfo = getScoreColor(score)
  const circumference = 2 * Math.PI * 70
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="space-y-6">
      {/* Gauge Display */}
      <div className="flex items-center justify-center py-4">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              fill="none"
              stroke="#1a2332"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Score circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              fill="none"
              stroke={scoreInfo.color}
              strokeWidth="16"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000"
              strokeLinecap="round"
              style={{
                filter: `drop-shadow(0 0 8px ${scoreInfo.color}40)`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-5xl font-bold text-white" style={{ fontFamily: "Inter, sans-serif" }}>
              {score}
            </div>
            <div className="text-sm text-cyan-400/70">/100</div>
            <div className="mt-2">
              <Badge
                variant="outline"
                className="text-xs border-current"
                style={{ borderColor: scoreInfo.color, color: scoreInfo.color }}
              >
                {scoreInfo.label}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Trend */}
      <div className="flex items-center justify-center gap-2">
        {trend < 0 ? (
          <>
            <TrendingDown className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400 font-medium">Amélioration de {Math.abs(trend).toFixed(1)}%</span>
          </>
        ) : (
          <>
            <TrendingUp className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-400 font-medium">Détérioration de {trend.toFixed(1)}%</span>
          </>
        )}
        <span className="text-xs text-cyan-400/50">vs. {previousScore.toFixed(0)}</span>
      </div>

      {/* Metrics Breakdown */}
      <div className="space-y-3 pt-4 border-t border-[#1a2332]">
        <div className="flex items-center justify-between">
          <span className="text-xs text-cyan-400/70">Cardiovasculaire</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-[#1a2332] rounded-full overflow-hidden">
              <div className="h-full bg-[#fbbf24]" style={{ width: "68%" }} />
            </div>
            <span className="text-xs text-white font-medium w-10 text-right">68%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-cyan-400/70">Compliance</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-[#1a2332] rounded-full overflow-hidden">
              <div className="h-full bg-[#10b981]" style={{ width: "85%" }} />
            </div>
            <span className="text-xs text-white font-medium w-10 text-right">85%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-cyan-400/70">Contrôle Facteurs</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 bg-[#1a2332] rounded-full overflow-hidden">
              <div className="h-full bg-[#fbbf24]" style={{ width: "72%" }} />
            </div>
            <span className="text-xs text-white font-medium w-10 text-right">72%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

