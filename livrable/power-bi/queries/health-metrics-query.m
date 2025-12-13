// Power Query M - Requête pour les Métriques de Santé
// NEO-SANTÉ - Configuration No2

let
    // Source de données pour les métriques de santé agrégées
    Source = Sql.Database("serveur", "base_de_donnees", [Query="
        SELECT 
            DATE_TRUNC('month', intervention_date) as month,
            pathology_type,
            region,
            age_group,
            COUNT(DISTINCT patient_id) as patients_count,
            SUM(case_prevented) as total_cases_prevented,
            SUM(dalys_avoided) as total_dalys_avoided,
            SUM(qalys_gained) as total_qalys_gained,
            SUM(savings_generated) as total_savings,
            SUM(prevention_cost) as total_investment,
            AVG(roi_percentage) as avg_roi
        FROM economic_impact
        WHERE intervention_date >= DATEADD(YEAR, -5, GETDATE())
        GROUP BY 
            DATE_TRUNC('month', intervention_date),
            pathology_type,
            region,
            age_group
    "]),
    
    // Transformation des types
    ChangedType = Table.TransformColumnTypes(Source, {
        {"month", type date},
        {"pathology_type", type text},
        {"region", type text},
        {"age_group", type text},
        {"patients_count", Int64.Type},
        {"total_cases_prevented", type number},
        {"total_dalys_avoided", type number},
        {"total_qalys_gained", type number},
        {"total_savings", Currency.Type},
        {"total_investment", Currency.Type},
        {"avg_roi", type number}
    }),
    
    // Ajout de colonnes de période
    AddedYear = Table.AddColumn(ChangedType, "year", each Date.Year([month]), Int64.Type),
    AddedQuarter = Table.AddColumn(AddedYear, "quarter", each "Q" & Text.From(Date.QuarterOfYear([month])), type text),
    
    // Calcul des ratios
    AddedSavingsPerPatient = Table.AddColumn(AddedQuarter, "savings_per_patient", each 
        if [patients_count] <> 0 
        then [total_savings] / [patients_count] 
        else 0, Currency.Type),
    
    AddedDALYsPerCase = Table.AddColumn(AddedSavingsPerPatient, "dalys_per_case", each 
        if [total_cases_prevented] <> 0 
        then [total_dalys_avoided] / [total_cases_prevented] 
        else 0, type number)
in
    AddedDALYsPerCase

