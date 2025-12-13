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

interface RealisticHeartModelProps {
  heartRate?: number
  bloodPressure?: { systolic: number; diastolic: number }
  riskZones?: RiskZone[]
  modelPath?: string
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
  const gltf = useGLTF(modelPath)

  useFrame((state) => {
    if (heartRef.current) {
      heartRef.current.rotation.y += rotation * 0.01
      const beatScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.05
      heartRef.current.scale.set(beatScale, beatScale, beatScale)
    }
  })

  return (
    <group ref={heartRef} position={[0, 0, 0]}>
      <primitive object={gltf.scene} />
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

  useFrame((state) => {
    if (heartRef.current) {
      heartRef.current.rotation.y += rotation * 0.01
      const beatScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.05
      heartRef.current.scale.set(beatScale, beatScale, beatScale)
    }
  })

  return (
    <group ref={heartRef} position={[0, 0, 0]}>
      <ProceduralHeart riskZones={riskZones} />
    </group>
  )
}

// Composant pour un cœur procédural réaliste
function ProceduralHeart({ riskZones }: { riskZones: RiskZone[] }) {
  const heartTissueColor = "#8b1a1a"
  const heartTissueColorLight = "#a01a1a"
  const heartTissueColorDark = "#6b1414"

  return (
    <>
      {/* Main heart body - Centré */}
      <group position={[0, 0, 0]} scale={[0.8, 0.8, 0.8]}>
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

      {/* Major vessels - Même scale que le cœur */}
      <group scale={[0.8, 0.8, 0.8]}>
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

        {/* Superior vena cava - Veine en bleu */}
        <mesh position={[0.7, 2.0, 0.3]} rotation={[0.15, 0, -0.2]} castShadow>
          <cylinderGeometry args={[0.30, 0.32, 1.5, 28]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.4} metalness={0.2} />
        </mesh>
      </group>

      {/* Coronary arteries - highly visible - Même scale */}
      <group scale={[0.8, 0.8, 0.8]}>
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

// Composant principal - SIMPLIFIÉ pour fonctionner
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
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const animationSpeed = (heartRate / 60) * 2 * Math.PI

  if (!isMounted) {
    return (
      <div className="space-y-4">
        <div className="relative aspect-square bg-black rounded-lg overflow-hidden flex items-center justify-center">
          <div className="text-muted-foreground">Chargement du modèle 3D...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2 h-full flex flex-col">
      <div className="relative w-full flex-1 bg-black rounded-lg overflow-hidden min-h-[400px]">
        <Canvas 
          shadows 
          camera={{ position: [0, 0.3, 5.5], fov: 55 }} 
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }}
        >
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
          <OrbitControls 
            enableZoom={true} 
            enablePan={false} 
            minDistance={3} 
            maxDistance={15} 
            enableDamping 
            dampingFactor={0.05}
            enableRotate={true}
          />
        </Canvas>

        {/* Overlay data indicators - pointer-events-none pour ne pas bloquer le zoom */}
        <div className="absolute top-4 left-4 space-y-2 pointer-events-none z-0">
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-primary text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
            FC: {heartRate.toFixed(0)} BPM
          </Badge>
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-warning text-warning">
            PA: {bloodPressure.systolic}/{bloodPressure.diastolic} mmHg
          </Badge>
        </div>

        {/* Risk indicators - pointer-events-none pour ne pas bloquer le zoom */}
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

      {/* Controls - Masqués pour économiser l'espace */}
      {/* <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
          <RotateCw className="w-4 h-4" />
        </Button>
        <div className="flex-1 px-2">
          <Slider value={[rotation * 50]} max={100} step={1} className="w-full" onValueChange={(val) => setRotation(val[0] / 50)} />
        </div>
      </div> */}

      {/* Real-time metrics - Compact */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Débit Cardiaque</p>
          <p className="text-sm font-semibold text-white">
            5.2 <span className="text-xs text-cyan-400/70">L/min</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Fraction d'Éjection</p>
          <p className="text-sm font-semibold text-green-400">
            58<span className="text-xs text-cyan-400/70">%</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Volume Télédiastolique</p>
          <p className="text-sm font-semibold text-white">
            142<span className="text-xs text-cyan-400/70">mL</span>
          </p>
        </div>
      </div>
    </div>
  )
}

