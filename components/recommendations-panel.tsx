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
      <div className="rounded-lg border border-success/30 bg-gradient-to-r from-success/20 to-primary/20 p-4">
        <div className="mb-3 flex items-center justify-center gap-2 text-center">
          <TrendingDown className="h-5 w-5 shrink-0 text-success" />
          <span className="text-sm font-semibold leading-tight text-foreground">Réduction Potentielle</span>
        </div>
        <div className="mx-auto grid max-w-[13rem] grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
          <span className="text-3xl font-bold leading-none text-success">-{totalImpact}%</span>
          <span className="text-xs leading-snug text-muted-foreground">du risque cardiovasculaire</span>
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
              className={`rounded-lg border ${colors.border} ${colors.bg} p-4 transition-all hover:scale-[1.02] group`}
            >
              <div className="space-y-3">
                <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors.bg}`}>
                  <Icon className={`h-5 w-5 ${colors.text}`} />
                  </div>
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="min-w-0 text-sm font-semibold leading-snug text-foreground">{rec.title}</h3>
                      <Badge variant="outline" className={`min-h-7 px-3 text-xs ${colors.border} ${colors.text}`}>
                        {rec.priority === "critical" ? "URGENT" : rec.priority === "high" ? "Prioritaire" : "Conseillé"}
                      </Badge>
                    </div>

                    <p className="text-xs leading-snug text-muted-foreground">{rec.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="flex min-w-0 items-center justify-center gap-1.5 rounded-md bg-background/45 px-2 py-2 text-center">
                    <TrendingDown className="h-3 w-3 shrink-0 text-success" />
                    <span className="text-xs font-medium leading-snug text-success">{rec.impact}</span>
                  </div>
                  <div className="flex min-w-0 items-center justify-center gap-1.5 rounded-md bg-background/45 px-2 py-2 text-center">
                    <Target className="h-3 w-3 shrink-0 text-primary" />
                    <span className="text-xs leading-snug text-muted-foreground">{rec.target}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className={`h-10 w-full justify-center text-xs ${colors.text} ${colors.border} group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary`}
                >
                  {rec.action}
                  <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Monitoring Schedule */}
      <div className="rounded-lg border border-border bg-secondary/50 p-3">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-4 h-4 text-warning" />
          <span className="text-xs font-semibold text-foreground">Suivi Recommandé</span>
        </div>
        <ul className="space-y-1 text-xs leading-snug text-muted-foreground">
          <li className="pl-3 -indent-3">• Contrôle lipidique: 6 semaines</li>
          <li className="pl-3 -indent-3">• Surveillance PA: Hebdomadaire</li>
          <li className="pl-3 -indent-3">• Réévaluation complète: 3 mois</li>
        </ul>
      </div>

      <Button variant="outline" className="h-auto min-h-10 w-full whitespace-normal bg-transparent px-3 py-2 text-center leading-snug" size="sm">
        <span>Générer Plan Thérapeutique Complet</span>
        <ChevronRight className="ml-2 h-4 w-4 shrink-0" />
      </Button>
    </div>
  )
}
