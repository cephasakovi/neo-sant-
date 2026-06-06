"use client"

import { useRef, useState, Suspense, useEffect, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, useGLTF } from "@react-three/drei"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Activity, Database, GitBranch, Layers3, Pill, RotateCw, Play, Pause } from "lucide-react"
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
  saltLoad?: number
  projectedYears?: number
  treatmentDose?: number
}

interface TwinPhysiology {
  saltLoad: number
  projectedYears: number
  systolicPressure: number
  diastolicPressure: number
  peripheralResistance: number
  circulatingVolume: number
  afterload: number
  arterialCompliance: number
  lvWallThickening: number
  myocardialStiffness: number
  medicationResponse: number
  treatmentDose: number
  treatmentEffect: number
  severityScore: number
}

const pipelineStages = [
  {
    title: "IRM/Scanner",
    detail: "Atlas public -> DICOM futur",
    stack: "Visible Human, Zygote Body",
    icon: Database,
  },
  {
    title: "Segmentation IA",
    detail: "Myocarde + cavites",
    stack: "MONAI Label, nnU-Net",
    icon: Activity,
  },
  {
    title: "Maillage EF",
    detail: "Tetraedres volumiques",
    stack: "GMSH, pyMeshLab",
    icon: Layers3,
  },
  {
    title: "0D/1D couple",
    detail: "Postcharge et volemie",
    stack: "Windkessel, SimPy",
    icon: GitBranch,
  },
  {
    title: "Pharmaco virtuelle",
    detail: "Canaux ioniques et ECG",
    stack: "openCARP",
    icon: Pill,
  },
]

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function createOrganicTexture(
  palette: string[],
  options: { fiber?: boolean; speckles?: number; alpha?: boolean } = {}
) {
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
    for (let i = 0; i < 190; i += 1) {
      const y = Math.random() * size
      const amplitude = 3 + Math.random() * 12
      const alpha = 0.05 + Math.random() * 0.12
      context.beginPath()
      context.moveTo(0, y)
      for (let x = 0; x <= size; x += 12) {
        context.lineTo(x, y + Math.sin(x * 0.035 + i) * amplitude + Math.random() * 3)
      }
      context.strokeStyle = `rgba(255, 190, 170, ${alpha})`
      context.lineWidth = 0.5 + Math.random() * 1.3
      context.stroke()
    }
  }

  for (let i = 0; i < (options.speckles ?? 900); i += 1) {
    const radius = Math.random() * 2.4
    context.beginPath()
    context.arc(Math.random() * size, Math.random() * size, radius, 0, Math.PI * 2)
    context.fillStyle = Math.random() > 0.5 ? "rgba(65, 8, 12, 0.18)" : "rgba(255, 170, 145, 0.12)"
    context.fill()
  }

  if (options.alpha) {
    context.globalCompositeOperation = "destination-in"
    context.fillStyle = "rgba(255, 255, 255, 0.88)"
    context.fillRect(0, 0, size, size)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2.4, 2.4)
  texture.anisotropy = 8
  texture.needsUpdate = true

  return texture
}

function useHeartTextures() {
  return useMemo(() => {
    const myocardium = createOrganicTexture(["#4b0d12", "#8e1c22", "#bf4347", "#e08b78"], {
      fiber: true,
      speckles: 1200,
    })
    const myocardiumBump = createOrganicTexture(["#303030", "#757575", "#c0c0c0"], {
      fiber: true,
      speckles: 1600,
    })
    const fat = createOrganicTexture(["#d89b48", "#f1c56d", "#f6df9b", "#b87430"], {
      speckles: 1400,
    })
    const vessel = createOrganicTexture(["#5e0c16", "#b91c2b", "#f15a60"], {
      fiber: true,
      speckles: 450,
    })
    const vein = createOrganicTexture(["#22164f", "#3c4e9d", "#8167b7"], {
      fiber: true,
      speckles: 450,
    })
    return { fat, myocardium, myocardiumBump, vein, vessel }
  }, [])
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
  physiology,
}: {
  riskZones: RiskZone[]
  rotation: number
  animationSpeed: number
  physiology: TwinPhysiology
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
    <>
      <group ref={heartRef} position={[0, 0, 0]}>
        <ProceduralHeart riskZones={riskZones} physiology={physiology} />
      </group>
    </>
  )
}

// Composant pour un cœur procédural réaliste
function ProceduralHeart({ riskZones, physiology }: { riskZones: RiskZone[]; physiology: TwinPhysiology }) {
  const textures = useHeartTextures()
  const heartTissueColor = "#8b1f24"
  const heartTissueColorLight = "#b52b32"
  const vesselRed = "#d92532"
  const vesselBlue = "#3465c8"
  const valveColor = "#d7aa7c"
  const saltIntensity = physiology.saltLoad / 100
  const lvScale = physiology.lvWallThickening

  return (
    <>
      <group rotation={[0.02, -0.42, 0.1]} scale={[0.88, 0.88, 0.88]}>
        <group>
          {/* Ventricule gauche: masse dominante verticale proche de la silhouette Hum3D */}
          <mesh position={[-0.22, -0.42, -0.04]} castShadow receiveShadow rotation={[0.03, -0.08, -0.1]} scale={[0.94 * lvScale, 1.72 * lvScale, 0.72 * lvScale]}>
            <sphereGeometry args={[1, 96, 72]} />
            <MyocardiumMaterial
              color={heartTissueColor}
              bumpScale={0.065}
              emissiveIntensity={0.14 + saltIntensity * 0.12}
              roughness={0.48 + saltIntensity * 0.12}
              textures={textures}
            />
          </mesh>

          <mesh position={[-0.08, -1.7, -0.06]} rotation={[0.02, 0.08, 0.04]} castShadow receiveShadow scale={[0.68 * lvScale, 1.34 * lvScale, 0.58 * lvScale]}>
            <coneGeometry args={[0.74, 1.72, 96]} />
            <MyocardiumMaterial color={heartTissueColor} bumpScale={0.052} emissiveIntensity={0.12} roughness={0.5} textures={textures} />
          </mesh>

          {/* Ventricule droit: lobe avant plus fin, collé au volume principal */}
          <mesh position={[0.46, -0.28, 0.36]} castShadow receiveShadow rotation={[0.02, 0.24, 0.1]} scale={[0.58, 1.48, 0.42]}>
            <sphereGeometry args={[1, 80, 56]} />
            <MyocardiumMaterial color={heartTissueColorLight} bumpScale={0.048} emissiveIntensity={0.13} roughness={0.52} textures={textures} />
          </mesh>

          {/* Sillon interventriculaire pour casser l'aspect blob */}
          <mesh position={[0.08, -0.55, 0.64]} rotation={[0.12, 0.1, -0.02]} scale={[0.04, 1.32, 0.04]}>
            <cylinderGeometry args={[1, 1, 1, 18]} />
            <meshStandardMaterial color="#4c1014" roughness={0.85} metalness={0.02} />
          </mesh>

          {/* Oreillettes */}
          <mesh position={[-0.68, 0.86, -0.2]} castShadow receiveShadow rotation={[0.14, -0.06, -0.32]} scale={[0.78, 0.88, 0.52]}>
            <sphereGeometry args={[1, 64, 44]} />
            <MyocardiumMaterial color="#9d2328" bumpScale={0.04} emissiveIntensity={0.1} roughness={0.56} textures={textures} />
          </mesh>
          <mesh position={[0.34, 0.98, 0.16]} castShadow receiveShadow rotation={[0.12, -0.08, 0.08]} scale={[0.56, 0.7, 0.46]}>
            <sphereGeometry args={[1, 64, 44]} />
            <MyocardiumMaterial color="#a92a30" bumpScale={0.04} emissiveIntensity={0.1} roughness={0.56} textures={textures} />
          </mesh>
          <mesh position={[-1.02, 0.76, -0.05]} rotation={[0.2, 0.15, -0.52]} scale={[0.42, 0.2, 0.25]}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshStandardMaterial color="#8e1d22" roughness={0.74} metalness={0.03} />
          </mesh>
          <mesh position={[0.72, 0.72, 0.28]} rotation={[0.25, -0.2, 0.52]} scale={[0.34, 0.18, 0.23]}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshStandardMaterial color="#a7262c" roughness={0.74} metalness={0.03} />
          </mesh>

          <ChamberFillConnectors textures={textures} lvScale={lvScale} />
          <PericardialFatPads texture={textures.fat} />
          <MuscleFiberStrands />
          <EpicardialSurfaceDetails texture={textures.fat} />

          {/* Remodelage hypertrophique du ventricule gauche induit par la postcharge */}
          <mesh position={[-0.22, -0.42, -0.04]} rotation={[0.03, -0.08, -0.1]} scale={[1.02 * lvScale, 1.82 * lvScale, 0.8 * lvScale]}>
            <sphereGeometry args={[1, 28, 24]} />
            <meshStandardMaterial color="#3b0b10" transparent opacity={0.16 + saltIntensity * 0.08} roughness={0.8} wireframe />
          </mesh>
        </group>

        <FiniteElementMeshOverlay physiology={physiology} />
        <WindkesselCouplingOverlay physiology={physiology} />
        <ElectrophysiologyOverlay physiology={physiology} />

        <AnatomicalVessels textures={textures} vesselRed={vesselRed} vesselBlue={vesselBlue} />

        {/* Valves */}
        <group>
          <mesh position={[-0.28, 0.78, -0.12]} rotation={[0.16, 0, 0.22]} castShadow>
            <torusGeometry args={[0.29, 0.035, 12, 32]} />
            <ValveMaterial color={valveColor} />
          </mesh>
          <mesh position={[-0.44, 0.28, -0.12]} rotation={[0.3, 0.02, 0.12]} castShadow>
            <torusGeometry args={[0.34, 0.035, 12, 32]} />
            <ValveMaterial color={valveColor} />
          </mesh>
          <mesh position={[0.44, 0.78, 0.44]} rotation={[0.25, 0.28, -0.16]} castShadow>
            <torusGeometry args={[0.27, 0.032, 12, 32]} />
            <ValveMaterial color={valveColor} />
          </mesh>
          <mesh position={[0.36, 0.24, 0.28]} rotation={[0.25, -0.18, 0.1]} castShadow>
            <torusGeometry args={[0.3, 0.032, 12, 32]} />
            <ValveMaterial color={valveColor} />
          </mesh>
        </group>

        <CoronaryTree />
        <SurfaceTopologyLines />
      </group>

      {/* Risk zone markers */}
      {riskZones.map((zone, index) => (
        <RiskMarker key={index} position={zone.position} riskLevel={zone.riskLevel} color={zone.color} />
      ))}
    </>
  )
}

function ChamberFillConnectors({
  lvScale,
  textures,
}: {
  lvScale: number
  textures: ReturnType<typeof useHeartTextures>
}) {
  return (
    <group>
      <mesh position={[0.12, -0.34, 0.18]} rotation={[0.02, 0.1, -0.03]} scale={[0.68, 1.28, 0.44]} castShadow receiveShadow>
        <sphereGeometry args={[1, 64, 44]} />
        <MyocardiumMaterial color="#982329" bumpScale={0.04} emissiveIntensity={0.11} roughness={0.54} textures={textures} />
      </mesh>

      <mesh position={[-0.12, -1.18, -0.05]} rotation={[0.02, 0.08, -0.02]} scale={[0.74 * lvScale, 0.72, 0.6]} castShadow receiveShadow>
        <sphereGeometry args={[1, 56, 36]} />
        <MyocardiumMaterial color="#861d22" bumpScale={0.045} emissiveIntensity={0.1} roughness={0.55} textures={textures} />
      </mesh>

      <mesh position={[-0.44, 0.34, -0.12]} rotation={[0.12, -0.08, -0.18]} scale={[0.56, 0.58, 0.42]} castShadow receiveShadow>
        <sphereGeometry args={[1, 48, 32]} />
        <MyocardiumMaterial color="#942126" bumpScale={0.035} emissiveIntensity={0.1} roughness={0.56} textures={textures} />
      </mesh>

      <mesh position={[0.34, 0.4, 0.28]} rotation={[0.08, 0.18, 0.1]} scale={[0.46, 0.62, 0.38]} castShadow receiveShadow>
        <sphereGeometry args={[1, 48, 32]} />
        <MyocardiumMaterial color="#a8272e" bumpScale={0.035} emissiveIntensity={0.1} roughness={0.56} textures={textures} />
      </mesh>
    </group>
  )
}

function MyocardiumMaterial({
  bumpScale,
  color,
  emissiveIntensity,
  roughness,
  textures,
}: {
  bumpScale: number
  color: string
  emissiveIntensity: number
  roughness: number
  textures: ReturnType<typeof useHeartTextures>
}) {
  return (
    <meshPhysicalMaterial
      color={color}
      map={textures.myocardium}
      bumpMap={textures.myocardiumBump}
      bumpScale={bumpScale}
      displacementMap={textures.myocardiumBump}
      displacementScale={0.012}
      roughness={roughness}
      metalness={0.02}
      clearcoat={0.45}
      clearcoatRoughness={0.26}
      sheen={0.7}
      sheenColor="#ffb4a6"
      sheenRoughness={0.58}
      emissive="#3d080d"
      emissiveIntensity={emissiveIntensity}
      reflectivity={0.28}
      transmission={0.02}
      thickness={0.36}
      ior={1.38}
    />
  )
}

function CurvedTube({
  color,
  emissive,
  points,
  radius,
  radialSegments = 18,
  segments = 64,
  transparent = false,
  opacity = 1,
}: {
  color: string
  emissive: string
  points: [number, number, number][]
  radius: number
  radialSegments?: number
  segments?: number
  transparent?: boolean
  opacity?: number
}) {
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)))
  }, [points])

  return (
    <mesh castShadow receiveShadow>
      <tubeGeometry args={[curve, segments, radius, radialSegments, false]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.28}
        metalness={0.08}
        roughness={0.26}
        transparent={transparent}
        opacity={opacity}
      />
    </mesh>
  )
}

function VesselMouth({
  color,
  position,
  radius,
  rotation,
}: {
  color: string
  position: [number, number, number]
  radius: number
  rotation: [number, number, number]
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <torusGeometry args={[radius, radius * 0.08, 12, 48]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} metalness={0.1} roughness={0.24} />
    </mesh>
  )
}

function AnatomicalVessels({
  textures,
  vesselBlue,
  vesselRed,
}: {
  textures: ReturnType<typeof useHeartTextures>
  vesselBlue: string
  vesselRed: string
}) {
  const aorta = [
    [-0.18, 0.78, -0.1],
    [-0.22, 1.38, -0.16],
    [0.08, 2.0, -0.22],
    [0.62, 2.18, -0.18],
    [0.96, 1.82, -0.12],
  ] satisfies [number, number, number][]
  const pulmonaryTrunk = [
    [0.28, 0.72, 0.46],
    [0.48, 1.2, 0.72],
    [0.54, 1.66, 0.92],
  ] satisfies [number, number, number][]

  return (
    <group>
      <CurvedTube points={aorta} radius={0.26} color={vesselRed} emissive="#7f1119" radialSegments={28} segments={84} />
      <CurvedTube
        points={[
          [0.48, 2.1, -0.18],
          [0.5, 2.5, -0.12],
          [0.42, 2.92, -0.08],
        ]}
        radius={0.19}
        color={vesselRed}
        emissive="#7f1119"
        radialSegments={24}
      />
      <CurvedTube
        points={[
          [0.1, 2.04, -0.24],
          [0.02, 2.32, -0.36],
          [-0.14, 2.58, -0.44],
        ]}
        radius={0.11}
        color={vesselRed}
        emissive="#7f1119"
        radialSegments={20}
      />
      <CurvedTube
        points={[
          [0.72, 2.02, -0.16],
          [1.02, 2.18, -0.1],
          [1.26, 2.36, 0.02],
        ]}
        radius={0.12}
        color={vesselRed}
        emissive="#7f1119"
        radialSegments={20}
      />

      <CurvedTube points={pulmonaryTrunk} radius={0.22} color={vesselBlue} emissive="#1d3b7a" radialSegments={26} />
      <CurvedTube
        points={[
          [0.66, 1.58, 0.95],
          [1.12, 1.84, 1.08],
          [1.52, 1.9, 1.18],
        ]}
        radius={0.14}
        color={vesselBlue}
        emissive="#1d3b7a"
      />
      <CurvedTube
        points={[
          [0.66, 1.58, 0.95],
          [0.26, 1.86, 1.1],
          [-0.2, 1.9, 1.18],
        ]}
        radius={0.13}
        color={vesselBlue}
        emissive="#1d3b7a"
      />
      <CurvedTube
        points={[
          [0.48, 1.08, 0.02],
          [0.5, 1.82, 0.0],
          [0.56, 2.56, 0.04],
        ]}
        radius={0.24}
        color={vesselBlue}
        emissive="#1d3b7a"
        radialSegments={24}
      />
      <CurvedTube
        points={[
          [0.7, 0.1, 0.08],
          [0.78, -0.58, 0.08],
          [0.7, -1.2, 0.02],
        ]}
        radius={0.19}
        color={vesselBlue}
        emissive="#1d3b7a"
        radialSegments={24}
      />

      {[
        [
          [-0.78, 0.98, -0.28],
          [-1.16, 1.1, -0.46],
          [-1.56, 1.22, -0.5],
        ],
        [
          [-0.76, 1.18, 0.08],
          [-1.16, 1.34, 0.16],
          [-1.48, 1.52, 0.24],
        ],
        [
          [-0.82, 0.86, 0.14],
          [-1.2, 0.92, 0.18],
          [-1.54, 0.92, 0.1],
        ],
        [
          [-0.76, 1.05, 0.34],
          [-1.1, 1.18, 0.48],
          [-1.38, 1.34, 0.58],
        ],
      ].map((points, index) => (
        <CurvedTube
          key={`pulmonary-vein-${index}`}
          points={points as [number, number, number][]}
          radius={0.105}
          color="#b5292e"
          emissive="#671019"
          radialSegments={18}
          segments={42}
        />
      ))}

      <VesselMouth color={vesselRed} position={[0.42, 2.92, -0.08]} radius={0.19} rotation={[Math.PI / 2, 0.08, 0]} />
      <VesselMouth color={vesselBlue} position={[0.56, 2.56, 0.04]} radius={0.24} rotation={[Math.PI / 2, 0, 0.04]} />
      <VesselMouth color={vesselBlue} position={[0.7, -1.2, 0.02]} radius={0.19} rotation={[Math.PI / 2, 0.04, 0]} />

      <mesh position={[-0.02, 1.02, -0.08]} rotation={[0.1, 0.02, 0.14]} castShadow>
        <cylinderGeometry args={[0.34, 0.38, 0.28, 36, 1, true]} />
        <VesselMaterial color={vesselRed} emissive="#7f1119" map={textures.vessel} />
      </mesh>
    </group>
  )
}

function CoronaryTree() {
  const coronaryCurves = [
    {
      points: [
        [-0.6, 0.5, 0.78],
        [-0.15, 0.62, 0.94],
        [0.46, 0.42, 0.9],
        [0.76, 0.08, 0.72],
      ],
      radius: 0.034,
    },
    {
      points: [
        [-0.2, 0.42, 0.96],
        [-0.32, -0.18, 1.02],
        [-0.42, -0.8, 0.82],
        [-0.54, -1.28, 0.5],
      ],
      radius: 0.032,
    },
    {
      points: [
        [0.28, 0.3, 0.92],
        [0.42, -0.22, 0.94],
        [0.34, -0.74, 0.78],
        [0.1, -1.16, 0.58],
      ],
      radius: 0.026,
    },
    {
      points: [
        [-0.42, 0.12, 0.52],
        [-0.86, -0.04, 0.28],
        [-1.0, -0.36, -0.02],
      ],
      radius: 0.026,
    },
  ] satisfies { points: [number, number, number][]; radius: number }[]

  return (
    <group>
      {coronaryCurves.map((curve, index) => (
        <CurvedTube
          key={`coronary-curve-${index}`}
          points={curve.points}
          radius={curve.radius}
        color="#f04444"
        emissive="#991b1b"
          radialSegments={12}
          segments={56}
        />
      ))}
      {[
        [-0.34, -0.18, 1.02],
        [-0.42, -0.72, 0.86],
        [0.42, -0.22, 0.94],
        [0.34, -0.72, 0.8],
        [-0.74, -0.1, 0.34],
      ].map((position, index) => (
        <mesh key={`coronary-node-${index}`} position={position as [number, number, number]}>
          <sphereGeometry args={[0.045, 12, 10]} />
          <meshStandardMaterial color="#ef4444" emissive="#991b1b" emissiveIntensity={0.34} roughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function SurfaceTopologyLines() {
  const chambers = [
    { position: [-0.22, -0.42, -0.04], rotation: [0.03, -0.08, -0.1], scale: [0.948, 1.728, 0.728] },
    { position: [-0.08, -1.7, -0.06], rotation: [0.02, 0.08, 0.04], scale: [0.512, 1.01, 0.438] },
    { position: [0.46, -0.28, 0.36], rotation: [0.02, 0.24, 0.1], scale: [0.588, 1.488, 0.428] },
    { position: [0.12, -0.34, 0.18], rotation: [0.02, 0.1, -0.03], scale: [0.684, 1.284, 0.444] },
    { position: [-0.68, 0.86, -0.2], rotation: [0.14, -0.06, -0.32], scale: [0.788, 0.888, 0.528] },
    { position: [0.34, 0.98, 0.16], rotation: [0.12, -0.08, 0.08], scale: [0.568, 0.708, 0.468] },
  ] satisfies { position: [number, number, number]; rotation: [number, number, number]; scale: [number, number, number] }[]

  const contourLines = [
    [
      [-0.72, 0.28, 0.78],
      [-0.2, 0.08, 0.92],
      [0.38, -0.12, 0.78],
      [0.62, -0.44, 0.52],
    ],
    [
      [-0.68, -0.14, 0.78],
      [-0.32, -0.44, 0.9],
      [0.0, -0.78, 0.72],
      [0.08, -1.2, 0.42],
    ],
    [
      [-0.98, 0.54, 0.1],
      [-0.68, 0.24, 0.36],
      [-0.42, -0.18, 0.5],
      [-0.3, -0.72, 0.42],
    ],
  ] satisfies [number, number, number][][]

  return (
    <group>
      {chambers.map((chamber, index) => (
        <mesh key={`topology-shell-${index}`} position={chamber.position} rotation={chamber.rotation} scale={chamber.scale}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshBasicMaterial color="#2d0a0e" wireframe transparent opacity={0.24} depthWrite={false} />
        </mesh>
      ))}
      {contourLines.map((points, index) => (
        <CurvedTube
          key={`surface-contour-${index}`}
          points={points}
          radius={0.007}
          color={index === 0 ? "#ffb4a6" : "#5b0b10"}
          emissive="#3d080d"
          radialSegments={6}
          segments={40}
          transparent
          opacity={0.48}
        />
      ))}
    </group>
  )
}

function VesselMaterial({ color, emissive, map }: { color: string; emissive: string; map: THREE.Texture }) {
  return (
    <meshPhysicalMaterial
      color={color}
      map={map}
      roughness={0.34}
      metalness={0.04}
      clearcoat={0.72}
      clearcoatRoughness={0.18}
      emissive={emissive}
      emissiveIntensity={0.12}
      reflectivity={0.38}
      transmission={0.01}
      thickness={0.18}
    />
  )
}

function ValveMaterial({ color }: { color: string }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.5}
      metalness={0.02}
      clearcoat={0.34}
      clearcoatRoughness={0.3}
      sheen={0.45}
      sheenColor="#fff2cf"
      emissive="#7a5738"
      emissiveIntensity={0.06}
    />
  )
}

function PericardialFatPads({ texture }: { texture: THREE.Texture }) {
  const pads = [
    { position: [-0.18, 0.42, 0.9], rotation: [0.4, -0.2, 0.7], scale: [0.22, 0.08, 0.12] },
    { position: [-0.54, 0.18, 0.78], rotation: [0.1, 0.2, -0.4], scale: [0.18, 0.07, 0.1] },
    { position: [0.34, 0.12, 0.86], rotation: [0.2, -0.45, 0.25], scale: [0.16, 0.07, 0.1] },
    { position: [-0.78, 0.54, 0.22], rotation: [0.2, 0.25, -0.55], scale: [0.2, 0.08, 0.12] },
    { position: [0.66, 0.54, 0.44], rotation: [0.15, -0.35, 0.55], scale: [0.18, 0.07, 0.1] },
  ] as const

  return (
    <group>
      {pads.map((pad, index) => (
        <mesh
          key={`fat-pad-${index}`}
          position={pad.position}
          rotation={pad.rotation}
          scale={pad.scale}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[1, 28, 18]} />
          <meshPhysicalMaterial
            color="#e0aa58"
            map={texture}
            roughness={0.58}
            metalness={0.01}
            clearcoat={0.26}
            clearcoatRoughness={0.36}
            emissive="#5f3514"
            emissiveIntensity={0.05}
          />
        </mesh>
      ))}
    </group>
  )
}

function MuscleFiberStrands() {
  const strands = useMemo(() => {
    return Array.from({ length: 34 }, (_, index) => {
      const y = -1.16 + (index % 17) * 0.12
      const side = index < 17 ? -0.46 : 0.24
      const z = 0.76 + Math.sin(index * 0.9) * 0.08
      const points = [
        new THREE.Vector3(side - 0.2, y + 0.12, z),
        new THREE.Vector3(side + 0.02, y + Math.sin(index) * 0.05, z + 0.08),
        new THREE.Vector3(side + 0.26, y - 0.11, z - 0.03),
      ]

      return new THREE.CatmullRomCurve3(points)
    })
  }, [])

  return (
    <group>
      {strands.map((curve, index) => (
        <mesh key={`myocardial-fiber-${index}`}>
          <tubeGeometry args={[curve, 16, 0.006, 6, false]} />
          <meshBasicMaterial color={index % 3 === 0 ? "#f0a19a" : "#5b0b10"} transparent opacity={0.34} />
        </mesh>
      ))}
    </group>
  )
}

function EpicardialSurfaceDetails({ texture }: { texture: THREE.Texture }) {
  const fatPads = [
    { position: [-0.1, 0.62, 0.86], rotation: [0.3, -0.15, 0.5], scale: [0.16, 0.045, 0.08] },
    { position: [-0.38, 0.34, 0.78], rotation: [0.22, 0.18, -0.4], scale: [0.12, 0.04, 0.07] },
    { position: [0.24, 0.14, 0.78], rotation: [0.18, -0.24, 0.28], scale: [0.11, 0.036, 0.06] },
    { position: [-0.3, -0.42, 0.78], rotation: [0.2, 0.08, -0.1], scale: [0.08, 0.03, 0.05] },
  ] as const

  const surfaceVeins = [
    [
      [-0.58, 0.38, 0.86],
      [-0.28, 0.22, 0.98],
      [0.1, 0.04, 0.9],
      [0.34, -0.18, 0.72],
    ],
    [
      [-0.16, 0.2, 0.96],
      [-0.24, -0.22, 0.98],
      [-0.22, -0.68, 0.72],
      [-0.12, -1.08, 0.42],
    ],
    [
      [0.32, 0.28, 0.82],
      [0.46, -0.1, 0.78],
      [0.38, -0.52, 0.62],
      [0.18, -0.92, 0.42],
    ],
  ] satisfies [number, number, number][][]

  return (
    <group>
      {fatPads.map((pad, index) => (
        <mesh key={`human-fat-pad-${index}`} position={pad.position} rotation={pad.rotation} scale={pad.scale} castShadow>
          <sphereGeometry args={[1, 20, 14]} />
          <meshPhysicalMaterial
            color="#f0c36a"
            map={texture}
            roughness={0.62}
            metalness={0.01}
            clearcoat={0.22}
            clearcoatRoughness={0.4}
            emissive="#5f3514"
            emissiveIntensity={0.04}
          />
        </mesh>
      ))}
      {surfaceVeins.map((points, index) => (
        <CurvedTube
          key={`subtle-epicardial-vessel-${index}`}
          points={points}
          radius={index === 0 ? 0.018 : 0.014}
          color={index === 0 ? "#ef4444" : "#7f1d1d"}
          emissive="#5b0b10"
          radialSegments={8}
          segments={36}
          transparent
          opacity={0.9}
        />
      ))}
    </group>
  )
}

function FiniteElementMeshOverlay({ physiology }: { physiology: TwinPhysiology }) {
  return (
    <group>
      <mesh position={[-0.22, -0.42, -0.04]} rotation={[0.03, -0.08, -0.1]} scale={[0.965 * physiology.lvWallThickening, 1.745 * physiology.lvWallThickening, 0.745 * physiology.lvWallThickening]}>
        <sphereGeometry args={[1, 14, 14]} />
        <meshBasicMaterial color="#2a070c" wireframe transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <mesh position={[-0.08, -1.7, -0.06]} rotation={[0.02, 0.08, 0.04]} scale={[0.69 * physiology.lvWallThickening, 1.35 * physiology.lvWallThickening, 0.59 * physiology.lvWallThickening]}>
        <coneGeometry args={[0.74, 1.72, 14]} />
        <meshBasicMaterial color="#2a070c" wireframe transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <mesh position={[0.46, -0.28, 0.36]} rotation={[0.02, 0.24, 0.1]} scale={[0.595, 1.495, 0.435]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color="#3c0d12" wireframe transparent opacity={0.16} depthWrite={false} />
      </mesh>
      <mesh position={[0.12, -0.34, 0.18]} rotation={[0.02, 0.1, -0.03]} scale={[0.69, 1.29, 0.45]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color="#371015" wireframe transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
  )
}

function WindkesselCouplingOverlay({ physiology }: { physiology: TwinPhysiology }) {
  const ringRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.25
      ringRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.02)
    }
  })

  const resistanceColor = physiology.peripheralResistance > 1.25 ? "#f97316" : "#22d3ee"

  return (
    <group ref={ringRef} position={[0, 0.1, -0.25]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.25, 0.025, 12, 96]} />
        <meshBasicMaterial color={resistanceColor} transparent opacity={0.42} />
      </mesh>
      <mesh position={[1.95, 0.65, 0]} rotation={[0.2, 0, -0.4]}>
        <boxGeometry args={[0.42, 0.12, 0.12]} />
        <meshStandardMaterial color={resistanceColor} emissive={resistanceColor} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-1.95, -0.65, 0]} rotation={[0.2, 0, -0.4]}>
        <boxGeometry args={[0.42, 0.12, 0.12]} />
        <meshStandardMaterial color="#22c55e" emissive="#14532d" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function ElectrophysiologyOverlay({ physiology }: { physiology: TwinPhysiology }) {
  const impulseRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (impulseRef.current) {
      const phase = (Math.sin(state.clock.elapsedTime * 4) + 1) / 2
      impulseRef.current.position.set(-0.55 + phase * 1.05, 0.95 - phase * 1.65, 1.22)
      impulseRef.current.scale.setScalar(0.65 + phase * 0.55)
    }
  })

  const channelColor = physiology.medicationResponse > 0 ? "#22c55e" : "#a78bfa"

  return (
    <mesh ref={impulseRef}>
      <sphereGeometry args={[0.09, 16, 16]} />
      <meshBasicMaterial color={channelColor} transparent opacity={0.8} />
    </mesh>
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
  saltLoad = 48,
  projectedYears = 5,
  treatmentDose = 42,
}: RealisticHeartModelProps) {
  const [rotation, setRotation] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const [interactiveSaltLoad, setInteractiveSaltLoad] = useState(saltLoad)
  const [interactiveTreatmentDose, setInteractiveTreatmentDose] = useState(treatmentDose)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const physiology = useMemo<TwinPhysiology>(() => {
    const normalizedSaltLoad = clamp(interactiveSaltLoad, 0, 100)
    const normalizedTreatmentDose = clamp(interactiveTreatmentDose, 0, 100)
    const saltRatio = normalizedSaltLoad / 100
    const treatmentRatio = normalizedTreatmentDose / 100
    const treatmentEffect = clamp(treatmentRatio * (1 - saltRatio * 0.28), 0, 0.88)
    const peripheralResistance = clamp(1 + saltRatio * 0.46 - treatmentEffect * 0.22, 0.82, 1.6)
    const circulatingVolume = clamp(5 + saltRatio * 0.82 - treatmentEffect * 0.26, 4.6, 6.2)
    const systolicPressure = Math.round(bloodPressure.systolic + saltRatio * 24 - treatmentEffect * 18)
    const diastolicPressure = Math.round(bloodPressure.diastolic + saltRatio * 14 - treatmentEffect * 10)
    const severityScore = clamp(
      22 + saltRatio * 54 + Math.max(systolicPressure - 135, 0) * 0.65 - treatmentEffect * 28,
      5,
      96,
    )

    return {
      saltLoad: normalizedSaltLoad,
      projectedYears,
      systolicPressure,
      diastolicPressure,
      peripheralResistance,
      circulatingVolume,
      afterload: systolicPressure * peripheralResistance,
      arterialCompliance: clamp(1 - saltRatio * 0.34 + treatmentEffect * 0.12, 0.52, 1),
      lvWallThickening: clamp(1 + saltRatio * 0.18 - treatmentEffect * 0.05, 1, 1.2),
      myocardialStiffness: clamp(1 + saltRatio * 0.62 - treatmentEffect * 0.2, 1, 1.7),
      medicationResponse: clamp(treatmentEffect * 100, 0, 100),
      treatmentDose: normalizedTreatmentDose,
      treatmentEffect,
      severityScore,
    }
  }, [bloodPressure.diastolic, bloodPressure.systolic, interactiveSaltLoad, interactiveTreatmentDose, projectedYears])

  const animationSpeed = (heartRate / 60) * 2 * Math.PI * (1 + physiology.saltLoad / 500)
  const darkeningOpacity = clamp((physiology.severityScore - 46) / 100, 0, 0.38)

  if (!isMounted) {
    return (
      <div className="space-y-4">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-[linear-gradient(180deg,#f8fdff,#e2f3f7)] flex items-center justify-center">
          <div className="text-muted-foreground">Chargement du modèle 3D...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2 h-full flex flex-col">
      <div className="relative w-full flex-1 overflow-hidden rounded-lg bg-[linear-gradient(180deg,#f8fdff,#e2f3f7)] min-h-[400px]">
        <Canvas 
          shadows 
          camera={{ position: [0, 0.3, 5.5], fov: 55 }} 
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1 }}
        >
          <color attach="background" args={["#f4fbfd"]} />
          {/* Éclairage trois points clinique */}
          <ambientLight intensity={0.62} />
          <hemisphereLight args={["#ffffff", "#c9e7ee", 0.78]} />
          <directionalLight position={[4.5, 6.5, 4.5]} intensity={1.45} castShadow color="#ffffff" />
          <directionalLight position={[-4, 2.5, -2.8]} intensity={0.55} color="#b7ecff" />
          <pointLight position={[0, 1.5, 4.2]} intensity={0.75} color="#ffffff" />
          <spotLight position={[0.5, 7, 1.2]} angle={0.42} penumbra={0.8} intensity={1.35} castShadow />

          {/* Modèle du cœur */}
          {modelPath ? (
            <Suspense fallback={<ProceduralHeartWithAnimation riskZones={riskZones} rotation={isPlaying ? rotation : 0} animationSpeed={animationSpeed} physiology={physiology} />}>
              <GLTFHeartModel modelPath={modelPath} riskZones={riskZones} rotation={isPlaying ? rotation : 0} animationSpeed={animationSpeed} />
            </Suspense>
          ) : (
            <ProceduralHeartWithAnimation riskZones={riskZones} rotation={isPlaying ? rotation : 0} animationSpeed={animationSpeed} physiology={physiology} />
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
        <div className="absolute top-4 left-4 space-y-2 pointer-events-none z-10">
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-primary text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
            FC: {heartRate.toFixed(0)} BPM
          </Badge>
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-warning text-warning">
            PA: {physiology.systolicPressure}/{physiology.diastolicPressure} mmHg
          </Badge>
          <Badge variant="outline" className="bg-orange-500/15 backdrop-blur-sm border-orange-400 text-orange-200">
            Sel: {physiology.saltLoad.toFixed(0)}% | RVP x{physiology.peripheralResistance.toFixed(2)}
          </Badge>
          <Badge variant="outline" className="bg-emerald-500/15 backdrop-blur-sm border-emerald-500 text-emerald-700">
            Traitement: {physiology.treatmentDose.toFixed(0)}% | effet {physiology.medicationResponse.toFixed(0)}%
          </Badge>
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_45%,transparent_34%,rgba(15,23,42,0.88)_100%)] transition-opacity"
          style={{ opacity: darkeningOpacity }}
        />

        {/* Risk indicators - pointer-events-none pour ne pas bloquer le zoom */}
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

        <div className="absolute bottom-4 left-4 right-4 z-10 grid gap-2 pointer-events-none sm:grid-cols-3">
          <ModelLayerBadge label="Atlas -> DICOM" value="segmentation IA" tone="cyan" />
          <ModelLayerBadge label="Maillage EF" value="tetraedres GMSH" tone="blue" />
          <ModelLayerBadge label="G&R + openCARP" value={`+${projectedYears} ans`} tone="violet" />
        </div>
      </div>

      <div className="grid gap-3 rounded-lg border border-cyan-900/10 bg-white/85 p-3 shadow-sm lg:grid-cols-[minmax(0,1fr)_190px]">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-900">Charge saline chronique</p>
                <p className="text-[11px] text-cyan-800/70">Aggrave postcharge et volume circulant</p>
              </div>
              <span className="text-sm font-semibold text-orange-600">{physiology.saltLoad.toFixed(0)}%</span>
            </div>
            <Slider
              value={[interactiveSaltLoad]}
              max={100}
              step={1}
              className="w-full"
              onValueChange={(val) => setInteractiveSaltLoad(val[0])}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-900">Dose traitement cardio</p>
                <p className="text-[11px] text-cyan-800/70">IEC/beta-bloquant: baisse pression et postcharge</p>
              </div>
              <span className="text-sm font-semibold text-emerald-700">{physiology.treatmentDose.toFixed(0)}%</span>
            </div>
            <Slider
              value={[interactiveTreatmentDose]}
              max={100}
              step={1}
              className="w-full"
              onValueChange={(val) => setInteractiveTreatmentDose(val[0])}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 justify-end">
          <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent border-[#1a2332]" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
          <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent border-[#1a2332]" onClick={() => setRotation(1)}>
          <RotateCw className="w-4 h-4" />
        </Button>
          <div className="min-w-24 flex-1">
            <Slider value={[rotation * 50]} max={100} step={1} className="w-full" onValueChange={(val) => setRotation(val[0] / 50)} />
          </div>
        </div>
      </div>

      <div className="grid gap-2 md:grid-cols-3">
        <SimulationGauge label="Gravite cardiaque" value={physiology.severityScore} tone="rose" />
        <SimulationGauge label="Dose traitement" value={physiology.treatmentDose} tone="emerald" />
        <SimulationGauge label="Reponse therapeutique" value={physiology.medicationResponse} tone="cyan" />
      </div>

      {/* Real-time metrics - Compact */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Débit Cardiaque</p>
          <p className="text-sm font-semibold text-slate-900">
            {(5.2 - physiology.saltLoad * 0.006 + physiology.treatmentEffect * 0.18).toFixed(1)} <span className="text-xs text-cyan-700/70">L/min</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Postcharge</p>
          <p className="text-sm font-semibold text-green-400">
            {physiology.afterload.toFixed(0)}<span className="text-xs text-cyan-400/70"> mmHg.eq</span>
          </p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-cyan-400/70">Volume Circulant</p>
          <p className="text-sm font-semibold text-slate-900">
            {physiology.circulatingVolume.toFixed(1)}<span className="text-xs text-cyan-700/70"> L</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <PhysiologyMetric label="Hypertrophie VG" value={`+${((physiology.lvWallThickening - 1) * 100).toFixed(0)}%`} />
        <PhysiologyMetric label="Compliance artérielle" value={`${(physiology.arterialCompliance * 100).toFixed(0)}%`} />
        <PhysiologyMetric label="Rigidité myocardique" value={`x${physiology.myocardialStiffness.toFixed(2)}`} />
        <PhysiologyMetric label="Réponse canaux ioniques" value={`${physiology.medicationResponse.toFixed(0)}%`} />
      </div>

      <div className="grid gap-2 md:grid-cols-5">
        {pipelineStages.map((stage) => {
          const StageIcon = stage.icon

          return (
            <div key={stage.title} className="rounded-lg border border-[#1a2332] bg-[#0a0e1a]/80 p-2">
              <div className="flex items-center gap-2">
                <StageIcon className="h-3.5 w-3.5 text-cyan-300" />
                <p className="truncate text-[11px] font-semibold text-white">{stage.title}</p>
              </div>
              <p className="mt-1 text-[10px] leading-tight text-cyan-100/70">{stage.detail}</p>
              <p className="mt-1 text-[10px] leading-tight text-cyan-400/60">{stage.stack}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PhysiologyMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-cyan-900/10 bg-white/80 px-2 py-1.5 shadow-sm">
      <p className="text-[10px] leading-tight text-cyan-800/70">{label}</p>
      <p className="text-xs font-semibold text-slate-900">{value}</p>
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
          {tone === "rose" ? "Assombrit la scene si le risque augmente" : "Simulation ajustable par curseur"}
        </p>
      </div>
    </div>
  )
}

function ModelLayerBadge({ label, value, tone }: { label: string; value: string; tone: "cyan" | "blue" | "violet" }) {
  const toneClass = {
    cyan: "border-cyan-400/40 bg-cyan-500/10 text-cyan-100",
    blue: "border-blue-400/40 bg-blue-500/10 text-blue-100",
    violet: "border-violet-400/40 bg-violet-500/10 text-violet-100",
  }[tone]

  return (
    <div className={`rounded-md border px-3 py-2 backdrop-blur-sm ${toneClass}`}>
      <p className="text-[10px] uppercase tracking-normal opacity-70">{label}</p>
      <p className="text-xs font-semibold">{value}</p>
    </div>
  )
}
