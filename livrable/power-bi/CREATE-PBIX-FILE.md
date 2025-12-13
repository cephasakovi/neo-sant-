# Créer le fichier Power BI Desktop (.pbix)

## Instructions Rapides

### Option 1 : Créer directement dans Power BI Desktop (RECOMMANDÉ)

1. **Ouvrir Power BI Desktop**

2. **Créer les Requêtes** :
   - Home > Get Data > Blank Query
   - Advanced Editor > Coller le code de `queries/economic-impact-query.m`
   - Renommer en "Economic Impact"
   - Répéter pour `queries/health-metrics-query.m`

3. **Ajouter les Mesures DAX** :
   - Sélectionner la table "Economic Impact"
   - Modeling > New Measure
   - Copier toutes les mesures depuis `measures/roi-measures.dax`
   - Puis `measures/dalys-measures.dax`
   - Puis `measures/qalys-measures.dax`

4. **Créer les Visualisations** :
   - Suivre `dashboard-design/visualizations-guide.md`
   - Ou utiliser `dashboard-design/dashboard-layout.json` comme référence

5. **Sauvegarder** :
   - File > Save As
   - Nommer : `NEO-SANTE-Health-Economics.pbix`
   - Sauvegarder dans le dossier `livrable/power-bi/`

### Option 2 : Utiliser les données d'exemple

Si vous n'avez pas encore de données, créez d'abord une table d'exemple :

1. **Home** > **Enter Data**
2. Créer une table avec ces colonnes :
   - patient_id, pathology_type, intervention_date, case_prevented, cost_per_case, prevention_cost, savings_generated, dalys_avoided, qalys_gained, region, age_group
3. Ajouter quelques lignes d'exemple
4. Suivre ensuite les étapes ci-dessus

## Fichiers à Utiliser

- **Requêtes** : `queries/economic-impact-query.m` et `queries/health-metrics-query.m`
- **Mesures** : Tous les fichiers dans `measures/`
- **Design** : `dashboard-design/visualizations-guide.md`

## Résultat

Vous obtiendrez un fichier `.pbix` que vous pourrez ouvrir directement avec Power BI Desktop !

