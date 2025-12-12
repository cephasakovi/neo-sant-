import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Brain, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"

const predictions = [
  {
    condition: "Infarctus du Myocarde",
    risk: 68,
    timeframe: "5 ans",
    confidence: 94,
    factors: ["Hypertension", "Cholestérol élevé", "Tabagisme"],
    severity: "high",
  },
  {
    condition: "Fibrillation Auriculaire",
    risk: 42,
    timeframe: "10 ans",
    confidence: 88,
    factors: ["Âge", "Hypertension", "Diabète"],
    severity: "medium",
  },
  {
    condition: "Insuffisance Cardiaque",
    risk: 35,
    timeframe: "15 ans",
    confidence: 82,
    factors: ["Fraction d'éjection réduite", "Hypertension"],
    severity: "medium",
  },
  {
    condition: "AVC Ischémique",
    risk: 28,
    timeframe: "10 ans",
    confidence: 85,
    factors: ["Hypertension", "Fibrillation auriculaire"],
    severity: "medium",
  },
]

const interventions = [
  {
    title: "Réduction Pression Artérielle",
    currentRisk: 68,
    potentialRisk: 52,
    impact: -16,
    actions: ["Augmenter dose d'IEC", "Programme exercice quotidien", "Réduction sodium < 2g/jour"],
  },
  {
    title: "Optimisation Profil Lipidique",
    currentRisk: 68,
    potentialRisk: 58,
    impact: -10,
    actions: ["Statines haute intensité", "Régime méditerranéen strict", "Supplémentation oméga-3"],
  },
  {
    title: "Cessation Tabagique",
    currentRisk: 68,
    potentialRisk: 45,
    impact: -23,
    actions: ["Programme de sevrage supervisé", "Substituts nicotiniques", "Support psychologique"],
  },
]

export default function PredictionsPage() {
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
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Prédictions IA</h1>
                <p className="text-xs text-muted-foreground">Modèle Digital Twin v3.2</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6 space-y-6">
        {/* Alert Banner */}
        <Card className="p-4 border-destructive/50 bg-destructive/10">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-destructive">Risque Élevé Détecté</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Le modèle prédictif identifie un risque cardiovasculaire nécessitant une attention immédiate
              </p>
            </div>
          </div>
        </Card>

        {/* Predictions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {predictions.map((pred, index) => (
            <Card key={index} className="p-6 border-border bg-card/50 backdrop-blur-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{pred.condition}</h3>
                  <p className="text-xs text-muted-foreground">Horizon: {pred.timeframe}</p>
                </div>
                <Badge
                  variant="outline"
                  className={
                    pred.severity === "high"
                      ? "bg-destructive/20 border-destructive text-destructive"
                      : "bg-warning/20 border-warning text-warning"
                  }
                >
                  {pred.risk}% risque
                </Badge>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-muted-foreground">Probabilité</span>
                    <span className="text-foreground font-semibold">{pred.risk}%</span>
                  </div>
                  <Progress value={pred.risk} className="h-2" />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-muted-foreground">Confiance du modèle</span>
                    <span className="text-foreground font-semibold">{pred.confidence}%</span>
                  </div>
                  <Progress value={pred.confidence} className="h-2 bg-primary/20" />
                </div>

                <div className="pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-2">Facteurs contributifs:</p>
                  <div className="flex flex-wrap gap-1">
                    {pred.factors.map((factor, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Intervention Strategies */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <div className="w-1 h-5 bg-primary rounded-full" />
              Stratégies d'Intervention
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Impact prédit des interventions sur le risque cardiovasculaire
            </p>
          </div>

          <div className="space-y-6">
            {interventions.map((intervention, index) => (
              <div key={index} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{intervention.title}</h3>
                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Risque actuel: </span>
                        <span className="text-destructive font-semibold">{intervention.currentRisk}%</span>
                      </div>
                      <span className="text-muted-foreground">→</span>
                      <div>
                        <span className="text-muted-foreground">Risque projeté: </span>
                        <span className="text-success font-semibold">{intervention.potentialRisk}%</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-success/20 border-success text-success">
                    {intervention.impact}%
                  </Badge>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">Actions recommandées:</p>
                  {intervention.actions.map((action, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-foreground">{action}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Model Information */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <h3 className="font-semibold text-foreground mb-3">À propos du Modèle Prédictif</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground mb-1">Version</p>
              <p className="text-foreground font-semibold">Digital Twin v3.2</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Précision</p>
              <p className="text-foreground font-semibold">92.4% (validation externe)</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Dernière mise à jour</p>
              <p className="text-foreground font-semibold">12 Déc 2024</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
