"use client"

import dynamic from "next/dynamic"
import { Card } from "@/components/ui/card"
import { Heart3DVisualization } from "@/components/heart-3d-visualization"

// Charger le composant 3D uniquement côté client pour éviter les erreurs d'hydratation
const RealisticHeartModel = dynamic(() => import("@/components/realistic-heart-model-simple").then((mod) => ({ default: mod.RealisticHeartModel })), {
  ssr: false,
  loading: () => (
    <div className="relative aspect-square overflow-hidden rounded-lg bg-[linear-gradient(180deg,#f8fdff,#e2f3f7)] flex items-center justify-center">
      <div className="text-muted-foreground">Chargement du modèle 3D...</div>
    </div>
  ),
})
import { RiskTrajectoryChart } from "@/components/risk-trajectory-chart"
import { RiskFactorsWidget } from "@/components/risk-factors-widget"
import { RecommendationsPanel } from "@/components/recommendations-panel"
import { HealthScoreWidget } from "@/components/health-score-widget"
import { ActivityFeed } from "@/components/activity-feed"
import { XAIContributionWidget } from "@/components/xai-contribution-widget"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, Bell, Settings, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CardiovascularDashboard() {
  return (
    <div className="min-h-screen bg-background grid-pattern">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">NEO-SANTÉ</h1>
                <p className="text-xs text-muted-foreground">Jumeau Cardiovasculaire</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="overview" className="hidden md:block" suppressHydrationWarning>
            <TabsList>
              <Link href="/">
                <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
              </Link>
              <Link href="/history">
                <TabsTrigger value="history">Historique</TabsTrigger>
              </Link>
              <Link href="/predictions">
                <TabsTrigger value="predictions">Prédictions</TabsTrigger>
              </Link>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-2">
            <Link href="/notifications">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/settings">
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Patient Info Bar */}
      <div className="border-b border-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-muted-foreground">Patient:</span>{" "}
              <span className="text-foreground font-medium">Jean Dupont</span>
            </div>
            <div>
              <span className="text-muted-foreground">ID:</span>{" "}
              <span className="text-foreground font-mono">NS-2024-7856</span>
            </div>
            <div>
              <span className="text-muted-foreground">Âge:</span> <span className="text-foreground">54 ans</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-muted-foreground">Données synchronisées</span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Panel - Risk Analytics */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-4 bg-primary rounded-full" />
                Analyse Prédictive
              </h2>
              <RiskTrajectoryChart />
            </Card>

            <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-4 bg-primary rounded-full" />
                Facteurs de Risque
              </h2>
              <RiskFactorsWidget />
            </Card>
          </div>

          {/* Center Panel - 3D Heart Visualization */}
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <div className="w-1 h-4 bg-primary rounded-full" />
                  Jumeau Numérique Cardiovasculaire
                </h2>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Temps réel
                </div>
              </div>
              <RealisticHeartModel
                heartRate={72}
                bloodPressure={{ systolic: 128, diastolic: 82 }}
                riskZones={[
                  { name: "Valve aortique", position: [-0.3, 1.0, -0.1], riskLevel: 75, color: "#fbbf24" },
                  { name: "Pression élevée", position: [0.6, 0.2, 0.8], riskLevel: 60, color: "#f97316" },
                ]}
                // modelPath="/models/heart.glb" // Décommentez si vous avez un modèle GLTF/GLB
              />
            </Card>

            <XAIContributionWidget />
          </div>

          {/* Right Panel - Recommendations & Actions */}
          <div className="col-span-12 lg:col-span-3 space-y-6">
            <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-4 bg-primary rounded-full" />
                Score de Santé
              </h2>
              <HealthScoreWidget />
            </Card>

            <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-4 bg-primary rounded-full" />
                Recommandations
              </h2>
              <RecommendationsPanel />
            </Card>

            <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-4 bg-primary rounded-full" />
                Activité Récente
              </h2>
              <ActivityFeed />
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
