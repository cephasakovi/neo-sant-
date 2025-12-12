"use client"

import { Badge } from "@/components/ui/badge"
import { Activity, Droplet, Heart, Zap } from "lucide-react"

export function ActivityFeed() {
  const activities = [
    {
      id: 1,
      icon: Heart,
      type: "iot",
      title: "Données ECG",
      description: "Holter 24h synchronisé",
      time: "Il y a 12 min",
      color: "primary",
    },
    {
      id: 2,
      icon: Droplet,
      type: "lab",
      title: "Résultats Labo",
      description: "Cholestérol: 220 mg/dL",
      time: "Il y a 2h",
      color: "warning",
    },
    {
      id: 3,
      icon: Activity,
      type: "iot",
      title: "Tension Artérielle",
      description: "PA: 138/85 mmHg",
      time: "Il y a 5h",
      color: "destructive",
    },
    {
      id: 4,
      icon: Zap,
      type: "system",
      title: "Prédiction Mise à Jour",
      description: "Modèle recalculé",
      time: "Il y a 1j",
      color: "success",
    },
  ]

  return (
    <div className="space-y-3">
      {activities.map((activity) => {
        const Icon = activity.icon

        return (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className={`p-2 rounded-lg bg-${activity.color}/20 shrink-0`}>
              <Icon className={`w-4 h-4 text-${activity.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-sm font-medium text-foreground">{activity.title}</h4>
                <Badge variant="outline" className="text-xs">
                  {activity.type === "iot" ? "IoT" : activity.type === "lab" ? "Labo" : "Système"}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-1">{activity.description}</p>
              <p className="text-xs text-muted-foreground/60">{activity.time}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
