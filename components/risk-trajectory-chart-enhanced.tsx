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
    const baseCurrent = 16 + i * (68 - 16) / years
    const baseOptimal = 14 + i * (40 - 14) / years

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

  return (
    <div className="space-y-5">
      <div className={`${large ? "h-[400px]" : "h-[235px]"}`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 12, right: 18, left: -4, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 8" stroke="#253243" opacity={0.28} vertical={false} />
            <XAxis
              dataKey="year"
              stroke="#496170"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: "#5adfd7", opacity: 0.65 }}
              tick={{ fill: "#9fb1ba" }}
              style={{ fontFamily: "Inter, sans-serif" }}
            />
            <YAxis
              stroke="#496170"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: "#5adfd7", opacity: 0.65 }}
              tick={{ fill: "#9fb1ba" }}
              label={{
                value: "Risque MACE (%)",
                angle: -90,
                position: "insideLeft",
                style: { fontSize: 11, fill: "#9fb1ba", fontFamily: "Inter, sans-serif" },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#07111d",
                border: "1px solid rgba(90,223,215,0.2)",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#ffffff",
                fontFamily: "Inter, sans-serif",
                boxShadow: "0 18px 44px rgba(0,0,0,0.35)",
              }}
              labelStyle={{ color: "#5adfd7", marginBottom: "4px" }}
            />
            {timeCursor !== null && (
              <ReferenceLine
                x={data[timeCursor]?.year}
                stroke="#5adfd7"
                strokeDasharray="2 2"
                strokeWidth={2}
                opacity={0.6}
              />
            )}
            <Line
              type="monotone"
              dataKey="current"
              stroke="#41d7cf"
              strokeWidth={large ? 3 : 2}
              name="Risque Actuel"
              dot={{ fill: "#41d7cf", stroke: "#12333d", strokeWidth: 2, r: large ? 4 : 5 }}
              activeDot={{ r: large ? 6 : 4 }}
            />
            <Line
              type="monotone"
              dataKey="optimal"
              stroke="#617886"
              strokeWidth={large ? 3 : 2}
              name="Risque Cible"
              dot={{ fill: "#617886", stroke: "#0b1622", strokeWidth: 2, r: large ? 4 : 5 }}
              activeDot={{ r: large ? 6 : 4 }}
              opacity={0.9}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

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

      <div className="flex items-center justify-center gap-8 pt-2 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-0.5 w-6 bg-[#41d7cf]" />
          <span className="text-[#7fded8]/80">Actuel</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-0.5 w-6 bg-[#617886]" />
          <span className="text-[#7fded8]/80">Cible</span>
        </div>
      </div>
    </div>
  )
}
