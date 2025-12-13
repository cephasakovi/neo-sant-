# Livrables NEO-SANTÉ

Ce dossier contient les livrables du projet NEO-SANTÉ, notamment la Configuration No2 sur les Modèles Macroéconomiques et les Visualisations de Données.

## Structure

```
livrable/
├── README.md                                    # Ce fichier
├── configuration-no2-macroeconomic-models.md    # Documentation de la Configuration No2
├── components/
│   └── health-economics-dashboard.tsx          # Composant React (référence)
└── power-bi/                                    # Fichiers Power BI pour la visualisation
    ├── README.md                                # Guide d'utilisation Power BI
    ├── queries/
    │   ├── economic-impact-query.m             # Requête Power Query - Données économiques
    │   └── health-metrics-query.m              # Requête Power Query - Métriques santé
    ├── measures/
    │   ├── dalys-measures.dax                  # Mesures DAX - DALYs
    │   ├── qalys-measures.dax                  # Mesures DAX - QALYs
    │   └── roi-measures.dax                    # Mesures DAX - ROI
    └── dashboard-design/
        ├── dashboard-layout.json                # Structure JSON du dashboard
        └── visualizations-guide.md              # Guide détaillé de création
```

## Configuration No2 : Modèles Macroéconomiques

### Description

Cette configuration se concentre sur le développement de modèles d'impact macroéconomique pour évaluer les bénéfices économiques et sanitaires du Jumeau Numérique NEO-SANTÉ.

### Composants Principaux

1. **Modèles Macroéconomiques**
   - Calcul d'impact sur la charge de morbidité
   - Calcul des coûts évités pour la Sécurité Sociale et les Payeurs
   - Exemple : Impact du retard de diagnostic du Diabète Type 2

2. **Indicateurs Clés**
   - **DALYs** (Disability-Adjusted Life Years) évités
   - **QALYs** (Quality-Adjusted Life Years) gagnés
   - **ROI** (Retour sur Investissement) des dépenses de prévention

3. **Tableau de Bord "Économie de la Santé"**
   - Vue d'ensemble macroéconomique
   - Analyse par pathologie
   - Projections temporelles
   - Analyse comparative

### Utilisation

#### Power BI (Recommandé pour la Visualisation)

Le tableau de bord Power BI est la solution recommandée pour la visualisation de données macroéconomiques.

**Instructions** :
1. Ouvrir Power BI Desktop
2. Suivre le guide dans `power-bi/README.md`
3. Importer les requêtes depuis `power-bi/queries/`
4. Ajouter les mesures DAX depuis `power-bi/measures/`
5. Créer les visualisations selon `power-bi/dashboard-design/visualizations-guide.md`

**Fichiers disponibles** :
- **Requêtes Power Query** : Pour transformer et charger les données
- **Mesures DAX** : Pour calculer DALYs, QALYs, ROI
- **Guide de Design** : Instructions détaillées pour créer le dashboard
- **Layout JSON** : Structure de référence pour le dashboard

#### Composant React (Alternative)

Pour une intégration web, le composant React est disponible :

```tsx
import { HealthEconomicsDashboard } from "@/livrable/components/health-economics-dashboard"

export default function EconomicsPage() {
  return <HealthEconomicsDashboard />
}
```

### Prochaines Étapes

1. Intégration avec les données réelles
2. Développement des graphiques de projection
3. Connexion aux APIs de données macroéconomiques
4. Tests et validation des modèles

## Notes

- Les données actuelles sont des exemples et doivent être remplacées par des données réelles
- Les modèles de calcul doivent être validés par des experts en économie de la santé
- Le tableau de bord doit être adapté selon les besoins spécifiques des autorités et assureurs

