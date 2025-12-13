# Guide de Création des Visualisations Power BI
## Dashboard Économie de la Santé - NEO-SANTÉ

### Vue d'Ensemble du Dashboard

Le dashboard doit être organisé en 4 pages principales :

1. **Page 1 : Vue d'Ensemble Macroéconomique**
2. **Page 2 : Analyse par Pathologie**
3. **Page 3 : Projections Temporelles**
4. **Page 4 : Analyse Comparative**

---

## Page 1 : Vue d'Ensemble Macroéconomique

### Layout (1920x1080)

#### Zone Supérieure (KPI Cards)
- **Position** : Ligne du haut, 4 colonnes
- **Taille** : 450x200px chacune

**Card 1 : Économies Totales**
- Type : Card (KPI)
- Mesure : `Économies Totales`
- Format : Devise (€)
- Couleur : Vert (#10b981)
- Icône : DollarSign
- Sous-titre : "Économies générées"

**Card 2 : DALYs Évités**
- Type : Card (KPI)
- Mesure : `DALYs Évités Total`
- Format : Nombre (0 décimales)
- Couleur : Cyan (#06b6d4)
- Icône : Activity
- Sous-titre : "Années de vie ajustées"

**Card 3 : QALYs Gagnés**
- Type : Card (KPI)
- Mesure : `QALYs Gagnés Total`
- Format : Nombre (0 décimales)
- Couleur : Bleu (#3b82f6)
- Icône : TrendingUp
- Sous-titre : "Qualité de vie améliorée"

**Card 4 : ROI**
- Type : Card (KPI)
- Mesure : `ROI Pourcentage`
- Format : Pourcentage (1 décimale)
- Couleur : Vert (#10b981)
- Icône : Target
- Sous-titre : "Retour sur investissement"

#### Zone Centrale Gauche : Graphique des Économies
- **Position** : Colonne gauche, centre
- **Taille** : 600x400px
- **Type** : Graphique en Colonnes Empilées
- **Axe X** : `pathology_type`
- **Axe Y** : `Économies Totales`
- **Légende** : Par année (`year`)
- **Couleurs** : Palette dégradée vert
- **Titre** : "Économies par Pathologie et Année"

#### Zone Centrale Droite : Graphique ROI
- **Position** : Colonne droite, centre
- **Taille** : 600x400px
- **Type** : Graphique en Ligne avec Aire
- **Axe X** : `month` (Mois)
- **Axe Y** : `ROI Cumulé YTD`
- **Couleur** : Cyan (#06b6d4)
- **Titre** : "Évolution du ROI (Année en cours)"

#### Zone Inférieure : Tableau de Synthèse
- **Position** : Ligne du bas, pleine largeur
- **Taille** : 1800x300px
- **Type** : Table
- **Colonnes** :
  - Pathologie
  - Cas Évités
  - Économies
  - Investissement
  - ROI %
  - DALYs Évités
  - QALYs Gagnés

---

## Page 2 : Analyse par Pathologie

### Layout (1920x1080)

#### Zone Supérieure : Filtres
- **Slicer Pathologie** : `pathology_type` (Liste déroulante)
- **Slicer Période** : `year` (Slicer horizontal)
- **Slicer Région** : `region` (Slicer vertical)

#### Zone Centrale : Graphiques Comparatifs
**Graphique 1 : Économies par Pathologie**
- Type : Graphique en Barres Horizontales
- Axe Y : `pathology_type`
- Axe X : `Économies Totales`
- Couleur : Par pathologie (palette distincte)
- Taille : 900x500px

**Graphique 2 : ROI par Pathologie**
- Type : Graphique en Barres
- Axe X : `pathology_type`
- Axe Y : `ROI par Pathologie`
- Couleur : Dégradé (rouge à vert selon ROI)
- Taille : 900x500px

#### Zone Inférieure : Métriques Détaillées
**Graphique 3 : DALYs vs QALYs**
- Type : Graphique en Colonnes Groupées
- Axe X : `pathology_type`
- Série 1 : `DALYs Évités par Pathologie` (Cyan)
- Série 2 : `QALYs Gagnés par Pathologie` (Bleu)
- Taille : 1800x400px

---

## Page 3 : Projections Temporelles

### Layout (1920x1080)

#### Zone Supérieure : Sélecteur de Période
- **Slicer** : Période (5 ans / 10 ans)

#### Zone Centrale : Graphiques de Projection
**Graphique 1 : Projection des Économies (10 ans)**
- Type : Graphique en Ligne avec Zone
- Axe X : Années (0 à 10)
- Série 1 : Économies Réelles (Ligne solide, Vert)
- Série 2 : Projection (Ligne pointillée, Vert clair)
- Taille : 1800x400px
- Titre : "Projection des Économies sur 10 Ans"

**Graphique 2 : Projection DALYs**
- Type : Graphique en Ligne
- Axe X : Années
- Série : `DALYs Projection 10 Ans`
- Couleur : Cyan
- Taille : 900x300px

**Graphique 3 : Projection QALYs**
- Type : Graphique en Ligne
- Axe X : Années
- Série : `QALYs Projection 10 Ans`
- Couleur : Bleu
- Taille : 900x300px

**Graphique 4 : Projection ROI**
- Type : Graphique en Ligne avec Zone
- Axe X : Années
- Série : `ROI Projection 10 Ans`
- Couleur : Dégradé vert
- Taille : 1800x300px

---

## Page 4 : Analyse Comparative

### Layout (1920x1080)

#### Zone Supérieure : Filtres Comparatifs
- **Slicer Région** : `region` (Multi-sélection)
- **Slicer Groupe d'Âge** : `age_group`
- **Slicer Type d'Intervention** : `intervention_type`

#### Zone Centrale : Comparaisons
**Graphique 1 : Comparaison Régionale**
- Type : Carte de France (si disponible) ou Graphique en Barres
- Mesure : `Économies Totales`
- Dimension : `region`
- Taille : 900x600px

**Graphique 2 : Comparaison par Groupe d'Âge**
- Type : Graphique en Secteurs (Donut)
- Mesure : `Économies Totales`
- Dimension : `age_group`
- Taille : 900x600px

**Graphique 3 : Comparaison ROI par Intervention**
- Type : Graphique en Barres Groupées
- Axe X : `intervention_type`
- Axe Y : `ROI par Intervention`
- Taille : 1800x400px

---

## Thème et Couleurs

### Palette de Couleurs NEO-SANTÉ

- **Primaire** : Cyan (#06b6d4)
- **Secondaire** : Bleu (#3b82f6)
- **Succès** : Vert (#10b981)
- **Alerte** : Orange (#f97316)
- **Danger** : Rouge (#ef4444)
- **Fond** : Sombre (#0a0e1a)
- **Carte** : Sombre (#0f1624)

### Application du Thème

1. Dans Power BI Desktop : **View** > **Themes** > **Customize current theme**
2. Couleurs :
   - Data colors : Utiliser la palette ci-dessus
   - Background : #0a0e1a
   - Visual background : #0f1624
   - Text : #ffffff
   - Secondary text : #94a3b8

---

## Interactions entre Visualisations

### Configuration des Interactions

1. **Page 1** : Tous les graphiques doivent être croisés (cross-filter)
2. **Page 2** : Les slicers filtrent tous les graphiques
3. **Page 3** : Les projections se mettent à jour selon les filtres
4. **Page 4** : Les comparaisons sont interactives

### Drill-through

Créer une page de détail qui permet de :
- Voir les détails d'un patient spécifique
- Analyser une pathologie en profondeur
- Examiner une région particulière

---

## Formatage et Mise en Forme

### Polices
- **Titres** : Inter, 16-20px, Bold
- **Sous-titres** : Inter, 12-14px, Regular
- **Texte** : Inter, 11px, Regular

### Bordures et Ombres
- **Bordures** : 1px, couleur #1a2332
- **Ombres** : Légères, pour la profondeur
- **Rayon des coins** : 8px

### Espacement
- **Marges** : 10px entre les visualisations
- **Padding** : 15px dans les cartes

---

## Export et Partage

### Format d'Export
- PDF : Pour les rapports statiques
- PowerPoint : Pour les présentations
- Excel : Pour l'analyse approfondie

### Power BI Service
- Publier sur Power BI Service
- Créer des apps pour les utilisateurs
- Configurer les actualisations automatiques

---

## Bonnes Pratiques

1. **Performance** : Utiliser des agrégations pour les grandes tables
2. **Actualisation** : Configurer l'actualisation automatique quotidienne
3. **Sécurité** : Mettre en place RLS (Row Level Security) si nécessaire
4. **Documentation** : Ajouter des tooltips explicatifs sur chaque visualisation
5. **Tests** : Valider les calculs avec les experts en économie de la santé

