"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function XAIContributionWidget() {
  const contributions = [
    {
      category: "Génétique",
      percentage: 35,
      color: "#ef4444",
      factors: [
        { name: "Antécédents familiaux", impact: 18 },
        { name: "Prédisposition CAD", impact: 12 },
        { name: "Polymorphismes APOE", impact: 5 },
      ],
    },
    {
      category: "Mode de Vie",
      percentage: 28,
      color: "#fb923c",
      factors: [
        { name: "Sédentarité", impact: 15 },
        { name: "Alimentation", impact: 8 },
        { name: "Stress chronique", impact: 5 },
      ],
    },
    {
      category: "Métabolique",
      percentage: 22,
      color: "#fbbf24",
      factors: [
        { name: "LDL élevé", impact: 10 },
        { name: "HbA1c borderline", impact: 7 },
        { name: "Inflammation (CRP)", impact: 5 },
      ],
    },
    {
      category: "Clinique",
      percentage: 15,
      color: "#60a5fa",
      factors: [
        { name: "Hypertension", impact: 8 },
        { name: "Calcification coronaire", impact: 7 },
      ],
    },
  ]

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  // Calculate ring segments for sunburst visualization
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

  // Calculer les angles de manière déterministe pour éviter les erreurs d'hydratation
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
    <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <div className="w-1 h-4 bg-primary rounded-full" />
          Explication IA (XAI)
        </h2>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-4 h-4 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs max-w-xs">
                Contribution de chaque facteur au risque cardiovasculaire prédit à 5 ans
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="flex items-center gap-6">
        {/* Sunburst Chart */}
        <div className="relative w-48 h-48">
          <svg viewBox="-100 -100 200 200" className="w-full h-full" suppressHydrationWarning>
            <defs>
              {contributions.map((contrib, idx) => (
                <filter key={idx} id={`glow-${idx}`}>
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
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

              return (
                <path
                  key={idx}
                  d={getArcPath(startAngle, endAngle, 60, 90)}
                  fill={contrib.color}
                  opacity={hoveredCategory === contrib.category ? 1 : 0.8}
                  className="transition-all cursor-pointer"
                  filter={hoveredCategory === contrib.category ? `url(#glow-${idx})` : undefined}
                  onMouseEnter={() => setHoveredCategory(contrib.category)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  suppressHydrationWarning
                />
              )
            })}

            {/* Center circle with risk percentage */}
            <circle cx="0" cy="0" r="55" fill="hsl(var(--card))" opacity="0.9" />
            <text
              x="0"
              y="-5"
              textAnchor="middle"
              className="text-2xl font-bold fill-foreground"
              style={{ fontSize: "24px" }}
            >
              42%
            </text>
            <text
              x="0"
              y="15"
              textAnchor="middle"
              className="text-xs fill-muted-foreground"
              style={{ fontSize: "10px" }}
            >
              Risque 5 ans
            </text>
          </svg>
        </div>

        {/* Legend and Details */}
        <div className="flex-1 space-y-3">
          {contributions.map((contrib) => (
            <div
              key={contrib.category}
              className={`p-3 rounded-lg border transition-all cursor-pointer ${
                hoveredCategory === contrib.category ? "bg-secondary border-primary" : "bg-secondary/50 border-border"
              }`}
              onMouseEnter={() => setHoveredCategory(contrib.category)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: contrib.color }} />
                  <span className="text-sm font-medium text-foreground">{contrib.category}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {contrib.percentage}%
                </Badge>
              </div>

              {hoveredCategory === contrib.category && (
                <div className="space-y-1 mt-2 pl-5">
                  {contrib.factors.map((factor) => (
                    <div key={factor.name} className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{factor.name}</span>
                      <span className="text-foreground font-medium">{factor.impact}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Intervention prioritaire:</span> Les facteurs génétiques étant
          non-modifiables, concentrez-vous sur le mode de vie (28%) et les biomarqueurs métaboliques (22%) pour réduire
          le risque de 15-20 points.
        </p>
      </div>
    </Card>
  )
}
