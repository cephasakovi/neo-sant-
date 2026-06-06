"use client"

import { useRef, useState, Suspense, useEffect, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, useGLTF } from "@react-three/drei"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Activity, Database, Layers3, Play, RotateCw, Pause, TrendingDown, TrendingUp, Minus, Brain } from "lucide-react"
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
  treatmentDose?: number
}

const renalPipelineStages = [
  {
    title: "Imagerie rénale",
    detail: "Echo/Scanner -> DICOM",
    icon: Database,
  },
  {
    title: "Segmentation IA",
    detail: "Cortex + glomérules",
    icon: Activity,
  },
  {
    title: "Modèle filtration",
    detail: "DFG, protéinurie, tubules",
    icon: Layers3,
  },
]

const statusBadgeClass =
  "min-h-8 max-w-full justify-start rounded-md border bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-none whitespace-normal"

function createOrganicTexture(palette: string[], options: { fiber?: boolean; speckles?: number } = {}) {
  const size = 256
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext("2d")

  if (!context) {
    return new THREE.CanvasTexture(canvas)
  }

  const gradient = context.createLinearGradient(0, 0, size, size)
  palette.forEach((color, index) => {
    gradient.addColorStop(index / Math.max(palette.length - 1, 1), color)
  })
  context.fillStyle = gradient
  context.fillRect(0, 0, size, size)

  if (options.fiber) {
    for (let i = 0; i < 160; i += 1) {
      const y = Math.random() * size
      context.beginPath()
      context.moveTo(0, y)
      for (let x = 0; x <= size; x += 12) {
        context.lineTo(x, y + Math.sin(x * 0.035 + i) * (4 + Math.random() * 8))
      }
      context.strokeStyle = "rgba(255, 188, 160, 0.12)"
      context.lineWidth = 0.6 + Math.random()
      context.stroke()
    }
  }

  for (let i = 0; i < (options.speckles ?? 1000); i += 1) {
    context.beginPath()
    context.arc(Math.random() * size, Math.random() * size, Math.random() * 2.2, 0, Math.PI * 2)
    context.fillStyle = Math.random() > 0.45 ? "rgba(70, 18, 14, 0.18)" : "rgba(255, 178, 144, 0.14)"
    context.fill()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2, 2)
  texture.anisotropy = 8
  texture.needsUpdate = true

  return texture
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

const NECROSIS_COLOR = new THREE.Color("#050304")
const VITAL_COLOR = new THREE.Color("#ff8f7e")

// Transforme une couleur de tissu selon le pronostic de la prédiction.
// prognosis < 0 -> le rein se dégrade et tend vers le noir.
// prognosis > 0 -> le rein s'éclaircit et reprend une teinte saine.
function applyPrognosis(baseHex: string, prognosis: number) {
  const color = new THREE.Color(baseHex)
  if (prognosis < 0) {
    color.lerp(NECROSIS_COLOR, clamp(-prognosis * 0.95, 0, 0.95))
  } else if (prognosis > 0) {
    color.lerp(VITAL_COLOR, clamp(prognosis * 0.6, 0, 0.6))
  }
  return color
}

function useKidneyTextures() {
  return useMemo(() => {
    const cortex = createOrganicTexture(["#4f0b0d", "#8f1117", "#c91c22", "#f06b5b"], {
      fiber: true,
      speckles: 1600,
    })
    const bump = createOrganicTexture(["#303030", "#777777", "#d0d0d0"], {
      fiber: true,
      speckles: 1800,
    })
    return { bump, cortex }
  }, [])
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
  prognosis,
}: {
  riskZones: RiskZone[]
  rotation: number
  animationSpeed: number
  prognosis: number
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
      <ProceduralKidneys riskZones={riskZones} prognosis={prognosis} />
    </group>
  )
}

// Composant pour des reins procéduraux réalistes
function ProceduralKidneys({ riskZones, prognosis = 0 }: { riskZones: RiskZone[]; prognosis?: number }) {
  const textures = useKidneyTextures()

  return (
    <>
      <group scale={[1.02, 1.02, 1.02]} position={[0, -0.08, 0]}>
        <KidneyOrgan side="left" position={[-1.08, 0.0, 0]} textures={textures} prognosis={prognosis} />
        <KidneyOrgan side="right" position={[1.08, -0.02, 0]} textures={textures} prognosis={prognosis} />
        <RenalVascularTree />
      </group>

      {/* Risk zone markers */}
      {riskZones.map((zone, index) => (
        <RiskMarker key={index} position={zone.position} riskLevel={zone.riskLevel} color={zone.color} />
      ))}
    </>
  )
}

function CurvedTube({
  color,
  emissive,
  opacity = 1,
  points,
  radius,
  radialSegments = 12,
  segments = 48,
}: {
  color: string
  emissive: string
  opacity?: number
  points: [number, number, number][]
  radius: number
  radialSegments?: number
  segments?: number
}) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point))), [points])

  return (
    <mesh castShadow receiveShadow>
      <tubeGeometry args={[curve, segments, radius, radialSegments, false]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.22}
        metalness={0.08}
        opacity={opacity}
        roughness={0.32}
        transparent={opacity < 1}
      />
    </mesh>
  )
}

function KidneyOrgan({
  position,
  side,
  textures,
  prognosis = 0,
}: {
  position: [number, number, number]
  side: "left" | "right"
  textures: ReturnType<typeof useKidneyTextures>
  prognosis?: number
}) {
  const direction = side === "left" ? 1 : -1

  return (
    <group position={position} rotation={[0.03, direction * 0.16, direction * 0.08]}>
      <mesh castShadow receiveShadow position={[-direction * 0.08, 0, 0]} scale={[0.5, 1.02, 0.32]}>
        <sphereGeometry args={[1, 72, 48]} />
        <KidneyMaterial textures={textures} prognosis={prognosis} />
      </mesh>

      <mesh castShadow receiveShadow position={[-direction * 0.18, 0.45, 0.02]} rotation={[0, 0, -direction * 0.14]} scale={[0.46, 0.48, 0.3]}>
        <sphereGeometry args={[1, 56, 36]} />
        <KidneyMaterial textures={textures} prognosis={prognosis} />
      </mesh>

      <mesh castShadow receiveShadow position={[-direction * 0.12, -0.5, 0.0]} rotation={[0, 0, direction * 0.1]} scale={[0.42, 0.52, 0.29]}>
        <sphereGeometry args={[1, 56, 36]} />
        <KidneyMaterial textures={textures} prognosis={prognosis} />
      </mesh>

      <mesh castShadow receiveShadow position={[direction * 0.16, -0.08, 0.01]} rotation={[0, 0, direction * 0.08]} scale={[0.22, 0.68, 0.24]}>
        <sphereGeometry args={[1, 44, 30]} />
        <KidneyMaterial textures={textures} prognosis={prognosis} />
      </mesh>

      <mesh position={[direction * 0.3, 0.02, 0.24]} rotation={[0, direction * 0.18, 0]} scale={[0.2, 0.46, 0.085]}>
        <sphereGeometry args={[1, 32, 22]} />
        <meshStandardMaterial color="#4a080b" roughness={0.7} metalness={0.02} />
      </mesh>

      <mesh position={[direction * 0.35, 0.02, 0.34]} rotation={[Math.PI / 2, 0, direction * 0.14]}>
        <torusGeometry args={[0.17, 0.02, 12, 44]} />
        <meshStandardMaterial color="#f5c04a" emissive="#8a5a00" emissiveIntensity={0.12} roughness={0.34} metalness={0.05} />
      </mesh>

      <mesh position={[direction * 0.29, 0.02, 0.37]} rotation={[Math.PI / 2, 0, direction * 0.12]} scale={[0.72, 1, 1]}>
        <torusGeometry args={[0.28, 0.01, 10, 52, Math.PI * 1.15]} />
        <meshBasicMaterial color="#2f0608" transparent opacity={0.56} depthWrite={false} />
      </mesh>

      <mesh position={[-direction * 0.08, 1.02, 0.02]} rotation={[0.08, 0, direction * 0.18]} scale={[0.28, 0.12, 0.09]} castShadow>
        <sphereGeometry args={[1, 28, 18]} />
        <meshPhysicalMaterial color="#d49a46" roughness={0.7} metalness={0.02} clearcoat={0.14} emissive="#5a3513" emissiveIntensity={0.03} />
      </mesh>

      <mesh position={[-direction * 0.22, 0.44, 0.34]} rotation={[0.22, direction * 0.12, direction * 0.22]} scale={[0.2, 0.42, 0.012]}>
        <sphereGeometry args={[1, 24, 14]} />
        <meshBasicMaterial color="#ffd8d6" transparent opacity={0.36} depthWrite={false} />
      </mesh>

      <mesh position={[-direction * 0.12, -0.58, 0.33]} rotation={[-0.18, direction * 0.08, -direction * 0.18]} scale={[0.13, 0.32, 0.01]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshBasicMaterial color="#ffd8d6" transparent opacity={0.16} depthWrite={false} />
      </mesh>

      <CurvedTube
        points={[
          [direction * 0.2, 0.5, 0.34],
          [direction * 0.05, 0.18, 0.36],
          [direction * 0.12, -0.16, 0.34],
          [direction * 0.02, -0.54, 0.28],
        ]}
        radius={0.01}
        color="#642018"
        emissive="#2d0908"
        opacity={0.7}
        radialSegments={6}
        segments={30}
      />

      <KidneySurfaceBranches direction={direction} />
    </group>
  )
}

function KidneyMaterial({
  textures,
  prognosis = 0,
}: {
  textures: ReturnType<typeof useKidneyTextures>
  prognosis?: number
}) {
  const tissueColor = applyPrognosis("#b71219", prognosis)
  const necrosis = Math.max(0, -prognosis)
  const vitalEmissive = prognosis < 0 ? 0.08 * (1 + prognosis) : 0.08 * (1 + prognosis * 2.4)

  return (
    <meshPhysicalMaterial
      color={tissueColor}
      map={textures.cortex}
      bumpMap={textures.bump}
      bumpScale={0.028}
      displacementMap={textures.bump}
      displacementScale={0.004}
      roughness={clamp(0.24 + necrosis * 0.5, 0, 1)}
      metalness={0.04}
      clearcoat={clamp(0.88 - necrosis * 0.8, 0, 1)}
      clearcoatRoughness={0.12}
      sheen={clamp(0.8 - necrosis * 0.7, 0, 1)}
      sheenColor="#ffb4a8"
      emissive="#4a0508"
      emissiveIntensity={clamp(vitalEmissive, 0, 1)}
    />
  )
}

function KidneySurfaceBranches({ direction }: { direction: number }) {
  const blueBranches = [
    [
      [direction * 0.38, 0.12, 0.42],
      [direction * 0.08, 0.28, 0.48],
      [-direction * 0.22, 0.46, 0.46],
      [-direction * 0.42, 0.62, 0.36],
    ],
    [
      [direction * 0.38, 0.02, 0.42],
      [direction * 0.06, -0.14, 0.48],
      [-direction * 0.22, -0.32, 0.46],
      [-direction * 0.42, -0.58, 0.34],
    ],
    [
      [direction * 0.32, -0.22, 0.4],
      [direction * 0.02, -0.5, 0.46],
      [-direction * 0.2, -0.72, 0.38],
      [-direction * 0.3, -0.92, 0.24],
    ],
  ] satisfies [number, number, number][][]

  const yellowBranches = [
    [
      [direction * 0.34, -0.1, 0.43],
      [direction * 0.1, -0.4, 0.5],
      [-direction * 0.08, -0.72, 0.42],
      [-direction * 0.16, -1.0, 0.26],
    ],
    [
      [direction * 0.34, 0.16, 0.42],
      [direction * 0.06, 0.04, 0.5],
      [-direction * 0.28, -0.06, 0.42],
    ],
  ] satisfies [number, number, number][][]

  return (
    <group>
      {blueBranches.map((points, index) => (
        <CurvedTube
          key={`surface-blue-${index}-${direction}`}
          points={points}
          radius={index === 0 ? 0.018 : 0.014}
          color="#2ea8ff"
          emissive="#0f4f8d"
          radialSegments={8}
          segments={34}
        />
      ))}
      {yellowBranches.map((points, index) => (
        <CurvedTube
          key={`surface-yellow-${index}-${direction}`}
          points={points}
          radius={0.016}
          color="#f5c31f"
          emissive="#8a5a00"
          radialSegments={8}
          segments={30}
        />
      ))}
    </group>
  )
}

function RenalVascularTree() {
  return (
    <group>
      <CurvedTube points={[[0, 1.35, -0.2], [0, 0.5, -0.16], [0, -0.85, -0.1], [0, -1.5, -0.08]]} radius={0.075} color="#e21b24" emissive="#8f1119" radialSegments={28} segments={88} />
      <CurvedTube points={[[0.18, 1.08, -0.34], [0.18, 0.2, -0.28], [0.18, -0.88, -0.2], [0.18, -1.52, -0.16]]} radius={0.082} color="#2387e8" emissive="#0f4f8d" radialSegments={28} segments={88} />
      <CurvedTube points={[[0.02, 0.78, 0.02], [0.02, 0.08, 0.0], [0.02, -0.82, -0.02], [0.02, -1.45, -0.04]]} radius={0.052} color="#f6c21f" emissive="#8a5a00" radialSegments={20} segments={82} />

      <CurvedTube points={[[-0.02, 0.18, -0.08], [-0.42, 0.13, 0.08], [-0.9, 0.08, 0.3]]} radius={0.04} color="#e21b24" emissive="#8f1119" segments={42} radialSegments={14} />
      <CurvedTube points={[[0.02, 0.1, -0.08], [0.42, 0.05, 0.08], [0.9, 0.0, 0.3]]} radius={0.04} color="#e21b24" emissive="#8f1119" segments={42} radialSegments={14} />
      <CurvedTube points={[[0.16, -0.02, -0.2], [-0.28, 0.02, 0.0], [-0.9, 0.08, 0.24]]} radius={0.05} color="#2387e8" emissive="#0f4f8d" segments={42} radialSegments={16} />
      <CurvedTube points={[[0.2, -0.12, -0.2], [0.46, -0.06, 0.0], [0.9, 0.0, 0.24]]} radius={0.05} color="#2387e8" emissive="#0f4f8d" segments={42} radialSegments={16} />

      <CurvedTube points={[[-0.82, -0.34, 0.22], [-0.68, -0.82, 0.12], [-0.38, -1.3, 0.02], [-0.2, -1.72, -0.02]]} radius={0.035} color="#f6c21f" emissive="#8a5a00" opacity={0.95} radialSegments={12} segments={52} />
      <CurvedTube points={[[0.82, -0.38, 0.22], [0.68, -0.82, 0.12], [0.38, -1.3, 0.02], [0.2, -1.72, -0.02]]} radius={0.035} color="#f6c21f" emissive="#8a5a00" opacity={0.95} radialSegments={12} segments={52} />

      {[
        [[-0.76, 0.08, 0.3], [-0.98, 0.28, 0.34], [-1.18, 0.44, 0.28]],
        [[-0.78, 0.02, 0.3], [-1.04, -0.12, 0.34], [-1.22, -0.3, 0.28]],
        [[0.76, 0.02, 0.3], [1.0, 0.22, 0.34], [1.18, 0.38, 0.28]],
        [[0.78, -0.04, 0.3], [1.04, -0.18, 0.34], [1.22, -0.36, 0.28]],
      ].map((points, index) => (
        <CurvedTube
          key={`renal-blue-fan-${index}`}
          points={points as [number, number, number][]}
          radius={0.015}
          color="#4fb9ff"
          emissive="#0f4f8d"
          radialSegments={8}
          segments={24}
        />
      ))}

      <mesh position={[0, -1.48, 0]} scale={[0.34, 0.2, 0.17]} castShadow receiveShadow>
        <sphereGeometry args={[1, 36, 24]} />
        <meshStandardMaterial color="#d9b2a3" roughness={0.68} metalness={0.02} transparent opacity={0.9} />
      </mesh>
    </group>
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
  treatmentDose = 36,
}: RealisticKidneyModelProps) {
  const [rotation, setRotation] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const [interactiveTreatmentDose, setInteractiveTreatmentDose] = useState(treatmentDose)
  // Scénario de prédiction: -100 (évolution défavorable) -> +100 (évolution favorable)
  const [scenarioTarget, setScenarioTarget] = useState(0)
  const [scenarioDisplay, setScenarioDisplay] = useState(0)
  const scenarioRef = useRef(0)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Transition progressive du rein vers le scénario prédit (noircit / éclaircit en douceur)
  useEffect(() => {
    let raf = 0
    const step = () => {
      const diff = scenarioTarget - scenarioRef.current
      if (Math.abs(diff) < 0.4) {
        scenarioRef.current = scenarioTarget
        setScenarioDisplay(scenarioTarget)
        return
      }
      scenarioRef.current += diff * 0.08
      setScenarioDisplay(scenarioRef.current)
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [scenarioTarget])

  const renalSimulation = useMemo(() => {
    const dose = clamp(interactiveTreatmentDose, 0, 100)
    const doseRatio = dose / 100
    const baselineDamage = clamp((90 - gfr) / 70 + Math.max(creatinine - 1.1, 0) / 2.2, 0, 1)
    const treatmentResponse = clamp(doseRatio * (1 - baselineDamage * 0.32), 0, 0.9)
    const effectiveGfr = clamp(gfr + treatmentResponse * 13 - baselineDamage * 3, 5, 125)
    const effectiveCreatinine = clamp(creatinine - treatmentResponse * 0.32 + baselineDamage * 0.08, 0.5, 6)
    const severityScore = clamp(18 + baselineDamage * 72 - treatmentResponse * 24, 4, 96)

    return {
      dose,
      treatmentResponse,
      effectiveGfr,
      effectiveCreatinine,
      severityScore,
      proteinuria: clamp(0.15 + baselineDamage * 1.1 - treatmentResponse * 0.35, 0.05, 1.8),
      urinaryVolume: clamp(1.8 - baselineDamage * 0.6 + treatmentResponse * 0.22, 0.7, 2.3),
    }
  }, [creatinine, gfr, interactiveTreatmentDose])

  // Animation basée sur le débit de filtration (plus lent que le cœur)
  const animationSpeed = (renalSimulation.effectiveGfr / 60) * 0.5 * Math.PI
  const prognosis = clamp(scenarioDisplay / 100, -1, 1)
  const negativeOutcome = Math.max(0, -prognosis)
  const positiveOutcome = Math.max(0, prognosis)
  const severityDark = clamp((renalSimulation.severityScore - 44) / 100, 0, 0.42)
  const darkeningOpacity = clamp(severityDark + negativeOutcome * 0.85, 0, 0.9)
  const brighteningOpacity = clamp(positiveOutcome * 0.6, 0, 0.6)

  if (!isMounted) {
    return (
      <div className="space-y-4">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-[linear-gradient(180deg,#f8fdff,#e2f3f7)] flex items-center justify-center">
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

  const ckdStage = getCKDStage(renalSimulation.effectiveGfr)

  return (
    <div className="space-y-2 h-full flex flex-col">
      <div className="relative w-full flex-1 overflow-hidden rounded-lg bg-[linear-gradient(180deg,#f8fdff,#e2f3f7)] min-h-[400px]">
        <Canvas
          shadows
          camera={{ position: [0, 0.15, 5.8], fov: 52 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }}
        >
          <color attach="background" args={["#f4fbfd"]} />
          {/* Éclairage glossy type modèle anatomique */}
          <ambientLight intensity={0.62} />
          <hemisphereLight args={["#ffffff", "#c9e7ee", 0.78]} />
          <directionalLight position={[4.5, 6.5, 4.5]} intensity={1.4} castShadow color="#ffffff" />
          <directionalLight position={[-4, 2.5, -2.8]} intensity={0.55} color="#b7ecff" />
          <pointLight position={[-1.4, 1.8, 3.8]} intensity={0.8} color="#ffffff" />
          <spotLight position={[0.5, 7, 1.6]} angle={0.42} penumbra={0.8} intensity={1.35} castShadow />

          {/* Modèle des reins */}
          {modelPath ? (
            <Suspense
              fallback={
                <ProceduralKidneyWithAnimation
                  riskZones={riskZones}
                  rotation={isPlaying ? rotation : 0}
                  animationSpeed={animationSpeed}
                  prognosis={prognosis}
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
              prognosis={prognosis}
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
        <div className="absolute left-4 right-4 top-4 z-10 flex flex-wrap gap-2 pointer-events-none">
          <Badge variant="outline" className={`${statusBadgeClass} border-cyan-500 text-cyan-800`}>
            <div className="h-2 w-2 shrink-0 rounded-full bg-cyan-600 animate-pulse" />
            eGFR: {renalSimulation.effectiveGfr.toFixed(1)} mL/min/1.73m²
          </Badge>
          <Badge variant="outline" className={`${statusBadgeClass} border-amber-400 text-amber-700`}>
            Créatinine: {renalSimulation.effectiveCreatinine.toFixed(2)} mg/dL
          </Badge>
          <Badge variant="outline" className={`${statusBadgeClass} border-emerald-500 text-emerald-700`}>
            Traitement: {renalSimulation.dose.toFixed(0)}% | effet {(renalSimulation.treatmentResponse * 100).toFixed(0)}%
          </Badge>
          <Badge
            variant="outline"
            className={statusBadgeClass}
            style={{ borderColor: ckdStage.color, color: ckdStage.color }}
          >
            Stade CKD: {ckdStage.stage} ({ckdStage.label})
          </Badge>
          {riskZones.map((zone, index) => (
            <Badge
              key={index}
              variant="outline"
              className={`${statusBadgeClass} border-red-400 text-red-700`}
            >
              {zone.name}: {zone.riskLevel}%
            </Badge>
          ))}
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_45%,transparent_34%,rgba(8,5,8,0.95)_100%)] transition-opacity duration-300"
          style={{ opacity: darkeningOpacity }}
        />
        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_45%,rgba(190,250,245,0.85),rgba(125,222,216,0.25)_45%,transparent_70%)] mix-blend-screen transition-opacity duration-300"
          style={{ opacity: brighteningOpacity }}
        />

        <div className="absolute bottom-4 left-4 right-4 z-10 grid gap-2 pointer-events-none sm:grid-cols-3">
          {renalPipelineStages.map((stage) => {
            const StageIcon = stage.icon

            return (
              <div key={stage.title} className="rounded-md border border-cyan-300 bg-cyan-50 px-3 py-2 text-cyan-900 shadow-sm">
                <div className="flex items-center gap-2">
                  <StageIcon className="h-3.5 w-3.5 shrink-0 text-cyan-700" />
                  <p className="truncate text-[11px] font-semibold">{stage.title}</p>
                </div>
                <p className="mt-1 text-[10px] leading-tight text-cyan-800/80">{stage.detail}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="rounded-lg border border-cyan-900/10 bg-white/90 p-3 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-300 bg-cyan-50 text-cyan-700">
              <Brain className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-900">Prédiction d'évolution</p>
              <p className="text-[11px] text-cyan-800/70">Projette la conséquence sur le rein</p>
            </div>
          </div>
          <span
            className="text-xs font-semibold"
            style={{ color: prognosis < -0.05 ? "#b91c1c" : prognosis > 0.05 ? "#0e9488" : "#64748b" }}
          >
            {prognosis < -0.05 ? "Défavorable" : prognosis > 0.05 ? "Favorable" : "Neutre"}{" "}
            {scenarioDisplay > 0 ? "+" : ""}
            {scenarioDisplay.toFixed(0)}
          </span>
        </div>
        <div className="mb-3 grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 border-red-300 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100"
            onClick={() => setScenarioTarget(-85)}
          >
            <TrendingDown className="h-3.5 w-3.5" />
            Défavorable
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 border-slate-300 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            onClick={() => setScenarioTarget(0)}
          >
            <Minus className="h-3.5 w-3.5" />
            Neutre
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 border-emerald-300 bg-emerald-50 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
            onClick={() => setScenarioTarget(85)}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Favorable
          </Button>
        </div>
        <Slider
          value={[scenarioTarget]}
          min={-100}
          max={100}
          step={1}
          className="w-full"
          onValueChange={(val) => setScenarioTarget(val[0])}
        />
        <p className="mt-2 text-[11px] leading-tight text-slate-500">
          {prognosis < -0.05
            ? "Pronostic défavorable : le cortex rénal se dégrade et s'assombrit progressivement vers le noir."
            : prognosis > 0.05
              ? "Pronostic favorable : le cortex rénal se revitalise, s'éclaircit et retrouve son éclat."
              : "État de référence : déplacez le curseur ou choisissez un scénario pour visualiser la conséquence."}
        </p>
      </div>

      <div className="grid gap-3 rounded-lg border border-cyan-900/10 bg-white/85 p-3 shadow-sm lg:grid-cols-[minmax(0,1fr)_180px]">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-900">Dose traitement rein</p>
              <p className="text-[11px] text-cyan-800/70">IEC/ARA2 + SGLT2: protection glomerulaire simulee</p>
            </div>
            <span className="text-sm font-semibold text-emerald-700">{renalSimulation.dose.toFixed(0)}%</span>
          </div>
          <Slider
            value={[interactiveTreatmentDose]}
            max={100}
            step={1}
            className="w-full"
            onValueChange={(val) => setInteractiveTreatmentDose(val[0])}
          />
        </div>

        <div className="flex items-center gap-2 justify-end">
          <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent border-cyan-900/20" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent border-cyan-900/20" onClick={() => setRotation(1)}>
            <RotateCw className="w-4 h-4" />
          </Button>
          <div className="min-w-24 flex-1">
            <Slider value={[rotation * 50]} max={100} step={1} className="w-full" onValueChange={(val) => setRotation(val[0] / 50)} />
          </div>
        </div>
      </div>

      <div className="grid gap-2 md:grid-cols-3">
        <SimulationGauge label="Gravite renale" value={renalSimulation.severityScore} tone="rose" />
        <SimulationGauge label="Dose traitement" value={renalSimulation.dose} tone="emerald" />
        <SimulationGauge label="Reponse nephroprotectrice" value={renalSimulation.treatmentResponse * 100} tone="cyan" />
      </div>

      {/* Real-time metrics - Compact */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Débit de Filtration</p>
          <p className="text-sm font-semibold text-slate-900">
            {renalSimulation.effectiveGfr.toFixed(1)} <span className="text-xs text-cyan-700/70">mL/min</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Protéinurie</p>
          <p className="text-sm font-semibold text-green-400">
            {renalSimulation.proteinuria.toFixed(2)}<span className="text-xs text-cyan-700/70">g/24h</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Volume Urinaire</p>
          <p className="text-sm font-semibold text-slate-900">
            {renalSimulation.urinaryVolume.toFixed(1)}<span className="text-xs text-cyan-700/70">L/jour</span>
          </p>
        </div>
      </div>
    </div>
  )
}

function SimulationGauge({
  label,
  value,
  tone,
}: {
  label: string
  value: number
  tone: "rose" | "emerald" | "cyan"
}) {
  const boundedValue = clamp(value, 0, 100)
  const color = {
    rose: "#e11d48",
    emerald: "#059669",
    cyan: "#0891b2",
  }[tone]

  return (
    <div className="flex items-center gap-3 rounded-lg border border-cyan-900/10 bg-white/85 p-3 shadow-sm">
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
        style={{
          background: `conic-gradient(${color} ${boundedValue * 3.6}deg, rgba(8,145,178,0.12) 0deg)`,
        }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xs font-semibold text-slate-900">
          {boundedValue.toFixed(0)}%
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-900">{label}</p>
        <p className="mt-1 text-[11px] leading-tight text-slate-500">
          {tone === "rose" ? "Assombrit la scene si le rein se degrade" : "Simulation ajustable par curseur"}
        </p>
      </div>
    </div>
  )
}
