"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function XAIContributionWidgetEnhanced() {
  const contributions = [
    {
      category: "Génétique",
      percentage: 30,
      color: "#ef4444",
      factors: [
        { name: "Antécédents familiaux", impact: 18 },
        { name: "Prédisposition CAD", impact: 12 },
      ],
    },
    {
      category: "Mode de Vie",
      percentage: 45,
      color: "#fb923c",
      factors: [
        { name: "Sédentarité", impact: 25 },
        { name: "Alimentation", impact: 12 },
        { name: "Stress chronique", impact: 8 },
      ],
    },
    {
      category: "Métabolique",
      percentage: 15,
      color: "#fbbf24",
      factors: [
        { name: "LDL élevé", impact: 8 },
        { name: "HbA1c borderline", impact: 7 },
      ],
    },
    {
      category: "Environnement",
      percentage: 10,
      color: "#60a5fa",
      factors: [
        { name: "Pollution atmosphérique", impact: 6 },
        { name: "Exposition professionnelle", impact: 4 },
      ],
    },
  ]

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const getArcPath = (startAngle: number, endAngle: number, innerRadius: number, outerRadius: number) => {
    const start = polarToCartesian(0, 0, innerRadius, endAngle)
    const end = polarToCartesian(0, 0, innerRadius, startAngle)
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1"

    return [
      `M ${start.x} ${start.y}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
      `L ${polarToCartesian(0, 0, outerRadius, startAngle).x} ${polarToCartesian(0, 0, outerRadius, startAngle).y}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${polarToCartesian(0, 0, outerRadius, endAngle).x} ${polarToCartesian(0, 0, outerRadius, endAngle).y}`,
      "Z",
    ].join(" ")
  }

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    }
  }

  const calculateAngles = () => {
    let currentAngle = 0
    return contributions.map((contrib) => {
      const startAngle = currentAngle
      const endAngle = currentAngle + (contrib.percentage / 100) * 360
      currentAngle = endAngle
      return { startAngle, endAngle }
    })
  }

  const angles = calculateAngles()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-xs text-cyan-400/70">Les 5 facteurs les plus influents</h4>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-4 h-4 text-cyan-400/70 hover:text-cyan-400" />
            </TooltipTrigger>
            <TooltipContent className="bg-[#0f1624] border-[#1a2332] text-white">
              <p className="text-xs max-w-xs">
                Cliquez sur un segment pour voir les sous-facteurs détaillés
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="flex items-start gap-8">
        {/* Sunburst Chart - Plus grand */}
        <div className="relative w-64 h-64 flex-shrink-0">
          <svg viewBox="-120 -120 240 240" className="w-full h-full" suppressHydrationWarning>
            <defs>
              {contributions.map((contrib, idx) => (
                <filter key={idx} id={`glow-enhanced-${idx}`}>
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              ))}
            </defs>

            {/* Outer ring - Categories */}
            {contributions.map((contrib, idx) => {
              const { startAngle, endAngle } = angles[idx]
              const isSelected = selectedCategory === contrib.category

              return (
                <path
                  key={idx}
                  d={getArcPath(startAngle, endAngle, 70, 110)}
                  fill={contrib.color}
                  opacity={isSelected ? 1 : selectedCategory ? 0.3 : 0.85}
                  className="transition-all cursor-pointer hover:opacity-100"
                  filter={isSelected ? `url(#glow-enhanced-${idx})` : undefined}
                  onClick={() => setSelectedCategory(isSelected ? null : contrib.category)}
                  onMouseEnter={() => !selectedCategory && setSelectedCategory(contrib.category)}
                  suppressHydrationWarning
                />
              )
            })}

            {/* Center circle */}
            <circle cx="0" cy="0" r="65" fill="#0f1624" opacity="0.95" />
            <text
              x="0"
              y="-10"
              textAnchor="middle"
              className="text-3xl font-bold fill-white"
              style={{ fontSize: "32px", fontFamily: "Inter, sans-serif" }}
            >
              42%
            </text>
            <text
              x="0"
              y="15"
              textAnchor="middle"
              className="text-xs fill-cyan-400/70"
              style={{ fontSize: "12px", fontFamily: "Inter, sans-serif" }}
            >
              Risque 5 ans
            </text>
          </svg>
        </div>

        {/* Legend and Details */}
        <div className="flex-1 space-y-3 min-w-0">
          {contributions.map((contrib) => {
            const isSelected = selectedCategory === contrib.category
            return (
              <div
                key={contrib.category}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-cyan-500/20 border-cyan-500/50 shadow-lg shadow-cyan-500/20"
                    : "bg-[#0f1624]/50 border-[#1a2332] hover:bg-[#0f1624]"
                }`}
                onClick={() => setSelectedCategory(isSelected ? null : contrib.category)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: contrib.color }}
                    />
                    <span className="text-sm font-semibold text-white">{contrib.category}</span>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      isSelected ? "border-cyan-500 text-cyan-400" : "border-[#1a2332] text-cyan-400/70"
                    }`}
                  >
                    {contrib.percentage}%
                  </Badge>
                </div>

                {isSelected && (
                  <div className="space-y-2 mt-3 pt-3 border-t border-[#1a2332]">
                    <p className="text-xs font-medium text-cyan-400/70 mb-2">Sous-facteurs:</p>
                    {contrib.factors.map((factor) => (
                      <div key={factor.name} className="flex items-center justify-between text-xs">
                        <span className="text-cyan-400/70">{factor.name}</span>
                        <span className="text-white font-medium">{factor.impact}%</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Intervention Priority */}
      <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
        <p className="text-xs text-cyan-400/70">
          <span className="font-semibold text-cyan-400">Intervention prioritaire:</span> Les facteurs génétiques étant
          non-modifiables, concentrez-vous sur le mode de vie (45%) et les biomarqueurs métaboliques (15%) pour réduire
          le risque de 15-20 points.
        </p>
      </div>
    </div>
  )
}

