"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, AlertCircle, Activity, Pill, Target, TrendingDown } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export function RecommendationsPanel() {
  const criticalActions = [
    {
      id: 1,
      priority: "critical",
      icon: Pill,
      title: "Ajuster Statines",
      description: "Augmenter atorvastatine à 40mg",
      impact: "Réduction risque: -12%",
      target: "LDL < 70 mg/dL",
      action: "Prescrire",
    },
    {
      id: 2,
      priority: "high",
      icon: Activity,
      title: "Programme Exercice",
      description: "150 min activité modérée/semaine",
      impact: "Réduction risque: -8%",
      target: "VO2max > 35 mL/kg/min",
      action: "Coach Virtuel",
    },
    {
      id: 3,
      priority: "medium",
      icon: Target,
      title: "Régime Méditerranéen",
      description: "Plan nutritionnel personnalisé",
      impact: "Réduction risque: -6%",
      target: "Poids cible: 78 kg",
      action: "Programme",
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return { badge: "destructive", bg: "bg-destructive/20", text: "text-destructive", border: "border-destructive" }
      case "high":
        return { badge: "warning", bg: "bg-warning/20", text: "text-warning", border: "border-warning" }
      default:
        return { badge: "default", bg: "bg-primary/20", text: "text-primary", border: "border-primary" }
    }
  }

  const totalImpact = criticalActions.reduce((acc, action) => {
    const impactValue = Number.parseInt(action.impact.match(/-(\d+)%/)?.[1] || "0")
    return acc + impactValue
  }, 0)

  return (
    <div className="space-y-4">
      {/* Impact Summary */}
      <div className="p-4 bg-gradient-to-r from-success/20 to-primary/20 border border-success/30 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <TrendingDown className="w-5 h-5 text-success" />
          <span className="text-sm font-semibold text-foreground">Réduction Potentielle</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-success">-{totalImpact}%</span>
          <span className="text-xs text-muted-foreground">du risque cardiovasculaire</span>
        </div>
        <Progress value={totalImpact} className="mt-2 h-2" />
      </div>

      {/* Critical Actions */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Actions Thérapeutiques Prioritaires
        </h3>

        {criticalActions.map((rec) => {
          const Icon = rec.icon
          const colors = getPriorityColor(rec.priority)

          return (
            <div
              key={rec.id}
              className={`p-4 rounded-lg border ${colors.border} ${colors.bg} hover:scale-[1.02] transition-all group`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${colors.bg}`}>
                  <Icon className={`w-4 h-4 ${colors.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-foreground">{rec.title}</h3>
                    <Badge variant="outline" className={`text-xs ${colors.border} ${colors.text}`}>
                      {rec.priority === "critical" ? "URGENT" : rec.priority === "high" ? "Prioritaire" : "Conseillé"}
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground mb-2">{rec.description}</p>

                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex items-center gap-1">
                      <TrendingDown className="w-3 h-3 text-success" />
                      <span className="text-xs font-medium text-success">{rec.impact}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="w-3 h-3 text-primary" />
                      <span className="text-xs text-muted-foreground">{rec.target}</span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className={`h-7 text-xs ${colors.text} ${colors.border} group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary`}
                  >
                    {rec.action}
                    <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Monitoring Schedule */}
      <div className="p-3 bg-secondary/50 border border-border rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-4 h-4 text-warning" />
          <span className="text-xs font-semibold text-foreground">Suivi Recommandé</span>
        </div>
        <ul className="space-y-1 text-xs text-muted-foreground">
          <li>• Contrôle lipidique: 6 semaines</li>
          <li>• Surveillance PA: Hebdomadaire</li>
          <li>• Réévaluation complète: 3 mois</li>
        </ul>
      </div>

      <Button variant="outline" className="w-full bg-transparent" size="sm">
        Générer Plan Thérapeutique Complet
        <ChevronRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  )
}
