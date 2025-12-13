# Composant Cœur 3D Réaliste

Ce composant fournit un modèle 3D réaliste du cœur humain avec support pour les modèles GLTF/GLB, animations, post-processing et intégration des données de risque.

## Fonctionnalités

✅ **Chargement de modèles GLTF/GLB** - Support pour des modèles 3D haute qualité  
✅ **Animation de battement** - Pulsation rythmique basée sur la fréquence cardiaque  
✅ **Contrôles interactifs** - Rotation et zoom avec OrbitControls  
✅ **Zones de risque** - Visualisation des zones à risque avec couleurs dynamiques  
✅ **Post-processing** - Bloom, Depth of Field, Vignette pour un rendu réaliste  
✅ **Éclairage HDR** - Environment maps pour des réflexions naturelles  
✅ **Ombres réalistes** - AccumulativeShadows pour un rendu photoréaliste  

## Installation

Les dépendances sont déjà installées :
- `three`
- `@react-three/fiber`
- `@react-three/drei`
- `@react-three/postprocessing` (nouvellement installé)

## Utilisation de base

```tsx
import { RealisticHeartModel } from "@/components/realistic-heart-model"

<RealisticHeartModel
  heartRate={72}
  bloodPressure={{ systolic: 128, diastolic: 82 }}
  riskZones={[
    { 
      name: "Valve aortique", 
      position: [-0.3, 1.0, -0.1], 
      riskLevel: 75, 
      color: "#fbbf24" 
    }
  ]}
/>
```

## Utilisation avec un modèle GLTF/GLB

1. **Téléchargez un modèle** de cœur 3D (voir `public/models/README.md`)
2. **Placez-le** dans `public/models/heart.glb`
3. **Utilisez-le** dans le composant :

```tsx
<RealisticHeartModel
  modelPath="/models/heart.glb"
  heartRate={72}
  bloodPressure={{ systolic: 128, diastolic: 82 }}
  riskZones={[...]}
/>
```

## Propriétés

| Propriété | Type | Défaut | Description |
|-----------|------|--------|-------------|
| `heartRate` | `number` | `72` | Fréquence cardiaque en BPM (détermine la vitesse d'animation) |
| `bloodPressure` | `{systolic: number, diastolic: number}` | `{128, 82}` | Pression artérielle |
| `riskZones` | `RiskZone[]` | `[]` | Zones de risque à visualiser |
| `modelPath` | `string?` | `undefined` | Chemin vers le modèle GLTF/GLB (optionnel) |

### Type RiskZone

```typescript
interface RiskZone {
  name: string                    // Nom de la zone
  position: [number, number, number] // Position 3D [x, y, z]
  riskLevel: number               // Niveau de risque 0-100
  color: string                   // Couleur du marqueur (hex)
}
```

## Animation du battement

Le battement est calculé automatiquement basé sur la fréquence cardiaque :

```typescript
const animationSpeed = (heartRate / 60) * 2 * Math.PI
const beatScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.05
```

Cela crée une pulsation de 5% qui suit le rythme cardiaque.

## Zones de risque

Les zones de risque sont visualisées de deux manières :

1. **Marqueurs 3D** - Sphères pulsantes aux positions spécifiées
2. **Modification des matériaux** - Si un modèle GLTF est utilisé, les matériaux sont modifiés pour refléter le niveau de risque

## Post-processing

Le composant inclut plusieurs effets de post-processing :

- **Bloom** - Halo lumineux pour les zones brillantes
- **Depth of Field** - Profondeur de champ pour un effet cinématique
- **Vignette** - Assombrissement des bords pour focaliser l'attention

## Éclairage

- **Environment HDR** - Éclairage d'environnement réaliste (preset "sunset")
- **Directional Lights** - Éclairage directionnel pour les ombres
- **Point Light** - Éclairage ponctuel pour les reflets

## Performance

- Le modèle procédural (fallback) est optimisé pour la performance
- Les modèles GLTF sont chargés de manière asynchrone avec Suspense
- Les effets de post-processing peuvent être désactivés si nécessaire

## Personnalisation

Pour personnaliser davantage le rendu, modifiez :

- Les couleurs dans `ProceduralHeart`
- Les paramètres de post-processing dans `EffectComposer`
- L'éclairage dans la section `<Canvas>`
- Les contrôles dans `OrbitControls`

## Exemple complet

```tsx
<RealisticHeartModel
  modelPath="/models/anatomical-heart.glb"
  heartRate={85}
  bloodPressure={{ systolic: 140, diastolic: 90 }}
  riskZones={[
    { 
      name: "Valve aortique", 
      position: [-0.3, 1.0, -0.1], 
      riskLevel: 85, 
      color: "#ef4444" 
    },
    { 
      name: "Artère coronaire", 
      position: [-0.4, -0.1, 1.1], 
      riskLevel: 60, 
      color: "#f97316" 
    },
    { 
      name: "Ventricule gauche", 
      position: [-0.4, -0.2, 0], 
      riskLevel: 45, 
      color: "#fbbf24" 
    }
  ]}
/>
```

