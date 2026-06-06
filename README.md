# NEO-SANTE

NEO-SANTE est une application de jumeau numerique medical destinee a anticiper les complications cardiovasculaires et renales chez les patients chroniques. Le projet combine un tableau de bord clinique, des visualisations 3D, des predictions de risque, des simulations d'intervention et des livrables d'economie de la sante pour aider les acteurs de soin a prevenir les urgences couteuses.

## Vision globale

Le projet part d'un constat simple : les maladies chroniques comme l'hypertension, le diabete, l'insuffisance cardiaque et l'insuffisance renale progressent souvent silencieusement. Quand la crise survient, la prise en charge devient plus lourde, plus chere et plus difficile, en particulier dans un contexte ou les specialistes sont peu nombreux.

NEO-SANTE propose de creer un double numerique du patient, mis a jour avec des donnees cliniques essentielles, pour suivre l'evolution du risque dans le temps. L'objectif n'est pas de remplacer le medecin, mais de donner aux soignants un outil d'aide a la decision capable d'identifier plus tot les patients a risque, de prioriser les actions et de declencher une alerte avant l'urgence.

## Fonctionnalites principales

- Tableau de bord predictif pour visualiser le score de sante global et la trajectoire du risque.
- Dashboard dedie de saisie clinique pour le medecin (`/medical-entry`) : selection d'un patient existant, creation d'un nouveau patient, identification, constantes, biologie minimale, symptomes, decision clinique, enregistrement local et alerte specialiste.
- Jumeau numerique cardiovasculaire avec visualisation 3D du coeur et zones de risque.
- Module nephrologie pour suivre les indicateurs renaux et les risques associes.
- Simulations "what-if" pour estimer l'impact d'actions comme la baisse de tension, l'activite physique ou l'optimisation therapeutique.
- Page de predictions IA pour identifier les risques d'infarctus, AVC, fibrillation auriculaire et insuffisance cardiaque.
- Livrables Power BI et modeles macroeconomiques pour mesurer les DALYs evites, QALYs gagnes et le retour sur investissement de la prevention.

## Adaptation au terrain togolais

Le projet integre une strategie realiste pour le Togo, ou les donnees continues et les objets connectes ne sont pas toujours accessibles.

### Donnees minimales mais critiques

Le jumeau numerique doit pouvoir fonctionner avec des donnees simples, peu couteuses et disponibles dans les centres de sante :

- tension arterielle mesuree au brassard ;
- creatininemie via des laboratoires partenaires ;
- poids mesure regulierement ;
- antecedents connus, traitements en cours et symptomes signales.

Ces donnees peuvent etre saisies directement par le medecin dans le dashboard de consultation, ou par un infirmier ou agent de sante communautaire lors d'un suivi de proximite. Le prototype conserve les dossiers patients et l'historique de consultations dans une base locale du navigateur afin de simuler un fonctionnement hors-ligne avant synchronisation avec un backend medical. Cette approche rend le modele utile meme sans montre connectee, bilan mensuel complet ou connexion permanente.

### Mode hors-ligne et ultra-leger

Pour les zones rurales ou la connexion internet est instable, l'application doit prendre en charge :

- la saisie locale des constantes par un agent de sante ;
- la conservation temporaire des donnees hors-ligne ;
- la synchronisation differee quand le reseau revient ;
- des alertes prioritaires legeres, transmissibles meme avec une faible bande passante.

### Relais communautaire et telemedecine

NEO-SANTE doit s'adresser aux infirmiers, agents de sante communautaires et centres peripheriques, pas seulement aux specialistes de Lome. Ces professionnels deviennent le premier relais de detection :

- ils saisissent les constantes essentielles ;
- ils consultent les recommandations de priorisation ;
- ils suivent l'evolution du risque ;
- ils alertent un cardiologue, nephrologue ou medecin referent a distance lorsque le jumeau numerique predit une aggravation.

Le systeme devient ainsi un outil de tele-expertise et de coordination entre terrain et specialistes.

## Modele economique

Le modele propose est B2B2C. Les patients ne paient pas directement l'application.

Les licences peuvent etre financees par :

- les hopitaux et cliniques ;
- les assurances et mutuelles ;
- l'Etat ou les programmes de sante publique ;
- les partenaires de prevention des maladies chroniques.

L'interet economique repose sur la reduction des hospitalisations d'urgence, des AVC, des dialyses non anticipees et des complications cardiovasculaires lourdes. Le dossier `livrable/` documente cette logique avec des indicateurs comme le ROI, les DALYs evites et les QALYs gagnes.

## Architecture du depot

```text
app/                         Pages Next.js
components/                  Composants React du dashboard medical
livrable/                    Documentation, modeles economiques et fichiers Power BI
public/                      Assets publics
styles/                      Styles globaux
```

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'URL locale indiquee par Next.js.

## Positionnement

NEO-SANTE est un prototype de plateforme de prevention clinique et medico-economique. Sa valeur se situe dans l'articulation entre prediction IA, donnees minimales de terrain, relais humain communautaire et financement institutionnel. Le projet vise une prevention accessible, decentralisee et mesurable, adaptee aux contraintes sanitaires du Togo.
