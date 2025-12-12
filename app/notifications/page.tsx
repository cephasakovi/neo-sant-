import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Bell, AlertTriangle, Info, CheckCircle2, Clock } from "lucide-react"
import Link from "next/link"

const notifications = [
  {
    id: 1,
    type: "alert",
    title: "Alerte: Pression artérielle élevée",
    message: "Mesure de 152/95 mmHg détectée. Révision du traitement recommandée.",
    time: "Il y a 2 heures",
    read: false,
    priority: "high",
  },
  {
    id: 2,
    type: "info",
    title: "Rappel: Consultation de suivi",
    message: "Rendez-vous cardiologique programmé le 20 décembre 2024 à 14h30.",
    time: "Il y a 5 heures",
    read: false,
    priority: "medium",
  },
  {
    id: 3,
    type: "success",
    title: "Objectif atteint: Activité physique",
    message: "7 jours consécutifs avec 30+ minutes d'exercice. Excellent travail!",
    time: "Hier",
    read: true,
    priority: "low",
  },
  {
    id: 4,
    type: "warning",
    title: "Rappel: Prise de médication",
    message: "N'oubliez pas votre statine ce soir à 20h00.",
    time: "Hier",
    read: true,
    priority: "medium",
  },
  {
    id: 5,
    type: "info",
    title: "Nouvelle analyse disponible",
    message: "Les résultats de votre échocardiographie sont maintenant disponibles.",
    time: "Il y a 2 jours",
    read: true,
    priority: "medium",
  },
]

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Bell className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Notifications</h1>
                <p className="text-xs text-muted-foreground">Centre de messages</p>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Tout marquer comme lu
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6 max-w-4xl">
        <div className="space-y-3">
          {notifications.map((notif) => (
            <Card
              key={notif.id}
              className={`p-4 border-border bg-card/50 backdrop-blur-sm transition-all hover:bg-card/80 cursor-pointer ${
                !notif.read ? "border-l-4 border-l-primary" : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    notif.type === "alert"
                      ? "bg-destructive/20"
                      : notif.type === "warning"
                        ? "bg-warning/20"
                        : notif.type === "success"
                          ? "bg-success/20"
                          : "bg-primary/20"
                  }`}
                >
                  {notif.type === "alert" && <AlertTriangle className="w-5 h-5 text-destructive" />}
                  {notif.type === "warning" && <Clock className="w-5 h-5 text-warning" />}
                  {notif.type === "success" && <CheckCircle2 className="w-5 h-5 text-success" />}
                  {notif.type === "info" && <Info className="w-5 h-5 text-primary" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-semibold ${!notif.read ? "text-foreground" : "text-muted-foreground"}`}>
                      {notif.title}
                    </h3>
                    {!notif.read && <div className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{notif.message}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{notif.time}</span>
                    {notif.priority === "high" && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-destructive/10 border-destructive text-destructive"
                      >
                        Urgent
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
