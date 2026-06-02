"use client"

import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Card } from "@/components/ui/card"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatIfSimulationPanel() {
  const [imcReduction, setImcReduction] = useState(0)
  const [pressureReduction, setPressureReduction] = useState(0)
  const [activityIncrease, setActivityIncrease] = useState(0)

  const resetSimulation = () => {
    setImcReduction(0)
    setPressureReduction(0)
    setActivityIncrease(0)
  }

  // Calculer l'impact estimé sur le risque
  const estimatedRiskReduction = Math.round(
    pressureReduction * 0.3 + imcReduction * 0.2 + activityIncrease * 0.15
  )

  return (
    <div className="space-y-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <p className="max-w-36 text-sm leading-relaxed text-[#7fded8]/78">Modifiez les paramètres pour voir l'impact</p>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetSimulation}
          className="h-8 rounded-md px-2 text-sm text-[#7fded8]/78 hover:bg-cyan-300/10 hover:text-white"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#7fded8]/78">Réduction IMC</span>
          <span className="font-medium text-white">-{imcReduction} points</span>
        </div>
        <Slider value={[imcReduction]} onValueChange={(val) => setImcReduction(val[0])} max={10} step={0.5} className="w-full" />
        <p className="text-sm text-[#35d6ca]/65">Impact estimé: -{Math.round(imcReduction * 0.2)}% de risque</p>
      </div>

      <div className="space-y-3 border-t border-cyan-200/8 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#7fded8]/78">Réduction PA Systolique</span>
          <span className="font-medium text-white">-{pressureReduction} mmHg</span>
        </div>
        <Slider value={[pressureReduction]} onValueChange={(val) => setPressureReduction(val[0])} max={30} step={1} className="w-full" />
        <p className="text-sm text-[#35d6ca]/65">Impact estimé: -{Math.round(pressureReduction * 0.3)}% de risque</p>
      </div>

      <div className="space-y-3 border-t border-cyan-200/8 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#7fded8]/78">Augmentation Activité</span>
          <span className="font-medium text-white">+{activityIncrease} min/jour</span>
        </div>
        <Slider value={[activityIncrease]} onValueChange={(val) => setActivityIncrease(val[0])} max={60} step={5} className="w-full" />
        <p className="text-sm text-[#35d6ca]/65">Impact estimé: -{Math.round(activityIncrease * 0.15)}% de risque</p>
      </div>

      {estimatedRiskReduction > 0 && (
        <Card className="mt-4 rounded-md border-cyan-300/20 bg-cyan-300/8 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-cyan-100/70">Réduction totale estimée</span>
            <span className="text-lg font-bold text-cyan-400">-{estimatedRiskReduction}%</span>
          </div>
          <p className="mt-1 text-xs text-cyan-100/50">
            Le risque à 5 ans passerait de 68% à {68 - estimatedRiskReduction}%
          </p>
        </Card>
      )}
    </div>
  )
}
