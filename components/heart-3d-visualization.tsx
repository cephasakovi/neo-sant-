"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera } from "@react-three/drei"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { RotateCw, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import type * as THREE from "three"

function AnatomicalHeart({ rotation, animationSpeed }: { rotation: number; animationSpeed: number }) {
  const heartRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (heartRef.current) {
      heartRef.current.rotation.y += rotation * 0.01
      const beatScale = 1 + Math.sin(state.clock.elapsedTime * animationSpeed) * 0.08
      heartRef.current.scale.set(beatScale, beatScale, beatScale)
    }
  })

  // Realistic heart tissue color - deep reddish-brown
  const heartTissueColor = "#8b1a1a"
  const heartTissueColorLight = "#a01a1a"
  const heartTissueColorDark = "#6b1414"

  return (
    <group ref={heartRef} position={[0, 0, 0]}>
      {/* Main heart body - anatomically accurate shape with realistic colors */}
      <group>
        {/* Left ventricle - main pumping chamber, larger and more muscular */}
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

        {/* Right ventricle - wraps around left ventricle, thinner wall */}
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

        {/* Left atrium - smaller, positioned above left ventricle */}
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

        {/* Right atrium - positioned above right ventricle */}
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

        {/* Heart apex - pointed bottom tip, anatomically accurate (points left and down) */}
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

      {/* Major vessels - veins (darker red/purple for deoxygenated blood) */}
      <group>
        {/* Superior vena cava - large vein entering right atrium from top */}
        <mesh position={[0.7, 2.0, 0.3]} rotation={[0.15, 0, -0.2]} castShadow>
          <cylinderGeometry args={[0.30, 0.32, 1.5, 28]} />
          <meshStandardMaterial
            color="#6b1a1a"
            roughness={0.4}
            metalness={0.2}
            emissive="#4a0f0f"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Inferior vena cava - enters right atrium from bottom */}
        <mesh position={[0.8, -1.0, 0.3]} rotation={[0.25, 0, 0.1]} castShadow>
          <cylinderGeometry args={[0.32, 0.34, 1.6, 28]} />
          <meshStandardMaterial
            color="#5f1515"
            roughness={0.4}
            metalness={0.2}
            emissive="#4a0f0f"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Pulmonary veins (4 veins from lungs to left atrium) - oxygenated blood (brighter red) */}
        <mesh position={[-1.4, 1.4, -0.5]} rotation={[0.2, 0, -0.4]} castShadow>
          <cylinderGeometry args={[0.20, 0.22, 1.1, 24]} />
          <meshStandardMaterial
            color="#a01a1a"
            roughness={0.35}
            metalness={0.25}
            emissive="#7a1414"
            emissiveIntensity={0.2}
          />
        </mesh>
        <mesh position={[-1.2, 1.6, 0.2]} rotation={[0.3, 0.15, -0.5]} castShadow>
          <cylinderGeometry args={[0.19, 0.21, 1.0, 24]} />
          <meshStandardMaterial
            color="#a01a1a"
            roughness={0.35}
            metalness={0.25}
            emissive="#7a1414"
            emissiveIntensity={0.2}
          />
        </mesh>
        <mesh position={[-1.5, 1.3, 0.1]} rotation={[0.25, -0.1, -0.45]} castShadow>
          <cylinderGeometry args={[0.19, 0.21, 1.0, 24]} />
          <meshStandardMaterial
            color="#a01a1a"
            roughness={0.35}
            metalness={0.25}
            emissive="#7a1414"
            emissiveIntensity={0.2}
          />
        </mesh>
        <mesh position={[-1.3, 1.5, -0.3]} rotation={[0.2, 0.1, -0.5]} castShadow>
          <cylinderGeometry args={[0.20, 0.22, 1.1, 24]} />
          <meshStandardMaterial
            color="#a01a1a"
            roughness={0.35}
            metalness={0.25}
            emissive="#7a1414"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      {/* Major vessels - bright red arteries (oxygenated blood) */}
      <group>
        {/* Aorta - largest artery, exits from left ventricle, curves upward and arches */}
        <mesh position={[-0.4, 1.2, -0.1]} rotation={[0.1, 0, 0.25]} castShadow>
          <cylinderGeometry args={[0.38, 0.40, 1.4, 32]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.3}
            metalness={0.3}
            emissive="#b91c1c"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Aortic arch - curves over the heart (anatomically correct position) */}
        <mesh position={[0.3, 2.3, -0.2]} rotation={[0.2, 0.3, 1.1]} castShadow>
          <torusGeometry args={[0.75, 0.35, 24, 48, Math.PI]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.3}
            metalness={0.3}
            emissive="#b91c1c"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Ascending aorta - continuation from arch */}
        <mesh position={[0.5, 2.8, -0.1]} rotation={[0.1, 0, -0.1]} castShadow>
          <cylinderGeometry args={[0.32, 0.34, 0.8, 28]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.3}
            metalness={0.3}
            emissive="#b91c1c"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Pulmonary artery - exits from right ventricle, branches to lungs */}
        <mesh position={[0.6, 1.4, 0.7]} rotation={[0.15, 0.25, -0.25]} castShadow>
          <cylinderGeometry args={[0.32, 0.35, 1.3, 28]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.3}
            metalness={0.3}
            emissive="#b91c1c"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Pulmonary artery trunk - before branching */}
        <mesh position={[0.8, 2.0, 0.9]} rotation={[0.25, 0.4, -0.4]} castShadow>
          <cylinderGeometry args={[0.30, 0.32, 0.6, 26]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.3}
            metalness={0.3}
            emissive="#b91c1c"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Right pulmonary artery branch */}
        <mesh position={[1.2, 2.3, 1.1]} rotation={[0.35, 0.5, -0.5]} castShadow>
          <cylinderGeometry args={[0.24, 0.26, 1.1, 24]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.3}
            metalness={0.3}
            emissive="#b91c1c"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Left pulmonary artery branch */}
        <mesh position={[0.4, 2.2, 1.2]} rotation={[0.3, -0.3, -0.2]} castShadow>
          <cylinderGeometry args={[0.23, 0.25, 1.0, 24]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.3}
            metalness={0.3}
            emissive="#b91c1c"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Heart valves - anatomically positioned (subtle, realistic) */}
      <group>
        {/* Aortic valve - between left ventricle and aorta */}
        <mesh position={[-0.3, 1.0, -0.1]} rotation={[0, 0, 0.2]} castShadow>
          <torusGeometry args={[0.35, 0.04, 12, 28]} />
          <meshStandardMaterial
            color="#d4a574"
            roughness={0.4}
            metalness={0.3}
            emissive="#b8956a"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Mitral valve - between left atrium and left ventricle */}
        <mesh position={[-0.45, 0.4, -0.15]} rotation={[0.3, 0, 0.1]} castShadow>
          <torusGeometry args={[0.4, 0.04, 12, 28]} />
          <meshStandardMaterial
            color="#d4a574"
            roughness={0.4}
            metalness={0.3}
            emissive="#b8956a"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Pulmonary valve - between right ventricle and pulmonary artery */}
        <mesh position={[0.5, 1.2, 0.6]} rotation={[0.2, 0.3, -0.2]} castShadow>
          <torusGeometry args={[0.30, 0.04, 12, 28]} />
          <meshStandardMaterial
            color="#d4a574"
            roughness={0.4}
            metalness={0.3}
            emissive="#b8956a"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Tricuspid valve - between right atrium and right ventricle */}
        <mesh position={[0.4, 0.5, 0.35]} rotation={[0.25, -0.2, 0.1]} castShadow>
          <torusGeometry args={[0.35, 0.04, 12, 28]} />
          <meshStandardMaterial
            color="#d4a574"
            roughness={0.4}
            metalness={0.3}
            emissive="#b8956a"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      {/* Coronary arteries - highly visible surface vessels supplying heart muscle */}
      <group>
        {/* Left main coronary artery - wraps around anterior surface */}
        <mesh position={[-0.2, 0.5, 1.15]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.12, 20, 72, Math.PI * 1.6]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={0.6}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Left anterior descending (LAD) artery - prominent on anterior surface */}
        <mesh position={[-0.4, -0.1, 1.1]} rotation={[0.15, 0.25, 0]}>
          <cylinderGeometry args={[0.10, 0.09, 1.8, 20]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={0.6}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Right coronary artery (RCA) - wraps around right side */}
        <mesh position={[0.4, -0.2, 1.05]} rotation={[0.1, -0.3, 0]}>
          <cylinderGeometry args={[0.10, 0.09, 1.6, 20]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={0.6}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Circumflex artery - wraps around left side */}
        <mesh position={[-0.9, 0.3, 0.05]} rotation={[0, Math.PI / 2, 0.3]}>
          <torusGeometry args={[0.65, 0.10, 18, 56, Math.PI * 1.2]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={0.6}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Diagonal branches from LAD */}
        <mesh position={[-0.3, 0.3, 1.08]} rotation={[0.2, 0.3, 0.4]}>
          <cylinderGeometry args={[0.08, 0.07, 0.6, 16]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={0.5}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[-0.35, 0.0, 1.08]} rotation={[0.15, 0.25, 0.3]}>
          <cylinderGeometry args={[0.08, 0.07, 0.5, 16]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={0.5}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Posterior descending artery */}
        <mesh position={[0.2, -0.8, 0.8]} rotation={[0.3, -0.2, 0.1]}>
          <cylinderGeometry args={[0.09, 0.08, 1.2, 18]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={0.5}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Coronary veins - darker, less prominent */}
        <mesh position={[-0.5, 0.2, 1.05]} rotation={[0.1, 0.2, -0.2]}>
          <cylinderGeometry args={[0.07, 0.06, 0.8, 16]} />
          <meshStandardMaterial
            color="#6b1a1a"
            emissive="#4a0f0f"
            emissiveIntensity={0.3}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0.3, -0.5, 1.0]} rotation={[0.15, -0.25, 0.1]}>
          <cylinderGeometry args={[0.07, 0.06, 0.9, 16]} />
          <meshStandardMaterial
            color="#6b1a1a"
            emissive="#4a0f0f"
            emissiveIntensity={0.3}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Risk zones */}
      <RiskZone position={[-0.5, 1.5, 0]} color="#fbbf24" label="Valve calcification" />
      <RiskZone position={[0.6, 0.2, 0.8]} color="#f97316" label="Pression élevée" />

      {/* Blood flow particles */}
      <BloodFlowParticles />
    </group>
  )
}

function RiskZone({ position, color, label }: { position: [number, number, number]; color: string; label: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 3) * 0.2
      meshRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.25, 16, 16]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} />
    </mesh>
  )
}

function BloodFlowParticles() {
  const particlesRef = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array

      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += 0.015
        if (positions[i + 1] > 2.5) {
          positions[i + 1] = -2
        }
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  const particleCount = 150
  const positions = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2
    const radius = Math.random() * 1.2
    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = Math.random() * 4 - 2
    positions[i * 3 + 2] = Math.sin(angle) * radius
  }

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#ff6b81" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export function Heart3DVisualization() {
  const [rotation, setRotation] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const [heartRate, setHeartRate] = useState(72)
  const [bloodPressure] = useState({ systolic: 128, diastolic: 82 })

  return (
    <div className="space-y-4">
      <div className="relative aspect-square bg-secondary/30 rounded-lg overflow-hidden">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 0, 6]} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow color="#ffffff" />
          <directionalLight position={[-3, 4, -3]} intensity={0.6} color="#ffffff" />
          <pointLight position={[0, 2, 4]} intensity={0.8} color="#ffffff" />
          <spotLight position={[0, 8, 0]} angle={0.5} penumbra={1} intensity={1.2} castShadow />

          <AnatomicalHeart rotation={isPlaying ? rotation : 0} animationSpeed={(heartRate / 60) * 2 * Math.PI} />

          <OrbitControls enableZoom={true} enablePan={false} minDistance={4} maxDistance={12} />
        </Canvas>

        {/* Overlay data indicators */}
        <div className="absolute top-4 left-4 space-y-2 pointer-events-none">
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-primary text-primary">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
            FC: {heartRate.toFixed(0)} BPM
          </Badge>
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm border-warning text-warning">
            PA: {bloodPressure.systolic}/{bloodPressure.diastolic} mmHg
          </Badge>
        </div>

        {/* Risk indicators */}
        <div className="absolute top-4 right-4 space-y-2 pointer-events-none">
          <Badge variant="outline" className="bg-destructive/20 backdrop-blur-sm border-destructive text-destructive">
            Risque: Valve aortique
          </Badge>
          <Badge variant="outline" className="bg-warning/20 backdrop-blur-sm border-warning text-warning">
            Attention: Pression élevée
          </Badge>
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-primary"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8 bg-transparent"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
          <RotateCw className="w-4 h-4" />
        </Button>
        <div className="flex-1 px-2">
          <Slider
            value={[rotation * 50]}
            max={100}
            step={1}
            className="w-full"
            onValueChange={(val) => setRotation(val[0] / 50)}
          />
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
