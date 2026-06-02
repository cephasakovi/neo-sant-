"use client"

import { Badge } from "@/components/ui/badge"
import { TrendingDown, TrendingUp } from "lucide-react"

export function HealthScoreGauge() {
  const score = 68
  const trend = -2.3 // Negative means improvement
  const previousScore = score - trend

  const getScoreColor = (score: number) => {
    if (score >= 75) return { color: "#35d6ca", label: "Optimal" }
    if (score >= 50) return { color: "#35d6ca", label: "Modéré" }
    return { color: "#ef4444", label: "Critique" }
  }

  const scoreInfo = getScoreColor(score)
  const circumference = 2 * Math.PI * 92
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-center pb-3 pt-2">
        <div className="relative h-64 w-64">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="92"
              fill="none"
              stroke="#152434"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <circle
              cx="128"
              cy="128"
              r="92"
              fill="none"
              stroke={scoreInfo.color}
              strokeWidth="18"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000"
              strokeLinecap="round"
              style={{
                filter: `drop-shadow(0 0 12px ${scoreInfo.color}55)`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-6xl font-semibold tracking-[-0.03em] text-white" style={{ fontFamily: "Inter, sans-serif" }}>
              {score}
            </div>
            <div className="mt-2 text-lg text-[#35d6ca]/75">/100</div>
            <div className="mt-2">
              <Badge
                variant="outline"
                className="rounded-md border-current bg-[#35d6ca]/7 px-3 py-1 text-sm"
                style={{ borderColor: scoreInfo.color, color: scoreInfo.color }}
              >
                {scoreInfo.label}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center gap-4">
        {trend < 0 ? (
          <>
            <div className="flex items-start gap-3 text-[#35d6ca]">
              <TrendingDown className="mt-1 h-4 w-4" />
              <span className="text-lg font-semibold leading-tight">Amélioration de<br />{Math.abs(trend).toFixed(1)}%</span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start gap-3 text-red-400">
              <TrendingUp className="mt-1 h-4 w-4" />
              <span className="text-lg font-semibold leading-tight">Détérioration de<br />{trend.toFixed(1)}%</span>
            </div>
          </>
        )}
        <span className="text-sm font-semibold text-white/50">vs.<br />{previousScore.toFixed(0)}</span>
      </div>

      <div className="space-y-6 border-t border-cyan-200/8 pt-7">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/58">Cardiovasculaire</span>
          <div className="flex items-center gap-2">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-[#142334]">
              <div className="h-full rounded-full bg-[#35d6ca]" style={{ width: "68%" }} />
            </div>
            <span className="w-11 text-right text-sm font-semibold text-white">68%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/58">Compliance</span>
          <div className="flex items-center gap-2">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-[#142334]">
              <div className="h-full rounded-full bg-[#35d6ca]" style={{ width: "85%" }} />
            </div>
            <span className="w-11 text-right text-sm font-semibold text-white">85%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/58">Contrôle<br />Facteurs</span>
          <div className="flex items-center gap-2">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-[#142334]">
              <div className="h-full rounded-full bg-[#35d6ca]" style={{ width: "72%" }} />
            </div>
            <span className="w-11 text-right text-sm font-semibold text-white">72%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
