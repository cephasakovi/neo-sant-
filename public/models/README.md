# Modèles 3D du Cœur

Ce dossier contient les modèles 3D du cœur au format GLTF/GLB.

## Format requis

- **Format**: GLTF ou GLB (recommandé pour la performance)
- **Taille optimale**: < 10 MB pour de meilleures performances
- **Textures**: Inclure les textures PBR (Albedo, Normal, Roughness, etc.) pour un rendu réaliste

## Où trouver des modèles

1. **Sketchfab** (https://sketchfab.com) - Recherchez "human heart 3d model"
2. **TurboSquid** (https://www.turbosquid.com) - Modèles médicaux professionnels
3. **CGTrader** (https://www.cgtrader.com) - Modèles anatomiques
4. **Free3D** (https://free3d.com) - Modèles gratuits

## Installation

1. Téléchargez un modèle GLTF/GLB
2. Placez-le dans ce dossier (`public/models/`)
3. Utilisez le chemin dans le composant : `/models/nom-du-fichier.glb`

## Exemple d'utilisation

```tsx
<RealisticHeartModel
  modelPath="/models/heart.glb"
  heartRate={72}
  bloodPressure={{ systolic: 128, diastolic: 82 }}
  riskZones={[
    { name: "Valve aortique", position: [-0.3, 1.0, -0.1], riskLevel: 75, color: "#fbbf24" }
  ]}
/>
```

## Préchargement (optionnel)

Pour précharger un modèle et améliorer les performances :

```tsx
import { useGLTF } from '@react-three/drei'

// Dans votre composant
useGLTF.preload('/models/heart.glb')
```

