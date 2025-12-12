import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Settings, Bell, Lock, Database, Palette } from "lucide-react"
import Link from "next/link"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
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
                <Settings className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Paramètres</h1>
                <p className="text-xs text-muted-foreground">Configuration du système</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6 max-w-4xl space-y-6">
        {/* Notifications */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="alert-critical">Alertes critiques</Label>
                <p className="text-sm text-muted-foreground">Anomalies cardiaques détectées</p>
              </div>
              <Switch id="alert-critical" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="alert-medication">Rappels de médication</Label>
                <p className="text-sm text-muted-foreground">Notifications pour prises de médicaments</p>
              </div>
              <Switch id="alert-medication" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="alert-appointments">Rendez-vous</Label>
                <p className="text-sm text-muted-foreground">Rappels de consultations</p>
              </div>
              <Switch id="alert-appointments" defaultChecked />
            </div>
          </div>
        </Card>

        {/* Data Sync */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Synchronisation des Données</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sync-realtime">Temps réel</Label>
                <p className="text-sm text-muted-foreground">Mise à jour continue du jumeau numérique</p>
              </div>
              <Switch id="sync-realtime" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="sync-wearables">Appareils connectés</Label>
                <p className="text-sm text-muted-foreground">Smartwatch et capteurs</p>
              </div>
              <Switch id="sync-wearables" defaultChecked />
            </div>
          </div>
        </Card>

        {/* Privacy */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Confidentialité et Sécurité</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="privacy-share">Partage anonymisé</Label>
                <p className="text-sm text-muted-foreground">Contribuer à la recherche médicale</p>
              </div>
              <Switch id="privacy-share" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="privacy-2fa">Authentification à deux facteurs</Label>
                <p className="text-sm text-muted-foreground">Sécurité renforcée</p>
              </div>
              <Switch id="privacy-2fa" defaultChecked />
            </div>
          </div>
        </Card>

        {/* Display */}
        <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <Palette className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Affichage</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="display-dark">Mode sombre</Label>
                <p className="text-sm text-muted-foreground">Thème d'interface sombre</p>
              </div>
              <Switch id="display-dark" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="display-animations">Animations</Label>
                <p className="text-sm text-muted-foreground">Effets visuels et transitions</p>
              </div>
              <Switch id="display-animations" defaultChecked />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
