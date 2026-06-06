"use client"

import { useRef, useState, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import {
  OrbitControls,
  PerspectiveCamera,
  useGLTF,
} from "@react-three/drei"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { RotateCw, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import * as THREE from "three"

// Types pour les données de risque
interface RiskZone {
  name: string
  position: [number, number, number]
  riskLevel: number // 0-100
  color: string
}

interface RealisticHeartModelProps {
  heartRate?: number
  bloodPressure?: { systolic: number; diastolic: number }
  riskZones?: RiskZone[]
  modelPath?: string // Chemin vers le modèle GLTF/GLB
}

// Composant pour charger un modèle GLTF/GLB
function GLTFHeartModel({
  modelPath,
  riskZones,
  rotation,
  animationSpeed,
}: {
  modelPath: string
  riskZones: RiskZone[]
  rotation: number
  animationSpeed: number
}) {
  const heartRef = useRef<THREE.Group>(null)
  // useGLTF doit être appelé de manière inconditionnelle (pas dans un if)
  const gltf = useGLTF(modelPath)

  // Animation du battement cardiaque
  useFrame((state) => {
    if (heartRef.current) {
      heartRef.current.rotation.y += rotation * 0.01
      const beatScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.05 // 5% de pulsation
      heartRef.current.scale.set(beatScale, beatScale, beatScale)
    }
  })

  // Appliquer les zones de risque aux matériaux du modèle
  useFrame(() => {
    if (gltf.scene) {
      gltf.scene.traverse((child: any) => {
        if (child.isMesh) {
          // Trouver la zone de risque correspondante
          const riskZone = riskZones.find((zone) => {
            const distance = Math.sqrt(
              Math.pow(child.position.x - zone.position[0], 2) +
                Math.pow(child.position.y - zone.position[1], 2) +
                Math.pow(child.position.z - zone.position[2], 2)
            )
            return distance < 0.5 // Rayon de détection
          })

          if (riskZone && child.material) {
            // Modifier la couleur en fonction du niveau de risque
            const intensity = riskZone.riskLevel / 100
            const baseColor = new THREE.Color(riskZone.color)
            child.material.color.lerp(baseColor, intensity * 0.5)
            child.material.emissive = baseColor.clone().multiplyScalar(intensity * 0.3)
            child.material.emissiveIntensity = intensity * 0.5
          }
        }
      })
    }
  })

  return (
    <group ref={heartRef} position={[0, 0, 0]}>
      <primitive object={gltf.scene} />
      {/* Ajouter des marqueurs de risque */}
      {riskZones.map((zone, index) => (
        <RiskMarker key={index} position={zone.position} riskLevel={zone.riskLevel} color={zone.color} />
      ))}
    </group>
  )
}

// Composant procédural avec animation
function ProceduralHeartWithAnimation({
  riskZones,
  rotation,
  animationSpeed,
}: {
  riskZones: RiskZone[]
  rotation: number
  animationSpeed: number
}) {
  const heartRef = useRef<THREE.Group>(null)

  // Animation du battement cardiaque
  useFrame((state) => {
    if (heartRef.current) {
      heartRef.current.rotation.y += rotation * 0.01
      const beatScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.05 // 5% de pulsation
      heartRef.current.scale.set(beatScale, beatScale, beatScale)
    }
  })

  return (
    <group ref={heartRef} position={[0, 0, 0]}>
      <ProceduralHeart riskZones={riskZones} />
    </group>
  )
}

// Composant pour un cœur procédural réaliste (fallback)
function ProceduralHeart({ riskZones }: { riskZones: RiskZone[] }) {
  const heartTissueColor = "#8b1a1a"
  const heartTissueColorLight = "#a01a1a"
  const heartTissueColorDark = "#6b1414"

  return (
    <>
      {/* Main heart body */}
      <group>
        {/* Left ventricle */}
        <mesh position={[-0.4, -0.2, 0]} castShadow receiveShadow rotation={[0, 0, -0.1]} scale={[1.2, 1.8, 1.0]}>
          <sphereGeometry args={[1, 40, 40]} />
          <meshStandardMaterial
            color={heartTissueColor}
            roughness={0.6}
            metalness={0.1}
            emissive={heartTissueColorDark}
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Right ventricle */}
        <mesh position={[0.3, -0.1, 0.5]} castShadow receiveShadow rotation={[0, 0.2, 0.1]} scale={[0.9, 1.4, 0.7]}>
          <sphereGeometry args={[1, 40, 40]} />
          <meshStandardMaterial
            color={heartTissueColorLight}
            roughness={0.6}
            metalness={0.1}
            emissive={heartTissueColorDark}
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Left atrium */}
        <mesh position={[-0.5, 1.1, -0.2]} castShadow receiveShadow rotation={[0.2, 0, -0.1]} scale={[0.8, 0.9, 0.7]}>
          <sphereGeometry args={[1, 36, 36]} />
          <meshStandardMaterial
            color={heartTissueColor}
            roughness={0.6}
            metalness={0.1}
            emissive={heartTissueColorDark}
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Right atrium */}
        <mesh position={[0.6, 1.2, 0.2]} castShadow receiveShadow rotation={[0.15, -0.1, 0.1]} scale={[0.75, 0.85, 0.65]}>
          <sphereGeometry args={[1, 36, 36]} />
          <meshStandardMaterial
            color={heartTissueColorLight}
            roughness={0.6}
            metalness={0.1}
            emissive={heartTissueColorDark}
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Heart apex */}
        <mesh position={[-0.3, -1.7, 0.05]} rotation={[0, 0, 0.2]} castShadow receiveShadow scale={[1, 1.2, 0.9]}>
          <coneGeometry args={[0.85, 1.5, 36]} />
          <meshStandardMaterial
            color={heartTissueColor}
            roughness={0.65}
            metalness={0.1}
            emissive={heartTissueColorDark}
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Major vessels */}
      <group>
        {/* Aorta */}
        <mesh position={[-0.4, 1.2, -0.1]} rotation={[0.1, 0, 0.25]} castShadow>
          <cylinderGeometry args={[0.38, 0.40, 1.4, 32]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
        </mesh>

        {/* Aortic arch */}
        <mesh position={[0.3, 2.3, -0.2]} rotation={[0.2, 0.3, 1.1]} castShadow>
          <torusGeometry args={[0.75, 0.35, 24, 48, Math.PI]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
        </mesh>

        {/* Pulmonary artery */}
        <mesh position={[0.6, 1.4, 0.7]} rotation={[0.15, 0.25, -0.25]} castShadow>
          <cylinderGeometry args={[0.32, 0.35, 1.3, 28]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
        </mesh>

        {/* Superior vena cava */}
        <mesh position={[0.7, 2.0, 0.3]} rotation={[0.15, 0, -0.2]} castShadow>
          <cylinderGeometry args={[0.30, 0.32, 1.5, 28]} />
          <meshStandardMaterial color="#6b1a1a" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>

      {/* Coronary arteries - highly visible */}
      <group>
        <mesh position={[-0.4, -0.1, 1.1]} rotation={[0.15, 0.25, 0]}>
          <cylinderGeometry args={[0.10, 0.09, 1.8, 20]} />
          <meshStandardMaterial color="#dc2626" emissive="#b91c1c" emissiveIntensity={0.6} metalness={0.4} roughness={0.15} />
        </mesh>
        <mesh position={[0.4, -0.2, 1.05]} rotation={[0.1, -0.3, 0]}>
          <cylinderGeometry args={[0.10, 0.09, 1.6, 20]} />
          <meshStandardMaterial color="#dc2626" emissive="#b91c1c" emissiveIntensity={0.6} metalness={0.4} roughness={0.15} />
        </mesh>
      </group>

      {/* Risk zone markers */}
      {riskZones.map((zone, index) => (
        <RiskMarker key={index} position={zone.position} riskLevel={zone.riskLevel} color={zone.color} />
      ))}
    </>
  )
}

// Marqueur de zone de risque
function RiskMarker({
  position,
  riskLevel,
  color,
}: {
  position: [number, number, number]
  riskLevel: number
  color: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.MeshBasicMaterial>(null)

  useFrame((state) => {
    if (meshRef.current && materialRef.current) {
      const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 3) * 0.2
      meshRef.current.scale.setScalar(pulse)
      const intensity = riskLevel / 100
      if (materialRef.current instanceof THREE.MeshBasicMaterial) {
        materialRef.current.opacity = 0.3 + intensity * 0.4
      }
    }
  })

  const intensity = riskLevel / 100
  const baseOpacity = 0.3 + intensity * 0.4

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.25, 16, 16]} />
      <meshBasicMaterial ref={materialRef} color={color} transparent opacity={baseOpacity} />
    </mesh>
  )
}

// Composant principal
export function RealisticHeartModel({
  heartRate = 72,
  bloodPressure = { systolic: 128, diastolic: 82 },
  riskZones = [
    { name: "Valve aortique", position: [-0.3, 1.0, -0.1] as [number, number, number], riskLevel: 75, color: "#fbbf24" },
    { name: "Pression élevée", position: [0.6, 0.2, 0.8] as [number, number, number], riskLevel: 60, color: "#f97316" },
  ],
  modelPath,
}: RealisticHeartModelProps) {
  const [rotation, setRotation] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)

  const animationSpeed = (heartRate / 60) * 2 * Math.PI

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-[linear-gradient(180deg,#f8fdff,#e2f3f7)]">
        <Canvas shadows gl={{ antialias: true, alpha: true }}>
          <color attach="background" args={["#f4fbfd"]} />
          <Suspense fallback={null}>
            {/* Éclairage */}
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow color="#ffffff" />
            <directionalLight position={[-3, 4, -3]} intensity={0.6} color="#ffffff" />
            <pointLight position={[0, 2, 4]} intensity={0.8} color="#ffffff" />
            <spotLight position={[0, 10, 0]} angle={0.4} penumbra={1} intensity={1.5} castShadow />

            {/* Modèle du cœur */}
            {modelPath ? (
              <Suspense fallback={<ProceduralHeartWithAnimation riskZones={riskZones} rotation={isPlaying ? rotation : 0} animationSpeed={animationSpeed} />}>
                <GLTFHeartModel modelPath={modelPath} riskZones={riskZones} rotation={isPlaying ? rotation : 0} animationSpeed={animationSpeed} />
              </Suspense>
            ) : (
              <ProceduralHeartWithAnimation riskZones={riskZones} rotation={isPlaying ? rotation : 0} animationSpeed={animationSpeed} />
            )}

            {/* Contrôles orbitaux */}
            <OrbitControls enableZoom={true} enablePan={false} minDistance={4} maxDistance={12} enableDamping dampingFactor={0.05} />
          </Suspense>
        </Canvas>

        {/* Overlay data indicators */}
        <div className="absolute top-4 left-4 space-y-2 pointer-events-none z-10">
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-primary text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
            FC: {heartRate.toFixed(0)} BPM
          </Badge>
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-warning text-warning">
            PA: {bloodPressure.systolic}/{bloodPressure.diastolic} mmHg
          </Badge>
        </div>

        {/* Risk indicators */}
        <div className="absolute top-4 right-4 space-y-2 pointer-events-none z-10">
          {riskZones.map((zone, index) => (
            <Badge
              key={index}
              variant="outline"
              className="bg-destructive/20 backdrop-blur-sm border-destructive text-destructive"
            >
              {zone.name}: {zone.riskLevel}%
            </Badge>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
          <RotateCw className="w-4 h-4" />
        </Button>
        <div className="flex-1 px-2">
          <Slider value={[rotation * 50]} max={100} step={1} className="w-full" onValueChange={(val) => setRotation(val[0] / 50)} />
        </div>
      </div>

      {/* Real-time metrics */}
      <div className="grid grid-cols-3 gap-4 pt-2">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Débit Cardiaque</p>
          <p className="text-lg font-semibold text-foreground">
            5.2 <span className="text-xs text-muted-foreground">L/min</span>
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Fraction d'Éjection</p>
          <p className="text-lg font-semibold text-success">
            58<span className="text-xs text-muted-foreground">%</span>
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Volume Télédiastolique</p>
          <p className="text-lg font-semibold text-foreground">
            142<span className="text-xs text-muted-foreground">mL</span>
          </p>
        </div>
      </div>
    </div>
  )
}

// Note: Pour précharger un modèle GLTF, utilisez:
// useGLTF.preload('/models/heart.glb')
// dans un composant séparé ou dans le composant parent
