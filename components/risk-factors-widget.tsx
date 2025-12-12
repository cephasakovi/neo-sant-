"use client"

export function RiskFactorsWidget() {
  const factors = [
    { name: "Génétique", value: 35, color: "oklch(0.65 0.19 195)" },
    { name: "Métabolique", value: 42, color: "oklch(0.75 0.18 70)" },
    { name: "Mode de vie", value: 23, color: "oklch(0.58 0.22 25)" },
  ]

  const total = factors.reduce((acc, f) => acc + f.value, 0)

  return (
    <div className="space-y-4">
      {/* Circular progress rings */}
      <div className="flex items-center justify-center py-4">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            {factors.map((factor, index) => {
              const radius = 50 - index * 12
              const circumference = 2 * Math.PI * radius
              const offset = circumference - (factor.value / total) * circumference

              return (
                <circle
                  key={factor.name}
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke={factor.color}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  className="transition-all duration-500"
                />
              )
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">100%</div>
              <div className="text-xs text-muted-foreground">Facteurs</div>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2">
        {factors.map((factor) => (
          <div key={factor.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: factor.color }} />
              <span className="text-xs text-foreground">{factor.name}</span>
            </div>
            <div className="text-xs font-medium text-foreground">{factor.value}%</div>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Analyse XAI des contributions relatives au risque cardiovasculaire global.
        </p>
      </div>
    </div>
  )
}
