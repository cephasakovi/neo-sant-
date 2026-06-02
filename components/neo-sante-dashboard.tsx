"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, Bell, HeartPulse, History, Settings, TrendingUp, User, X } from "lucide-react"
import Link from "next/link"
import { RiskTrajectoryChartEnhanced } from "@/components/risk-trajectory-chart-enhanced"
import { HealthScoreGauge } from "@/components/health-score-gauge"
import { WhatIfSimulationPanel } from "@/components/what-if-simulation-panel"

// Charger le composant 3D uniquement côté client
const RealisticHeartModel = dynamic(
  () => import("@/components/realistic-heart-model-simple").then((mod) => ({ default: mod.RealisticHeartModel })),
  {
    ssr: false,
    loading: () => (
      <div className="relative aspect-square bg-black rounded-lg overflow-hidden flex items-center justify-center">
        <div className="text-sm text-cyan-200/60">Chargement du modèle 3D...</div>
      </div>
    ),
  }
)

type TimeFilter = "realtime" | "3months" | "1year" | "5years"

export function NeoSanteDashboard() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("5years")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Vue d'ensemble", icon: HeartPulse, active: true },
    { href: "/nephrology", label: "Néphrologie", icon: Activity },
    { href: "/history", label: "Historique", icon: History },
    { href: "/predictions", label: "Prédictions", icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen overflow-hidden bg-[#070c14] text-white lg:flex">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_47%_18%,rgba(44,224,210,0.08),transparent_34%),radial-gradient(circle_at_72%_86%,rgba(31,111,155,0.1),transparent_42%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:38px_38px] opacity-40" />

      <aside
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } fixed inset-y-0 left-0 z-40 w-[300px] border-r border-cyan-200/10 bg-[#08101b]/95 shadow-2xl shadow-black/40 backdrop-blur-xl transition-transform duration-300 lg:relative lg:flex-shrink-0`}
      >
        <div className="flex h-full flex-col px-6 py-7">
          <div className="mb-12 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14">
                <div className="absolute left-1 top-1 h-8 w-8 rounded-full border-[5px] border-[#35d6ca]" />
                <div className="absolute bottom-1 right-1 h-8 w-8 rounded-full border-[5px] border-[#1687bd]" />
                <div className="absolute left-0 top-9 h-2 w-10 -rotate-45 rounded-full bg-[#35d6ca]" />
              </div>
              <div>
                <h1 className="text-xl font-semibold tracking-wide text-white">NEO-SANTÉ</h1>
                <p className="mt-1 text-sm font-medium text-[#33c5bf]/80">Jumeau Numérique</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(false)}
              className="text-white/70 hover:bg-cyan-300/10 hover:text-white lg:hidden"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex-1 space-y-4">
            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className={`h-12 w-full justify-start gap-4 rounded-md px-5 text-base font-medium ${
                      item.active
                        ? "border-l-2 border-[#35d6ca] bg-cyan-300/[0.08] text-white shadow-[inset_0_0_24px_rgba(53,214,202,0.08)]"
                        : "text-white/[0.62] hover:bg-cyan-300/[0.08] hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </nav>

          <div className="mt-auto flex h-14 w-14 items-center justify-center rounded-full border border-cyan-200/15 bg-black/30 text-2xl font-medium text-white">
            N
          </div>
        </div>
      </aside>

      {sidebarOpen && <button aria-label="Fermer la navigation" className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="relative z-10 flex min-h-screen flex-1 flex-col">
        <header className="flex h-[92px] items-center justify-between border-b border-cyan-200/10 bg-[#07101b]/75 px-5 backdrop-blur-xl md:px-8">
          <div className="flex min-w-0 items-center gap-5">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
              className="text-white/75 hover:bg-cyan-300/10 hover:text-white lg:hidden"
            >
              <Activity className="h-5 w-5" />
            </Button>
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-semibold tracking-[-0.01em] text-white">Tableau de Bord Prédictif</h2>
              <p className="mt-2 text-sm font-medium text-[#35d6ca]/75">Analyse de risque cardiovasculaire à 5 ans</p>
            </div>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <Tabs value={timeFilter} onValueChange={(v) => setTimeFilter(v as TimeFilter)}>
              <TabsList className="h-[52px] rounded-lg border border-cyan-200/10 bg-white/[0.035] p-1 shadow-[0_8px_30px_rgba(0,0,0,0.22)]">
                <TabsTrigger value="realtime" className="h-10 rounded-md px-4 text-sm text-white/75 data-[state=active]:border data-[state=active]:border-[#35d6ca]/50 data-[state=active]:bg-[#0b1b27] data-[state=active]:text-[#bffaf5] data-[state=active]:shadow-[0_0_18px_rgba(53,214,202,0.18)]">
                  Temps Réel
                </TabsTrigger>
                <TabsTrigger value="3months" className="h-10 rounded-md px-4 text-sm text-white/75 data-[state=active]:border data-[state=active]:border-[#35d6ca]/50 data-[state=active]:bg-[#0b1b27] data-[state=active]:text-[#bffaf5] data-[state=active]:shadow-[0_0_18px_rgba(53,214,202,0.18)]">
                  3 Mois
                </TabsTrigger>
                <TabsTrigger value="1year" className="h-10 rounded-md px-4 text-sm text-white/75 data-[state=active]:border data-[state=active]:border-[#35d6ca]/50 data-[state=active]:bg-[#0b1b27] data-[state=active]:text-[#bffaf5] data-[state=active]:shadow-[0_0_18px_rgba(53,214,202,0.18)]">
                  1 An
                </TabsTrigger>
                <TabsTrigger value="5years" className="h-10 rounded-md px-4 text-sm text-white/75 data-[state=active]:border data-[state=active]:border-[#35d6ca]/50 data-[state=active]:bg-[#0b1b27] data-[state=active]:text-[#bffaf5] data-[state=active]:shadow-[0_0_18px_rgba(53,214,202,0.18)]">
                  5 Ans
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <Button variant="ghost" size="icon" className="text-white/75 hover:bg-cyan-300/10 hover:text-white">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/75 hover:bg-cyan-300/10 hover:text-white">
              <Settings className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white/75 hover:bg-cyan-300/10 hover:text-white">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-5 py-5 md:px-8 md:py-6">
          <div className="grid min-h-[calc(100vh-140px)] grid-cols-12 gap-5">
            <div className="col-span-12 space-y-5 xl:col-span-3">
              <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl">
                <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold text-white">
                  <span className="h-6 w-1 rounded-full bg-[#35d6ca] shadow-[0_0_14px_rgba(53,214,202,0.55)]" />
                  Trajectoire du Risque
                </h3>
                <RiskTrajectoryChartEnhanced timeFilter={timeFilter} />
              </Card>

              <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl">
                <h3 className="mb-6 flex items-center gap-3 text-lg font-semibold text-white">
                  <span className="h-6 w-1 rounded-full bg-[#35d6ca] shadow-[0_0_14px_rgba(53,214,202,0.55)]" />
                  Simulation "What-If"
                </h3>
                <WhatIfSimulationPanel />
              </Card>
            </div>

            <div className="col-span-12 xl:col-span-6">
              <Card className="flex h-full min-h-[620px] flex-col overflow-hidden rounded-lg border border-cyan-200/10 bg-[#07111d]/86 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-xl">
                <div className="mb-4 flex flex-col gap-4 border-b border-cyan-200/[0.07] pb-4 md:flex-row md:items-center md:justify-between">
                  <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                    <span className="h-6 w-1 rounded-full bg-[#35d6ca] shadow-[0_0_14px_rgba(53,214,202,0.55)]" />
                    Jumeau Numérique Cardiovasculaire
                  </h3>
                  <div className="flex items-center gap-3 text-sm font-medium text-[#9dece7]">
                    <span className="h-3 w-3 rounded-full bg-[#35d6ca] shadow-[0_0_16px_rgba(53,214,202,0.7)]" />
                    Temps réel
                  </div>
                </div>
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-md border border-[#35d6ca]/35 bg-[#35d6ca]/[0.07] px-3 py-1 text-xs font-medium text-[#80eee7]">FC: 72 BPM</span>
                  <span className="rounded-md border border-amber-300/35 bg-amber-300/[0.07] px-3 py-1 text-xs font-medium text-amber-200">PA: 140/90 mmHg</span>
                  <span className="rounded-md border border-rose-400/45 bg-rose-500/[0.08] px-3 py-1 text-xs font-medium text-rose-300">Valve aortique: 75%</span>
                  <span className="rounded-md border border-rose-400/45 bg-rose-500/[0.08] px-3 py-1 text-xs font-medium text-rose-300">Pression élevée: 60%</span>
                </div>
                <div className="relative min-h-[520px] flex-1 overflow-hidden rounded-md bg-[radial-gradient(circle_at_50%_62%,rgba(43,218,210,0.12),transparent_35%),linear-gradient(180deg,rgba(4,12,21,0.4),rgba(3,9,16,0.96))]">
                  <div className="pointer-events-none absolute inset-x-[8%] bottom-[15%] h-24 rounded-[50%] border border-[#35d6ca]/55 shadow-[0_0_30px_rgba(53,214,202,0.2)]" />
                  <RealisticHeartModel
                    heartRate={72}
                    bloodPressure={{ systolic: 140, diastolic: 90 }}
                    riskZones={[
                      { name: "Valve aortique", position: [-0.3, 1.0, -0.1], riskLevel: 75, color: "#fbbf24" },
                      { name: "Pression élevée", position: [0.6, 0.2, 0.8], riskLevel: 60, color: "#f97316" },
                    ]}
                  />
                </div>
              </Card>
            </div>

            <div className="col-span-12 xl:col-span-3">
              <Card className="h-full min-h-[620px] rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl">
                <h3 className="mb-6 flex items-center gap-3 text-lg font-semibold text-white">
                  <span className="h-6 w-1 rounded-full bg-[#35d6ca] shadow-[0_0_14px_rgba(53,214,202,0.55)]" />
                  Score de Santé Global
                </h3>
                <HealthScoreGauge />
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
