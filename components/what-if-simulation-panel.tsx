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
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-cyan-400/70">Modifiez les paramètres pour voir l'impact</p>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetSimulation}
          className="text-xs text-cyan-400/70 hover:text-white h-6"
        >
          <RotateCcw className="w-3 h-3 mr-1" />
          Reset
        </Button>
      </div>

      {/* IMC Reduction */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-cyan-400/70">Réduction IMC</span>
          <span className="text-white font-medium">-{imcReduction} points</span>
        </div>
        <Slider
          value={[imcReduction]}
          onValueChange={(val) => setImcReduction(val[0])}
          max={10}
          step={0.5}
          className="w-full"
        />
        <p className="text-xs text-cyan-400/50">Impact estimé: -{Math.round(imcReduction * 0.2)}% de risque</p>
      </div>

      {/* Pressure Reduction */}
      <div className="space-y-2 pt-2 border-t border-[#1a2332]">
        <div className="flex items-center justify-between text-xs">
          <span className="text-cyan-400/70">Réduction PA Systolique</span>
          <span className="text-white font-medium">-{pressureReduction} mmHg</span>
        </div>
        <Slider
          value={[pressureReduction]}
          onValueChange={(val) => setPressureReduction(val[0])}
          max={30}
          step={1}
          className="w-full"
        />
        <p className="text-xs text-cyan-400/50">Impact estimé: -{Math.round(pressureReduction * 0.3)}% de risque</p>
      </div>

      {/* Activity Increase */}
      <div className="space-y-2 pt-2 border-t border-[#1a2332]">
        <div className="flex items-center justify-between text-xs">
          <span className="text-cyan-400/70">Augmentation Activité</span>
          <span className="text-white font-medium">+{activityIncrease} min/jour</span>
        </div>
        <Slider
          value={[activityIncrease]}
          onValueChange={(val) => setActivityIncrease(val[0])}
          max={60}
          step={5}
          className="w-full"
        />
        <p className="text-xs text-cyan-400/50">Impact estimé: -{Math.round(activityIncrease * 0.15)}% de risque</p>
      </div>

      {/* Résumé de l'impact */}
      {estimatedRiskReduction > 0 && (
        <Card className="bg-cyan-500/10 border-cyan-500/20 p-3 mt-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-cyan-400/70">Réduction totale estimée</span>
            <span className="text-lg font-bold text-cyan-400">-{estimatedRiskReduction}%</span>
          </div>
          <p className="text-xs text-cyan-400/50 mt-1">
            Le risque à 5 ans passerait de 68% à {68 - estimatedRiskReduction}%
          </p>
        </Card>
      )}
    </div>
  )
}

