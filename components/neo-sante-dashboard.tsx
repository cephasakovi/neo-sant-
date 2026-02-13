"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, Bell, Settings, User, Menu, X } from "lucide-react"
import Link from "next/link"
import { RiskTrajectoryChartEnhanced } from "@/components/risk-trajectory-chart-enhanced"
import { XAIContributionWidgetEnhanced } from "@/components/xai-contribution-widget-enhanced"
import { HealthScoreGauge } from "@/components/health-score-gauge"
import { CriticalActionsWidget } from "@/components/critical-actions-widget"
import { WhatIfSimulationPanel } from "@/components/what-if-simulation-panel"

// Charger le composant 3D uniquement côté client
const RealisticHeartModel = dynamic(
  () => import("@/components/realistic-heart-model-simple").then((mod) => ({ default: mod.RealisticHeartModel })),
  {
    ssr: false,
    loading: () => (
      <div className="relative aspect-square bg-black rounded-lg overflow-hidden flex items-center justify-center">
        <div className="text-muted-foreground">Chargement du modèle 3D...</div>
      </div>
    ),
  }
)

type TimeFilter = "realtime" | "3months" | "1year" | "5years"

export function NeoSanteDashboard() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("5years")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white flex">
      {/* Sidebar Gauche - Navigation */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } transition-all duration-300 bg-[#0f1624] border-r border-[#1a2332] overflow-hidden flex-shrink-0`}
      >
        <div className="h-full flex flex-col p-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">NEO-SANTÉ</h1>
              <p className="text-xs text-cyan-400/70">Jumeau Numérique</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            <Link href="/">
              <Button
                variant="ghost"
                className="w-full justify-start text-cyan-100 hover:text-white hover:bg-cyan-500/10 border-l-2 border-cyan-500"
              >
                <Activity className="w-4 h-4 mr-3" />
                Vue d'ensemble
              </Button>
            </Link>
            <Link href="/nephrology">
              <Button variant="ghost" className="w-full justify-start text-cyan-100/70 hover:text-white hover:bg-cyan-500/10">
                <Activity className="w-4 h-4 mr-3" />
                Néphrologie
              </Button>
            </Link>
            <Link href="/history">
              <Button variant="ghost" className="w-full justify-start text-cyan-100/70 hover:text-white hover:bg-cyan-500/10">
                Historique
              </Button>
            </Link>
            <Link href="/predictions">
              <Button variant="ghost" className="w-full justify-start text-cyan-100/70 hover:text-white hover:bg-cyan-500/10">
                Prédictions
              </Button>
            </Link>
          </nav>

          {/* Patient Info */}
          <div className="mt-auto pt-6 border-t border-[#1a2332]">
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-cyan-400/70">Patient:</span>
                <p className="text-white font-medium">Jean Dupont</p>
              </div>
              <div>
                <span className="text-cyan-400/70">ID:</span>
                <p className="text-white font-mono text-xs">NS-2024-7856</p>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-cyan-400/70">Synchronisé</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Contenu Principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[#0f1624] border-b border-[#1a2332] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-cyan-100 hover:text-white hover:bg-cyan-500/10"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <div>
              <h2 className="text-lg font-semibold text-white">Tableau de Bord Prédictif</h2>
              <p className="text-xs text-cyan-400/70">Analyse de risque cardiovasculaire à 5 ans</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Filtrage Temporel */}
            <Tabs value={timeFilter} onValueChange={(v) => setTimeFilter(v as TimeFilter)}>
              <TabsList className="bg-[#1a2332] border border-[#1a2332]">
                <TabsTrigger value="realtime" className="text-xs">Temps Réel</TabsTrigger>
                <TabsTrigger value="3months" className="text-xs">3 Mois</TabsTrigger>
                <TabsTrigger value="1year" className="text-xs">1 An</TabsTrigger>
                <TabsTrigger value="5years" className="text-xs">5 Ans</TabsTrigger>
              </TabsList>
            </Tabs>

            <Button variant="ghost" size="icon" className="text-cyan-100 hover:text-white hover:bg-cyan-500/10">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-cyan-100 hover:text-white hover:bg-cyan-500/10">
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-cyan-100 hover:text-white hover:bg-cyan-500/10">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </header>

        {/* Main Content - Triple Colonne */}
        <div className="flex-1 overflow-y-auto bg-[#0a0e1a] p-6">
          <div className="grid grid-cols-12 gap-6 h-full">
            {/* Colonne Gauche - Analyse Prédictive */}
            <div className="col-span-12 lg:col-span-3 space-y-6">
              <Card className="bg-[#0f1624] border-[#1a2332] p-6">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-cyan-500 rounded-full" />
                  Trajectoire du Risque
                </h3>
                <RiskTrajectoryChartEnhanced timeFilter={timeFilter} />
              </Card>

              <Card className="bg-[#0f1624] border-[#1a2332] p-6">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-cyan-500 rounded-full" />
                  Simulation "What-If"
                </h3>
                <WhatIfSimulationPanel />
              </Card>
            </div>

            {/* Colonne Centrale - Visualisations Principales */}
            <div className="col-span-12 lg:col-span-6 space-y-6">
              {/* Modèle 3D du Cœur - Pleine taille */}
              <Card className="bg-[#0f1624] border-[#1a2332] p-4 flex flex-col h-full">
                <div className="flex items-center justify-between mb-3 flex-shrink-0">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <div className="w-1 h-4 bg-cyan-500 rounded-full" />
                    Jumeau Numérique Cardiovasculaire
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-cyan-400/70">
                    <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                    Temps réel
                  </div>
                </div>
                <div className="relative w-full flex-1 min-h-[400px]">
                  <RealisticHeartModel
                    heartRate={72}
                    bloodPressure={{ systolic: 128, diastolic: 82 }}
                    riskZones={[
                      { name: "Valve aortique", position: [-0.3, 1.0, -0.1], riskLevel: 75, color: "#fbbf24" },
                      { name: "Pression élevée", position: [0.6, 0.2, 0.8], riskLevel: 60, color: "#f97316" },
                    ]}
                  />
                </div>
              </Card>

              {/* Graphique XAI Sunburst */}
              <Card className="bg-[#0f1624] border-[#1a2332] p-6">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-cyan-500 rounded-full" />
                  Explicabilité IA (XAI) - Facteurs d'Influence
                </h3>
                <XAIContributionWidgetEnhanced />
              </Card>
            </div>

            {/* Colonne Droite - Détails et Actions */}
            <div className="col-span-12 lg:col-span-3 space-y-6">
              {/* Score de Santé Global */}
              <Card className="bg-[#0f1624] border-[#1a2332] p-6">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-cyan-500 rounded-full" />
                  Score de Santé Global
                </h3>
                <HealthScoreGauge />
              </Card>

              {/* Les 3 Actions Cruciales */}
              <Card className="bg-[#0f1624] border-[#1a2332] p-6">
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-1 h-4 bg-cyan-500 rounded-full" />
                  Actions Cruciales
                </h3>
                <CriticalActionsWidget />
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

