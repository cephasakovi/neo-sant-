"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, TrendingDown } from "lucide-react"
import Link from "next/link"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const historicalData = [
  { date: "Jan 2024", risk: 42, heartRate: 68, bp: 125, cholesterol: 195 },
  { date: "Fév 2024", risk: 44, heartRate: 70, bp: 128, cholesterol: 198 },
  { date: "Mar 2024", risk: 46, heartRate: 71, bp: 130, cholesterol: 202 },
  { date: "Avr 2024", risk: 48, heartRate: 72, bp: 132, cholesterol: 205 },
  { date: "Mai 2024", risk: 51, heartRate: 73, bp: 135, cholesterol: 208 },
  { date: "Juin 2024", risk: 53, heartRate: 74, bp: 138, cholesterol: 212 },
  { date: "Juil 2024", risk: 56, heartRate: 72, bp: 128, cholesterol: 198 },
  { date: "Août 2024", risk: 54, heartRate: 71, bp: 126, cholesterol: 195 },
  { date: "Sep 2024", risk: 52, heartRate: 70, bp: 124, cholesterol: 190 },
  { date: "Oct 2024", risk: 49, heartRate: 69, bp: 122, cholesterol: 185 },
  { date: "Nov 2024", risk: 46, heartRate: 68, bp: 120, cholesterol: 180 },
  { date: "Déc 2024", risk: 43, heartRate: 67, bp: 118, cholesterol: 175 },
]

const events = [
  {
    date: "15 Nov 2024",
    type: "Consultation",
    title: "Suivi cardiologique trimestriel",
    status: "completed",
    notes: "Amélioration notable des paramètres. Continuer le traitement actuel.",
  },
  {
    date: "03 Oct 2024",
    type: "Examen",
    title: "Échocardiographie de contrôle",
    status: "completed",
    notes: "Fraction d'éjection stable à 58%. Aucune anomalie détectée.",
  },
  {
    date: "22 Sep 2024",
    type: "Traitement",
    title: "Ajustement médication",
    status: "completed",
    notes: "Réduction dosage statines suite à amélioration profil lipidique.",
  },
  {
    date: "10 Août 2024",
    type: "Laboratoire",
    title: "Bilan lipidique complet",
    status: "completed",
    notes: "LDL: 95 mg/dL, HDL: 58 mg/dL, Triglycérides: 120 mg/dL",
  },
  {
    date: "28 Juil 2024",
    type: "Consultation",
    title: "Révision plan thérapeutique",
    status: "completed",
    notes: "Introduction programme exercice supervisé.",
  },
]

export default function HistoryPage() {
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
                <Calendar className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Historique Patient</h1>
                <p className="text-xs text-muted-foreground">Jean Dupont - NS-2024-7856</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6 space-y-6">
        {/* Evolution du Risque */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <div className="w-1 h-5 bg-primary rounded-full" />
                Évolution du Risque Cardiovasculaire
              </h2>
              <p className="text-sm text-muted-foreground mt-1">Tendance sur 12 mois</p>
            </div>
            <Badge variant="outline" className="bg-success/20 border-success text-success">
              <TrendingDown className="w-3 h-3 mr-1" />
              -13% depuis Jan 2024
            </Badge>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={historicalData}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="risk"
                stroke="hsl(var(--destructive))"
                fillOpacity={1}
                fill="url(#riskGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Paramètres Vitaux */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full" />
              Paramètres Vitaux
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Suivi multi-paramétrique</p>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="heartRate"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                name="Fréquence Cardiaque"
              />
              <Line
                type="monotone"
                dataKey="bp"
                stroke="hsl(var(--destructive))"
                strokeWidth={2}
                name="Pression Artérielle"
              />
              <Line
                type="monotone"
                dataKey="cholesterol"
                stroke="hsl(var(--warning))"
                strokeWidth={2}
                name="Cholestérol"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Timeline des Événements */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full" />
              Timeline Médicale
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Événements et interventions récents</p>
          </div>

          <div className="space-y-4">
            {events.map((event, index) => (
              <div key={index} className="flex gap-4 pb-4 border-b border-border last:border-0">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  {index < events.length - 1 && <div className="w-0.5 flex-1 bg-border mt-2" />}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">
                      {event.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{event.date}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">{event.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
