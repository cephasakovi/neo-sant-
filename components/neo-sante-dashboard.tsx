"use client"

import type { FormEvent } from "react"
import { useState } from "react"
import dynamic from "next/dynamic"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Activity,
  Bell,
  Building2,
  CheckCircle2,
  ClipboardPlus,
  FlaskConical,
  HeartPulse,
  History,
  Save,
  Scale,
  Settings,
  Stethoscope,
  TrendingUp,
  User,
  WifiOff,
  X,
} from "lucide-react"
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
      <div className="relative aspect-square overflow-hidden rounded-lg bg-[linear-gradient(180deg,#f8fdff,#e2f3f7)] flex items-center justify-center">
        <div className="text-sm text-cyan-700/70">Chargement du modèle 3D...</div>
      </div>
    ),
  }
)

type TimeFilter = "realtime" | "3months" | "1year" | "5years"

export function NeoSanteDashboard() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("5years")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [clinicalEntry, setClinicalEntry] = useState({
    systolic: "140",
    diastolic: "90",
    creatinine: "1,6",
    weight: "82",
    symptoms: "Essoufflement intermittent, oedemes discrets en fin de journee.",
  })
  const [lastSavedEntry, setLastSavedEntry] = useState(clinicalEntry)
  const [entrySaved, setEntrySaved] = useState(false)

  const navItems = [
    { href: "/", label: "Vue d'ensemble", icon: HeartPulse, active: true },
    { href: "/medical-entry", label: "Saisie médecin", icon: ClipboardPlus },
    { href: "/nephrology", label: "Néphrologie", icon: Activity },
    { href: "/history", label: "Historique", icon: History },
    { href: "/predictions", label: "Prédictions", icon: TrendingUp },
  ]

  const fieldReadiness = [
    {
      icon: Activity,
      label: "Tension artérielle",
      value: `${lastSavedEntry.systolic}/${lastSavedEntry.diastolic}`,
      detail: "Brassard manuel ou automatique",
      status: "Critique",
    },
    {
      icon: FlaskConical,
      label: "Créatininémie",
      value: `${lastSavedEntry.creatinine} mg/dL`,
      detail: "Laboratoire partenaire régional",
      status: "À surveiller",
    },
    {
      icon: Scale,
      label: "Poids",
      value: `${lastSavedEntry.weight} kg`,
      detail: "Mesure hebdomadaire au centre",
      status: "Stable",
    },
  ]

  const deploymentImprovements = [
    {
      icon: WifiOff,
      title: "Mode rural ultra-léger",
      description:
        "Saisie hors-ligne des constantes minimales, synchronisation différée et alertes compressées pour les zones à connexion instable.",
    },
    {
      icon: Stethoscope,
      title: "Relais communautaire",
      description:
        "Accès dédié aux infirmiers et agents de santé pour qualifier le risque, suivre les patients chroniques et escalader vers un spécialiste à distance.",
    },
    {
      icon: Building2,
      title: "Modèle B2B2C",
      description:
        "Licences portées par hôpitaux, assurances ou programmes publics afin de réduire les urgences coûteuses sans facturer directement les patients.",
    },
  ]

  const handleClinicalEntryChange = (field: keyof typeof clinicalEntry, value: string) => {
    setClinicalEntry((current) => ({ ...current, [field]: value }))
    setEntrySaved(false)
  }

  const handleClinicalEntrySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLastSavedEntry(clinicalEntry)
    setEntrySaved(true)
  }

  return (
    <div className="neo-light-theme min-h-screen overflow-hidden bg-[#070c14] text-white lg:flex">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_47%_18%,rgba(8,145,178,0.11),transparent_34%),radial-gradient(circle_at_72%_86%,rgba(14,165,233,0.1),transparent_42%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(8,145,178,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(8,145,178,0.055)_1px,transparent_1px)] bg-[size:38px_38px] opacity-50" />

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
            <div className="col-span-12">
              <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl">
                <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                      <span className="h-6 w-1 rounded-full bg-[#35d6ca] shadow-[0_0_14px_rgba(53,214,202,0.55)]" />
                      Adaptation terrain au Togo
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-white/62">
                      Le jumeau numérique reste exploitable avec peu de données continues : tension au brassard, créatininémie issue de laboratoires partenaires et poids. Les agents de santé peuvent suivre les patients, déclencher une télé-expertise et synchroniser les données dès que le réseau revient.
                    </p>
                  </div>
                  <div className="rounded-md border border-emerald-300/25 bg-emerald-300/[0.07] px-3 py-2 text-sm font-medium text-emerald-200">
                    Financement licences B2B2C
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  {fieldReadiness.map((item) => {
                    const Icon = item.icon

                    return (
                      <div key={item.label} className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#35d6ca]/25 bg-[#35d6ca]/10 text-[#86f4ed]">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white">{item.label}</p>
                              <p className="mt-1 text-xs text-white/50">{item.detail}</p>
                            </div>
                          </div>
                          <span className="rounded-md border border-cyan-200/10 bg-black/20 px-2 py-1 text-xs font-medium text-white/70">
                            {item.status}
                          </span>
                        </div>
                        <p className="text-2xl font-semibold text-[#bffaf5]">{item.value}</p>
                      </div>
                    )
                  })}
                </div>

                <form onSubmit={handleClinicalEntrySubmit} className="mt-4 rounded-lg border border-cyan-200/10 bg-[#06101b]/80 p-4">
                  <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#35d6ca]/25 bg-[#35d6ca]/10 text-[#86f4ed]">
                        <ClipboardPlus className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">Saisie clinique par le médecin</h4>
                        <p className="mt-1 text-xs text-white/50">
                          Le médecin peut compléter ou corriger les constantes pendant la consultation.
                        </p>
                      </div>
                    </div>
                    {entrySaved && (
                      <div className="flex items-center gap-2 rounded-md border border-emerald-300/25 bg-emerald-300/[0.07] px-3 py-2 text-xs font-medium text-emerald-200">
                        <CheckCircle2 className="h-4 w-4" />
                        Données mises à jour
                      </div>
                    )}
                  </div>

                  <div className="grid gap-3 md:grid-cols-4">
                    <label className="space-y-2 text-xs font-medium text-white/65">
                      Systolique
                      <input
                        value={clinicalEntry.systolic}
                        onChange={(event) => handleClinicalEntryChange("systolic", event.target.value)}
                        inputMode="numeric"
                        className="h-10 w-full rounded-md border border-white/10 bg-black/25 px-3 text-sm font-semibold text-white outline-none transition focus:border-[#35d6ca]/60"
                      />
                    </label>
                    <label className="space-y-2 text-xs font-medium text-white/65">
                      Diastolique
                      <input
                        value={clinicalEntry.diastolic}
                        onChange={(event) => handleClinicalEntryChange("diastolic", event.target.value)}
                        inputMode="numeric"
                        className="h-10 w-full rounded-md border border-white/10 bg-black/25 px-3 text-sm font-semibold text-white outline-none transition focus:border-[#35d6ca]/60"
                      />
                    </label>
                    <label className="space-y-2 text-xs font-medium text-white/65">
                      Créatininémie
                      <input
                        value={clinicalEntry.creatinine}
                        onChange={(event) => handleClinicalEntryChange("creatinine", event.target.value)}
                        className="h-10 w-full rounded-md border border-white/10 bg-black/25 px-3 text-sm font-semibold text-white outline-none transition focus:border-[#35d6ca]/60"
                      />
                    </label>
                    <label className="space-y-2 text-xs font-medium text-white/65">
                      Poids
                      <input
                        value={clinicalEntry.weight}
                        onChange={(event) => handleClinicalEntryChange("weight", event.target.value)}
                        inputMode="decimal"
                        className="h-10 w-full rounded-md border border-white/10 bg-black/25 px-3 text-sm font-semibold text-white outline-none transition focus:border-[#35d6ca]/60"
                      />
                    </label>
                  </div>

                  <label className="mt-3 block space-y-2 text-xs font-medium text-white/65">
                    Notes cliniques et symptômes
                    <textarea
                      value={clinicalEntry.symptoms}
                      onChange={(event) => handleClinicalEntryChange("symptoms", event.target.value)}
                      rows={3}
                      className="w-full resize-none rounded-md border border-white/10 bg-black/25 px-3 py-2 text-sm leading-6 text-white outline-none transition focus:border-[#35d6ca]/60"
                    />
                  </label>

                  <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <p className="text-xs leading-5 text-white/48">
                      La saisie manuelle complète les données terrain et peut être synchronisée avec le dossier patient dès que la connexion revient.
                    </p>
                    <Button type="submit" className="h-10 shrink-0 gap-2 rounded-md bg-[#35d6ca] px-4 text-sm font-semibold text-[#041015] hover:bg-[#61eee6]">
                      <Save className="h-4 w-4" />
                      Enregistrer les constantes
                    </Button>
                  </div>
                </form>

                <div className="mt-4 grid gap-4 lg:grid-cols-3">
                  {deploymentImprovements.map((item) => {
                    const Icon = item.icon

                    return (
                      <div key={item.title} className="rounded-lg border border-cyan-200/10 bg-[#06101b]/80 p-4">
                        <div className="mb-3 flex items-center gap-3">
                          <Icon className="h-5 w-5 text-[#35d6ca]" />
                          <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                        </div>
                        <p className="text-sm leading-6 text-white/58">{item.description}</p>
                      </div>
                    )
                  })}
                </div>
              </Card>
            </div>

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
                <div className="relative min-h-[520px] flex-1 overflow-hidden rounded-md bg-[radial-gradient(circle_at_50%_58%,rgba(103,232,249,0.34),transparent_35%),linear-gradient(180deg,rgba(248,253,255,0.96),rgba(226,243,247,0.9))]">
                  <div className="pointer-events-none absolute inset-x-[8%] bottom-[15%] h-24 rounded-[50%] border border-[#35d6ca]/35 shadow-[0_0_30px_rgba(8,145,178,0.12)]" />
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
