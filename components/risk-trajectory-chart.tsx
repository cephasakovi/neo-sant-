"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"

const generateData = (pressureReduction: number) => {
  const baseRisk = [
    { year: "Actuel", current: 15, optimal: 15 },
    { year: "T+1", current: 22, optimal: 18 - pressureReduction * 0.5 },
    { year: "T+2", current: 31, optimal: 22 - pressureReduction * 1 },
    { year: "T+3", current: 42, optimal: 27 - pressureReduction * 1.5 },
    { year: "T+4", current: 55, optimal: 33 - pressureReduction * 2 },
    { year: "T+5", current: 68, optimal: 40 - pressureReduction * 2.5 },
  ]
  return baseRisk
}

export function RiskTrajectoryChart() {
  const [pressureReduction, setPressureReduction] = useState(0)
  const data = generateData(pressureReduction)

  return (
    <div className="space-y-4">
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="year" stroke="oklch(0.55 0.02 200)" fontSize={10} tickLine={false} />
            <YAxis
              stroke="oklch(0.55 0.02 200)"
              fontSize={10}
              tickLine={false}
              label={{
                value: "Risque MACE (%)",
                angle: -90,
                position: "insideLeft",
                style: { fontSize: 10, fill: "oklch(0.55 0.02 200)" },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.12 0.02 240)",
                border: "1px solid oklch(0.20 0.025 240)",
                borderRadius: "0.5rem",
                fontSize: "12px",
              }}
            />
            <Line
              type="monotone"
              dataKey="current"
              stroke="oklch(0.58 0.22 25)"
              strokeWidth={2}
              name="Risque Actuel"
              dot={{ fill: "oklch(0.58 0.22 25)", r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="optimal"
              stroke="oklch(0.70 0.15 140)"
              strokeWidth={2}
              name="Risque Cible"
              dot={{ fill: "oklch(0.70 0.15 140)", r: 3 }}
              strokeDasharray="5 5"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2 pt-2 border-t border-border">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Simulation "What-If"</span>
          <span className="text-foreground font-medium">-{pressureReduction} mmHg</span>
        </div>
        <div className="space-y-1">
          <label className="text-xs text-muted-foreground">Réduction PA Systolique</label>
          <Slider
            value={[pressureReduction]}
            onValueChange={(val) => setPressureReduction(val[0])}
            max={20}
            step={1}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 text-xs pt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-destructive" />
          <span className="text-muted-foreground">Actuel</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-success" style={{ borderTop: "1px dashed" }} />
          <span className="text-muted-foreground">Cible</span>
        </div>
      </div>
    </div>
  )
}
