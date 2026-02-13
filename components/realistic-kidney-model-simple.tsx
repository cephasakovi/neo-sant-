"use client"

import { useRef, useState, Suspense, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, useGLTF } from "@react-three/drei"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { RotateCw, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import * as THREE from "three"

// Types pour les données de risque
interface RiskZone {
  name: string
  position: [number, number, number]
  riskLevel: number
  color: string
}

interface RealisticKidneyModelProps {
  gfr?: number // Débit de filtration glomérulaire (eGFR)
  creatinine?: number // Créatinine sérique
  riskZones?: RiskZone[]
  modelPath?: string
}

// Composant pour charger un modèle GLTF/GLB
function GLTFKidneyModel({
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
  const kidneyRef = useRef<THREE.Group>(null)
  const gltf = useGLTF(modelPath)

  useFrame((state) => {
    if (kidneyRef.current) {
      kidneyRef.current.rotation.y += rotation * 0.01
      const pulseScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.02
      kidneyRef.current.scale.set(pulseScale, pulseScale, pulseScale)
    }
  })

  return (
    <group ref={kidneyRef} position={[0, 0, 0]}>
      <primitive object={gltf.scene} />
      {riskZones.map((zone, index) => (
        <RiskMarker key={index} position={zone.position} riskLevel={zone.riskLevel} color={zone.color} />
      ))}
    </group>
  )
}

// Composant procédural avec animation
function ProceduralKidneyWithAnimation({
  riskZones,
  rotation,
  animationSpeed,
}: {
  riskZones: RiskZone[]
  rotation: number
  animationSpeed: number
}) {
  const kidneyRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (kidneyRef.current) {
      kidneyRef.current.rotation.y += rotation * 0.01
      const pulseScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.02
      kidneyRef.current.scale.set(pulseScale, pulseScale, pulseScale)
    }
  })

  return (
    <group ref={kidneyRef} position={[0, 0, 0]}>
      <ProceduralKidneys riskZones={riskZones} />
    </group>
  )
}

// Composant pour des reins procéduraux réalistes
function ProceduralKidneys({ riskZones }: { riskZones: RiskZone[] }) {
  const kidneyColor = "#c0845c" // Couleur beige/brun des reins
  const kidneyColorLight = "#d4a574"
  const kidneyColorDark = "#9d6b47"
  const medullaColor = "#8b5a3c" // Médulla plus foncée

  return (
    <>
      {/* Groupe principal - Deux reins */}
      <group position={[0, 0, 0]} scale={[1.0, 1.0, 1.0]}>
        {/* Rein Gauche */}
        <group position={[-1.2, 0, 0]}>
          {/* Corps principal du rein gauche (forme de haricot) */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow rotation={[0, 0.2, 0]}>
            <torusKnotGeometry args={[0.8, 0.3, 100, 16, 2, 3]} />
            <meshStandardMaterial
              color={kidneyColor}
              roughness={0.7}
              metalness={0.1}
              emissive={kidneyColorDark}
              emissiveIntensity={0.1}
            />
          </mesh>

          {/* Médulla (partie interne) - Rein gauche */}
          <mesh position={[0.1, 0, 0.2]} castShadow rotation={[0, 0.2, 0]} scale={[0.6, 0.6, 0.6]}>
            <torusKnotGeometry args={[0.7, 0.25, 80, 14, 2, 3]} />
            <meshStandardMaterial
              color={medullaColor}
              roughness={0.8}
              metalness={0.05}
              emissive={kidneyColorDark}
              emissiveIntensity={0.15}
            />
          </mesh>

          {/* Hile rénal (point d'entrée des vaisseaux) - Rein gauche */}
          <mesh position={[0.3, 0, 0.4]} rotation={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.2, 0.3, 16]} />
            <meshStandardMaterial color="#6b4423" roughness={0.6} metalness={0.2} />
          </mesh>
        </group>

        {/* Rein Droit */}
        <group position={[1.2, 0, 0]}>
          {/* Corps principal du rein droit (forme de haricot) */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow rotation={[0, -0.2, 0]}>
            <torusKnotGeometry args={[0.8, 0.3, 100, 16, 2, 3]} />
            <meshStandardMaterial
              color={kidneyColor}
              roughness={0.7}
              metalness={0.1}
              emissive={kidneyColorDark}
              emissiveIntensity={0.1}
            />
          </mesh>

          {/* Médulla (partie interne) - Rein droit */}
          <mesh position={[-0.1, 0, 0.2]} castShadow rotation={[0, -0.2, 0]} scale={[0.6, 0.6, 0.6]}>
            <torusKnotGeometry args={[0.7, 0.25, 80, 14, 2, 3]} />
            <meshStandardMaterial
              color={medullaColor}
              roughness={0.8}
              metalness={0.05}
              emissive={kidneyColorDark}
              emissiveIntensity={0.15}
            />
          </mesh>

          {/* Hile rénal (point d'entrée des vaisseaux) - Rein droit */}
          <mesh position={[-0.3, 0, 0.4]} rotation={[0, -0.2, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.2, 0.3, 16]} />
            <meshStandardMaterial color="#6b4423" roughness={0.6} metalness={0.2} />
          </mesh>
        </group>
      </group>

      {/* Vaisseaux sanguins - Artères rénales */}
      <group scale={[1.0, 1.0, 1.0]}>
        {/* Artère rénale gauche */}
        <mesh position={[-1.2, 0.8, 0]} rotation={[-0.3, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.15, 1.2, 20]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
        </mesh>

        {/* Artère rénale droite */}
        <mesh position={[1.2, 0.8, 0]} rotation={[-0.3, -0.2, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.15, 1.2, 20]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.3} />
        </mesh>

        {/* Veines rénales */}
        <mesh position={[-1.2, -0.8, 0]} rotation={[0.3, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.12, 1.0, 20]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.4} metalness={0.2} />
        </mesh>

        <mesh position={[1.2, -0.8, 0]} rotation={[0.3, -0.2, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.12, 1.0, 20]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>

      {/* Urètres */}
      <group scale={[1.0, 1.0, 1.0]}>
        {/* Urètre gauche */}
        <mesh position={[-1.2, -1.0, 0.3]} rotation={[0.4, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 1.5, 16]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.5} metalness={0.1} />
        </mesh>

        {/* Urètre droit */}
        <mesh position={[1.2, -1.0, 0.3]} rotation={[0.4, -0.2, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.1, 1.5, 16]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.5} metalness={0.1} />
        </mesh>
      </group>

      {/* Glomérules (petites structures de filtration) - visibles comme points lumineux */}
      <group scale={[1.0, 1.0, 1.0]}>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2
          const radius = 0.6
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          const z = (Math.random() - 0.5) * 0.4
          return (
            <mesh key={`left-${i}`} position={[-1.2 + x * 0.3, y * 0.3, z]} castShadow>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshStandardMaterial
                color="#ef4444"
                emissive="#dc2626"
                emissiveIntensity={0.8}
                metalness={0.5}
                roughness={0.2}
              />
            </mesh>
          )
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2
          const radius = 0.6
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          const z = (Math.random() - 0.5) * 0.4
          return (
            <mesh key={`right-${i}`} position={[1.2 + x * 0.3, y * 0.3, z]} castShadow>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshStandardMaterial
                color="#ef4444"
                emissive="#dc2626"
                emissiveIntensity={0.8}
                metalness={0.5}
                roughness={0.2}
              />
            </mesh>
          )
        })}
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
export function RealisticKidneyModel({
  gfr = 85,
  creatinine = 1.2,
  riskZones = [
    { name: "Glomérules", position: [-1.2, 0.3, 0.2] as [number, number, number], riskLevel: 65, color: "#fbbf24" },
    { name: "Filtration", position: [1.2, 0.3, 0.2] as [number, number, number], riskLevel: 55, color: "#f97316" },
  ],
  modelPath,
}: RealisticKidneyModelProps) {
  const [rotation, setRotation] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Animation basée sur le débit de filtration (plus lent que le cœur)
  const animationSpeed = (gfr / 60) * 0.5 * Math.PI

  if (!isMounted) {
    return (
      <div className="space-y-4">
        <div className="relative aspect-square bg-black rounded-lg overflow-hidden flex items-center justify-center">
          <div className="text-muted-foreground">Chargement du modèle 3D...</div>
        </div>
      </div>
    )
  }

  // Déterminer le stade de maladie rénale chronique (CKD)
  const getCKDStage = (gfr: number) => {
    if (gfr >= 90) return { stage: "G1", label: "Normal", color: "#10b981" }
    if (gfr >= 60) return { stage: "G2", label: "Léger", color: "#3b82f6" }
    if (gfr >= 45) return { stage: "G3a", label: "Modéré A", color: "#fbbf24" }
    if (gfr >= 30) return { stage: "G3b", label: "Modéré B", color: "#f97316" }
    if (gfr >= 15) return { stage: "G4", label: "Sévère", color: "#ef4444" }
    return { stage: "G5", label: "Insuffisance", color: "#dc2626" }
  }

  const ckdStage = getCKDStage(gfr)

  return (
    <div className="space-y-2 h-full flex flex-col">
      <div className="relative w-full flex-1 bg-black rounded-lg overflow-hidden min-h-[400px]">
        <Canvas
          shadows
          camera={{ position: [0, 0.5, 6], fov: 55 }}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }}
        >
          {/* Éclairage */}
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow color="#ffffff" />
          <directionalLight position={[-3, 4, -3]} intensity={0.6} color="#ffffff" />
          <pointLight position={[0, 2, 4]} intensity={0.8} color="#ffffff" />
          <spotLight position={[0, 10, 0]} angle={0.4} penumbra={1} intensity={1.5} castShadow />

          {/* Modèle des reins */}
          {modelPath ? (
            <Suspense
              fallback={
                <ProceduralKidneyWithAnimation
                  riskZones={riskZones}
                  rotation={isPlaying ? rotation : 0}
                  animationSpeed={animationSpeed}
                />
              }
            >
              <GLTFKidneyModel
                modelPath={modelPath}
                riskZones={riskZones}
                rotation={isPlaying ? rotation : 0}
                animationSpeed={animationSpeed}
              />
            </Suspense>
          ) : (
            <ProceduralKidneyWithAnimation
              riskZones={riskZones}
              rotation={isPlaying ? rotation : 0}
              animationSpeed={animationSpeed}
            />
          )}

          {/* Contrôles orbitaux */}
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minDistance={4}
            maxDistance={15}
            enableDamping
            dampingFactor={0.05}
            enableRotate={true}
          />
        </Canvas>

        {/* Overlay data indicators */}
        <div className="absolute top-4 left-4 space-y-2 pointer-events-none z-0">
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-primary text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
            eGFR: {gfr.toFixed(1)} mL/min/1.73m²
          </Badge>
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-warning text-warning">
            Créatinine: {creatinine.toFixed(2)} mg/dL
          </Badge>
          <Badge
            variant="outline"
            className="bg-card/80 backdrop-blur-sm"
            style={{ borderColor: ckdStage.color, color: ckdStage.color }}
          >
            Stade CKD: {ckdStage.stage} ({ckdStage.label})
          </Badge>
        </div>

        {/* Risk indicators */}
        <div className="absolute top-4 right-4 space-y-2 pointer-events-none z-0">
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

      {/* Real-time metrics - Compact */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Débit de Filtration</p>
          <p className="text-sm font-semibold text-white">
            {gfr.toFixed(1)} <span className="text-xs text-cyan-400/70">mL/min</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Protéinurie</p>
          <p className="text-sm font-semibold text-green-400">
            0.15<span className="text-xs text-cyan-400/70">g/24h</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Volume Urinaire</p>
          <p className="text-sm font-semibold text-white">
            1.8<span className="text-xs text-cyan-400/70">L/jour</span>
          </p>
        </div>
      </div>
    </div>
  )
}









