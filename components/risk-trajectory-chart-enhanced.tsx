"use client"

import { useState, useMemo } from "react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine, CartesianGrid } from "recharts"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

type TimeFilter = "realtime" | "3months" | "1year" | "5years"

interface RiskTrajectoryChartEnhancedProps {
  timeFilter: TimeFilter
  large?: boolean
}

// Générer les données selon le filtre temporel
const generateData = (timeFilter: TimeFilter, imcReduction: number, pressureReduction: number, activityIncrease: number) => {
  const years = timeFilter === "realtime" ? 1 : timeFilter === "3months" ? 1 : timeFilter === "1year" ? 5 : 10

  const data = []
  for (let i = 0; i <= years; i++) {
    const year = i === 0 ? "Actuel" : `T+${i}`
    const baseCurrent = 15 + i * (68 - 15) / years
    const baseOptimal = 15 + i * (40 - 15) / years

    // Ajuster selon les simulations
    const optimalAdjusted =
      baseOptimal - pressureReduction * 0.3 - imcReduction * 0.2 - activityIncrease * 0.15

    data.push({
      year,
      current: Math.round(baseCurrent * 10) / 10,
      optimal: Math.max(5, Math.round(optimalAdjusted * 10) / 10),
    })
  }
  return data
}

export function RiskTrajectoryChartEnhanced({ timeFilter, large = false }: RiskTrajectoryChartEnhancedProps) {
  const [imcReduction, setImcReduction] = useState(0)
  const [pressureReduction, setPressureReduction] = useState(0)
  const [activityIncrease, setActivityIncrease] = useState(0)
  const [timeCursor, setTimeCursor] = useState<number | null>(null)

  const data = useMemo(
    () => generateData(timeFilter, imcReduction, pressureReduction, activityIncrease),
    [timeFilter, imcReduction, pressureReduction, activityIncrease]
  )

  const height = large ? 400 : 200

  return (
    <div className="space-y-4">
      {/* Graphique Principal */}
      <div className={`${large ? "h-[400px]" : "h-[200px]"}`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2332" opacity={0.3} />
            <XAxis
              dataKey="year"
              stroke="#60a5fa"
              fontSize={11}
              tickLine={false}
              tick={{ fill: "#94a3b8" }}
              style={{ fontFamily: "Inter, sans-serif" }}
            />
            <YAxis
              stroke="#60a5fa"
              fontSize={11}
              tickLine={false}
              tick={{ fill: "#94a3b8" }}
              label={{
                value: "Risque MACE (%)",
                angle: -90,
                position: "insideLeft",
                style: { fontSize: 11, fill: "#94a3b8", fontFamily: "Inter, sans-serif" },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f1624",
                border: "1px solid #1a2332",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#ffffff",
                fontFamily: "Inter, sans-serif",
              }}
              labelStyle={{ color: "#60a5fa", marginBottom: "4px" }}
            />
            {/* Ligne de référence pour le curseur temporel */}
            {timeCursor !== null && (
              <ReferenceLine
                x={data[timeCursor]?.year}
                stroke="#60a5fa"
                strokeDasharray="2 2"
                strokeWidth={2}
                opacity={0.6}
              />
            )}
            {/* Courbe Actuelle (Rouge/Orange) */}
            <Line
              type="monotone"
              dataKey="current"
              stroke="#ef4444"
              strokeWidth={large ? 3 : 2}
              name="Risque Actuel"
              dot={{ fill: "#ef4444", r: large ? 4 : 3 }}
              activeDot={{ r: large ? 6 : 4 }}
            />
            {/* Courbe Optimale (Vert) */}
            <Line
              type="monotone"
              dataKey="optimal"
              stroke="#10b981"
              strokeWidth={large ? 3 : 2}
              name="Risque Cible"
              dot={{ fill: "#10b981", r: large ? 4 : 3 }}
              activeDot={{ r: large ? 6 : 4 }}
              strokeDasharray="5 5"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Curseur Temporel (uniquement pour la vue large) */}
      {large && (
        <div className="space-y-2 pt-2 border-t border-[#1a2332]">
          <div className="flex items-center justify-between text-xs">
            <span className="text-cyan-400/70">Curseur Temporel</span>
            {timeCursor !== null && (
              <span className="text-white font-medium">
                {data[timeCursor]?.year}: Actuel {data[timeCursor]?.current}% | Cible {data[timeCursor]?.optimal}%
              </span>
            )}
          </div>
          <Slider
            value={timeCursor !== null ? [timeCursor] : [0]}
            onValueChange={(val) => setTimeCursor(val[0])}
            max={data.length - 1}
            step={1}
            className="w-full"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTimeCursor(null)}
            className="w-full text-xs text-cyan-400/70 hover:text-white"
          >
            Réinitialiser
          </Button>
        </div>
      )}

      {/* Légende */}
      <div className="flex items-center gap-6 text-xs pt-2">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#ef4444]" />
          <span className="text-cyan-400/70">Actuel</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-[#10b981]" style={{ borderTop: "1px dashed" }} />
          <span className="text-cyan-400/70">Cible</span>
        </div>
      </div>
    </div>
  )
}

