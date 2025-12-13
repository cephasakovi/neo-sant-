// Power Query M - Requête pour les Données d'Impact Économique
// NEO-SANTÉ - Configuration No2

let
    // Source de données - À adapter selon votre source réelle
    Source = Sql.Database("serveur", "base_de_donnees", [Query="
        SELECT 
            p.patient_id,
            p.pathology_type,
            p.risk_level,
            p.intervention_date,
            p.case_prevented,
            p.cost_per_case,
            p.prevention_cost,
            p.savings_generated,
            p.dalys_avoided,
            p.qalys_gained,
            p.intervention_type,
            p.region,
            p.age_group,
            p.gender
        FROM economic_impact p
        WHERE p.intervention_date >= DATEADD(YEAR, -5, GETDATE())
    "]),
    
    // Transformation des types de données
    ChangedType = Table.TransformColumnTypes(Source, {
        {"patient_id", Int64.Type},
        {"pathology_type", type text},
        {"risk_level", type text},
        {"intervention_date", type date},
        {"case_prevented", type number},
        {"cost_per_case", Currency.Type},
        {"prevention_cost", Currency.Type},
        {"savings_generated", Currency.Type},
        {"dalys_avoided", type number},
        {"qalys_gained", type number},
        {"intervention_type", type text},
        {"region", type text},
        {"age_group", type text},
        {"gender", type text}
    }),
    
    // Ajout de colonnes calculées
    AddedColumns = Table.AddColumn(ChangedType, "roi_percentage", each 
        if [prevention_cost] <> 0 
        then ([savings_generated] - [prevention_cost]) / [prevention_cost] * 100 
        else 0, type number),
    
    AddedYear = Table.AddColumn(AddedColumns, "year", each Date.Year([intervention_date]), Int64.Type),
    AddedMonth = Table.AddColumn(AddedYear, "month", each Date.Month([intervention_date]), Int64.Type),
    AddedQuarter = Table.AddColumn(AddedMonth, "quarter", each Date.QuarterOfYear([intervention_date]), Int64.Type),
    
    // Calcul du coût net
    AddedNetCost = Table.AddColumn(AddedQuarter, "net_savings", each [savings_generated] - [prevention_cost], Currency.Type),
    
    // Catégorisation des pathologies
    AddedPathologyCategory = Table.AddColumn(AddedNetCost, "pathology_category", each 
        if [pathology_type] = "Diabète Type 2" then "Métabolique"
        else if [pathology_type] = "Maladies Cardiovasculaires" then "Cardiovasculaire"
        else if [pathology_type] = "Hypertension" then "Cardiovasculaire"
        else "Autre", type text),
    
    // Tri par date
    SortedRows = Table.Sort(AddedPathologyCategory, {{"intervention_date", Order.Descending}})
in
    SortedRows

