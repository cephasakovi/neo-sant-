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
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 rounded-lg bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
          >
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-${activity.color}/20`}>
              <Icon className={`h-4 w-4 text-${activity.color}`} />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h4 className="min-w-0 text-sm font-medium leading-snug text-foreground">{activity.title}</h4>
                <Badge variant="outline" className="min-h-6 px-2 text-xs">
                  {activity.type === "iot" ? "IoT" : activity.type === "lab" ? "Labo" : "Système"}
                </Badge>
              </div>
              <p className="text-xs leading-snug text-muted-foreground">{activity.description}</p>
              <p className="text-xs leading-snug text-muted-foreground/60">{activity.time}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
