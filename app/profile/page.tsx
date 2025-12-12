import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, User, Mail, Phone, Activity, FileText } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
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
                <User className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Profil Patient</h1>
                <p className="text-xs text-muted-foreground">Informations médicales</p>
              </div>
            </div>
          </div>
          <Button variant="outline">Modifier</Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6 max-w-4xl space-y-6">
        {/* Patient Info */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
              <User className="w-12 h-12 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground mb-1">Jean Dupont</h2>
              <p className="text-sm text-muted-foreground mb-4">ID Patient: NS-2024-7856</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="bg-success/20 border-success text-success">
                  Suivi actif
                </Badge>
                <Badge variant="outline">Programme prévention</Badge>
                <Badge variant="outline">Haut risque CV</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Demographics */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Informations Démographiques
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Date de naissance</p>
              <p className="text-sm text-foreground font-medium">15 Mars 1970 (54 ans)</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Sexe</p>
              <p className="text-sm text-foreground font-medium">Masculin</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Mail className="w-3 h-3" />
                Email
              </p>
              <p className="text-sm text-foreground font-medium">jean.dupont@email.com</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Phone className="w-3 h-3" />
                Téléphone
              </p>
              <p className="text-sm text-foreground font-medium">+33 6 12 34 56 78</p>
            </div>
          </div>
        </Card>

        {/* Medical History */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Antécédents Médicaux
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive" />
              <span className="text-sm text-foreground">Hypertension artérielle (diagnostiquée 2018)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-warning" />
              <span className="text-sm text-foreground">Hypercholestérolémie (diagnostiquée 2019)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-warning" />
              <span className="text-sm text-foreground">Diabète type 2 (diagnostiqué 2020)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-muted" />
              <span className="text-sm text-foreground">Tabagisme actif (30 paquets-année)</span>
            </div>
          </div>
        </Card>

        {/* Current Medications */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <h3 className="font-semibold text-foreground mb-4">Traitements Actuels</h3>
          <div className="space-y-3">
            <div className="border border-border rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-foreground">Ramipril</p>
                <Badge variant="outline" className="text-xs">
                  IEC
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">10 mg, 1x/jour le matin</p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-foreground">Atorvastatine</p>
                <Badge variant="outline" className="text-xs">
                  Statine
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">40 mg, 1x/jour le soir</p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-foreground">Metformine</p>
                <Badge variant="outline" className="text-xs">
                  Antidiabétique
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">1000 mg, 2x/jour avec repas</p>
            </div>
            <div className="border border-border rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-semibold text-foreground">Aspirine</p>
                <Badge variant="outline" className="text-xs">
                  Antiagrégant
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">100 mg, 1x/jour le matin</p>
            </div>
          </div>
        </Card>

        {/* Cardiology Team */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <h3 className="font-semibold text-foreground mb-4">Équipe Médicale</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Dr. Marie Lambert</p>
                <p className="text-xs text-muted-foreground">Cardiologue principal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Dr. Pierre Dubois</p>
                <p className="text-xs text-muted-foreground">Médecin généraliste</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
