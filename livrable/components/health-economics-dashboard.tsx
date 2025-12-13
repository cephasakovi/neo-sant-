"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { TrendingUp, DollarSign, Users, Activity } from "lucide-react"

// Types pour les données économiques
interface EconomicImpact {
  totalSavings: number
  totalInvestment: number
  roi: number
  dalysAvoided: number
  qalysGained: number
  casesAvoided: number
}

interface PathologyImpact {
  pathology: string
  savings: number
  casesAvoided: number
  preventionRate: number
  costPerPatient: number
}

export function HealthEconomicsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<"5years" | "10years">("5years")

  // Données d'exemple
  const economicImpact: EconomicImpact = {
    totalSavings: 125000000, // 125M€
    totalInvestment: 45000000, // 45M€
    roi: 178,
    dalysAvoided: 12500,
    qalysGained: 8500,
    casesAvoided: 12500,
  }

  const pathologyImpacts: PathologyImpact[] = [
    {
      pathology: "Diabète Type 2",
      savings: 65000000,
      casesAvoided: 6500,
      preventionRate: 35,
      costPerPatient: 10000,
    },
    {
      pathology: "Maladies Cardiovasculaires",
      savings: 45000000,
      casesAvoided: 4500,
      preventionRate: 28,
      costPerPatient: 10000,
    },
    {
      pathology: "Hypertension",
      savings: 15000000,
      casesAvoided: 1500,
      preventionRate: 42,
      costPerPatient: 10000,
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("fr-FR").format(num)
  }

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Économie de la Santé</h1>
            <p className="text-cyan-400/70">Tableau de bord macroéconomique pour les autorités et assureurs</p>
          </div>
          <Tabs value={selectedPeriod} onValueChange={(v) => setSelectedPeriod(v as "5years" | "10years")}>
            <TabsList className="bg-[#1a2332] border border-[#1a2332]">
              <TabsTrigger value="5years">5 Ans</TabsTrigger>
              <TabsTrigger value="10years">10 Ans</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-[#0f1624] border-[#1a2332] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-400/70 mb-1">Économies Totales</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(economicImpact.totalSavings)}</p>
                <p className="text-xs text-green-400 mt-2">+{economicImpact.roi}% ROI</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </Card>

          <Card className="bg-[#0f1624] border-[#1a2332] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-400/70 mb-1">DALYs Évités</p>
                <p className="text-2xl font-bold text-white">{formatNumber(economicImpact.dalysAvoided)}</p>
                <p className="text-xs text-cyan-400 mt-2">Années de vie ajustées</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <Activity className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
          </Card>

          <Card className="bg-[#0f1624] border-[#1a2332] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-400/70 mb-1">QALYs Gagnés</p>
                <p className="text-2xl font-bold text-white">{formatNumber(economicImpact.qalysGained)}</p>
                <p className="text-xs text-cyan-400 mt-2">Qualité de vie améliorée</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
            </div>
          </Card>

          <Card className="bg-[#0f1624] border-[#1a2332] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-400/70 mb-1">Cas Évités</p>
                <p className="text-2xl font-bold text-white">{formatNumber(economicImpact.casesAvoided)}</p>
                <p className="text-xs text-cyan-400 mt-2">Grâce à la prévention</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Analyse par Pathologie */}
          <Card className="lg:col-span-2 bg-[#0f1624] border-[#1a2332] p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <div className="w-1 h-4 bg-cyan-500 rounded-full" />
              Analyse par Pathologie
            </h2>
            <div className="space-y-4">
              {pathologyImpacts.map((pathology, index) => (
                <div
                  key={index}
                  className="p-4 bg-[#1a2332] rounded-lg border border-[#1a2332] hover:border-cyan-500/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-white font-semibold">{pathology.pathology}</h3>
                    <span className="text-cyan-400 font-bold">{formatCurrency(pathology.savings)}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-cyan-400/70">Cas évités</p>
                      <p className="text-white font-medium">{formatNumber(pathology.casesAvoided)}</p>
                    </div>
                    <div>
                      <p className="text-cyan-400/70">Taux de prévention</p>
                      <p className="text-white font-medium">{pathology.preventionRate}%</p>
                    </div>
                    <div>
                      <p className="text-cyan-400/70">Coût/patient évité</p>
                      <p className="text-white font-medium">{formatCurrency(pathology.costPerPatient)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* ROI et Investissement */}
          <Card className="bg-[#0f1624] border-[#1a2332] p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <div className="w-1 h-4 bg-cyan-500 rounded-full" />
              Retour sur Investissement
            </h2>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-cyan-400/70">Investissement Total</span>
                  <span className="text-white font-semibold">{formatCurrency(economicImpact.totalInvestment)}</span>
                </div>
                <div className="w-full h-2 bg-[#1a2332] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 transition-all"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-cyan-400/70">Économies Générées</span>
                  <span className="text-green-400 font-semibold">{formatCurrency(economicImpact.totalSavings)}</span>
                </div>
                <div className="w-full h-2 bg-[#1a2332] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 transition-all"
                    style={{ width: `${Math.min((economicImpact.totalSavings / economicImpact.totalInvestment) * 50, 100)}%` }}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#1a2332]">
                <div className="text-center">
                  <p className="text-cyan-400/70 mb-1">ROI</p>
                  <p className="text-4xl font-bold text-green-400">{economicImpact.roi}%</p>
                  <p className="text-xs text-cyan-400/50 mt-2">
                    Pour chaque € investi, {((economicImpact.totalSavings / economicImpact.totalInvestment) * 100).toFixed(0)}€ sont économisés
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Projections Temporelles */}
        <Card className="bg-[#0f1624] border-[#1a2332] p-6">
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <div className="w-1 h-4 bg-cyan-500 rounded-full" />
            Projections Temporelles ({selectedPeriod === "5years" ? "5" : "10"} ans)
          </h2>
          <div className="text-center py-12 text-cyan-400/70">
            <p>Graphiques de projection à implémenter</p>
            <p className="text-sm mt-2">Évolution des économies, DALYs évités, QALYs gagnés sur la période</p>
          </div>
        </Card>
      </div>
    </div>
  )
}

