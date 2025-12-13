"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Activity, Heart, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CriticalAction {
  id: number
  title: string
  description: string
  impact: string
  priority: "high" | "medium" | "low"
  icon: React.ReactNode
  estimatedRiskReduction: number
}

export function CriticalActionsWidget() {
  const actions: CriticalAction[] = [
    {
      id: 1,
      title: "Augmenter l'activité physique",
      description: "30 minutes d'exercice modéré par jour",
      impact: "Réduction du risque cardiovasculaire",
      priority: "high",
      icon: <Activity className="w-5 h-5" />,
      estimatedRiskReduction: 15,
    },
    {
      id: 2,
      title: "Ajuster le dosage médicamenteux",
      description: "Révision de la posologie des statines",
      impact: "Optimisation du contrôle lipidique",
      priority: "high",
      icon: <Heart className="w-5 h-5" />,
      estimatedRiskReduction: 12,
    },
    {
      id: 3,
      title: "Consulter un nutritionniste",
      description: "Plan alimentaire personnalisé",
      impact: "Amélioration des biomarqueurs métaboliques",
      priority: "medium",
      icon: <Utensils className="w-5 h-5" />,
      estimatedRiskReduction: 10,
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 border-red-500/50 text-red-400"
      case "medium":
        return "bg-orange-500/20 border-orange-500/50 text-orange-400"
      default:
        return "bg-yellow-500/20 border-yellow-500/50 text-yellow-400"
    }
  }

  return (
    <div className="space-y-3">
      {actions.map((action, index) => (
        <Card
          key={action.id}
          className={`bg-[#0f1624] border-[#1a2332] p-4 hover:border-cyan-500/30 transition-all cursor-pointer group ${
            index === 0 ? "ring-2 ring-cyan-500/20" : ""
          }`}
        >
          <div className="flex items-start gap-3">
            {/* Icon */}
            <div className={`p-2 rounded-lg ${getPriorityColor(action.priority)} flex-shrink-0`}>
              {action.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">
                  {action.title}
                </h4>
                <Badge
                  variant="outline"
                  className={`text-xs flex-shrink-0 ${getPriorityColor(action.priority)}`}
                >
                  {action.priority === "high" ? "Priorité" : "Moyenne"}
                </Badge>
              </div>
              <p className="text-xs text-cyan-400/70 mb-2">{action.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-cyan-400/50">{action.impact}</span>
                <div className="flex items-center gap-1 text-xs text-cyan-400">
                  <span className="font-medium">-{action.estimatedRiskReduction}%</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}

      {/* Summary */}
      <div className="mt-4 p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
        <p className="text-xs text-cyan-400/70">
          <span className="font-semibold text-cyan-400">Impact combiné estimé:</span> Réduction du risque de{" "}
          {actions.reduce((sum, a) => sum + a.estimatedRiskReduction, 0)}% si toutes les actions sont suivies.
        </p>
      </div>
    </div>
  )
}

