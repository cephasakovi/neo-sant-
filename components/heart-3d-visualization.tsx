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

  return (
    <group ref={heartRef} position={[0, 0, 0]}>
      {/* Main heart shape - realistic proportions */}
      <group>
        {/* Left ventricle - main pumping chamber (thicker muscle) */}
        <mesh position={[-0.6, -0.3, 0]} castShadow receiveShadow>
          <sphereGeometry args={[1.1, 40, 40]} />
          <meshStandardMaterial
            color="#b91c1c"
            roughness={0.4}
            metalness={0.3}
            emissive="#7f1d1d"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Right ventricle (crescent shape wrapping around left) */}
        <mesh position={[0.4, -0.2, 0.6]} castShadow receiveShadow rotation={[0, 0.3, 0]}>
          <sphereGeometry args={[0.9, 40, 40, 0, Math.PI * 1.3]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.35}
            metalness={0.3}
            emissive="#991b1b"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Left atrium */}
        <mesh position={[-1, 1.2, -0.3]} castShadow receiveShadow>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial
            color="#c92a3a"
            roughness={0.4}
            metalness={0.25}
            emissive="#7a1a2e"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Right atrium */}
        <mesh position={[0.8, 1.3, 0.3]} castShadow receiveShadow>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial
            color="#d63a4a"
            roughness={0.4}
            metalness={0.25}
            emissive="#8b2540"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Heart apex - pointed bottom */}
        <mesh position={[-0.3, -1.7, 0.1]} rotation={[0, 0, 0.2]} castShadow receiveShadow>
          <coneGeometry args={[0.8, 1.3, 32]} />
          <meshStandardMaterial
            color="#b91c1c"
            roughness={0.45}
            metalness={0.3}
            emissive="#7f1d1d"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      {/* Septum - dividing wall */}
      <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.25, 2.2, 1.2]} />
        <meshStandardMaterial color="#991b1b" roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Major vessels - blue veins */}
      <group>
        {/* Superior vena cava - large vein entering right atrium */}
        <mesh position={[1.3, 2.2, 0.4]} rotation={[0.2, 0, -0.25]} castShadow>
          <cylinderGeometry args={[0.25, 0.28, 1.6, 24]} />
          <meshStandardMaterial
            color="#1e40af"
            roughness={0.3}
            metalness={0.4}
            emissive="#1e3a8a"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Inferior vena cava */}
        <mesh position={[1, -1.2, 0.4]} rotation={[0.3, 0, 0.15]} castShadow>
          <cylinderGeometry args={[0.27, 0.3, 1.8, 24]} />
          <meshStandardMaterial
            color="#1e3a8a"
            roughness={0.3}
            metalness={0.4}
            emissive="#1e3a8a"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Pulmonary veins (4 veins from lungs to left atrium) */}
        <mesh position={[-1.5, 1.5, -0.6]} rotation={[0.2, 0, -0.5]} castShadow>
          <cylinderGeometry args={[0.18, 0.2, 1, 20]} />
          <meshStandardMaterial
            color="#2563eb"
            roughness={0.3}
            metalness={0.35}
            emissive="#1e40af"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh position={[-1.3, 1.7, 0.1]} rotation={[0.4, 0.2, -0.6]} castShadow>
          <cylinderGeometry args={[0.17, 0.19, 0.9, 20]} />
          <meshStandardMaterial
            color="#2563eb"
            roughness={0.3}
            metalness={0.35}
            emissive="#1e40af"
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      {/* Major vessels - red arteries */}
      <group>
        {/* Aorta - largest artery, curves upward from left ventricle */}
        <mesh position={[-0.5, 1.5, -0.2]} rotation={[0, 0, 0.3]} castShadow>
          <cylinderGeometry args={[0.32, 0.35, 1.6, 28]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.25}
            metalness={0.45}
            emissive="#b91c1c"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Aortic arch - curves over heart */}
        <mesh position={[0.2, 2.5, -0.3]} rotation={[0.3, 0.2, 1.2]} castShadow>
          <torusGeometry args={[0.7, 0.3, 20, 40, Math.PI]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.25}
            metalness={0.45}
            emissive="#b91c1c"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Pulmonary artery - from right ventricle to lungs */}
        <mesh position={[0.7, 1.7, 0.8]} rotation={[0.2, 0.3, -0.3]} castShadow>
          <cylinderGeometry args={[0.28, 0.31, 1.4, 26]} />
          <meshStandardMaterial
            color="#ef4444"
            roughness={0.28}
            metalness={0.42}
            emissive="#dc2626"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Pulmonary artery branches */}
        <mesh position={[1.1, 2.4, 1]} rotation={[0.4, 0.5, -0.6]} castShadow>
          <cylinderGeometry args={[0.2, 0.22, 1, 22]} />
          <meshStandardMaterial
            color="#ef4444"
            roughness={0.28}
            metalness={0.4}
            emissive="#dc2626"
            emissiveIntensity={0.3}
          />
        </mesh>
        <mesh position={[0.3, 2.3, 1.2]} rotation={[0.3, -0.4, -0.2]} castShadow>
          <cylinderGeometry args={[0.19, 0.21, 0.95, 22]} />
          <meshStandardMaterial
            color="#ef4444"
            roughness={0.28}
            metalness={0.4}
            emissive="#dc2626"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Coronary arteries - surface vessels supplying heart muscle */}
      <group>
        {/* Left coronary artery wrapping around */}
        <mesh position={[-0.2, 0.5, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.08, 16, 64, Math.PI * 1.6]} />
          <meshStandardMaterial
            color="#b91c1c"
            emissive="#7f1d1d"
            emissiveIntensity={0.5}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>

        {/* Left anterior descending artery */}
        <mesh position={[-0.4, -0.1, 1.05]} rotation={[0.15, 0.25, 0]}>
          <cylinderGeometry args={[0.07, 0.06, 1.8, 16]} />
          <meshStandardMaterial
            color="#991b1b"
            emissive="#7f1d1d"
            emissiveIntensity={0.45}
            metalness={0.55}
            roughness={0.25}
          />
        </mesh>

        {/* Right coronary artery */}
        <mesh position={[0.4, -0.2, 1]} rotation={[0.1, -0.3, 0]}>
          <cylinderGeometry args={[0.07, 0.06, 1.6, 16]} />
          <meshStandardMaterial
            color="#991b1b"
            emissive="#7f1d1d"
            emissiveIntensity={0.45}
            metalness={0.55}
            roughness={0.25}
          />
        </mesh>

        {/* Circumflex artery */}
        <mesh position={[-0.9, 0.3, 0]} rotation={[0, Math.PI / 2, 0.3]}>
          <torusGeometry args={[0.6, 0.07, 14, 48, Math.PI * 1.2]} />
          <meshStandardMaterial
            color="#991b1b"
            emissive="#7f1d1d"
            emissiveIntensity={0.4}
            metalness={0.55}
            roughness={0.25}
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
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow color="#ffffff" />
          <pointLight position={[-4, 4, 4]} intensity={1} color="#3b82f6" />
          <pointLight position={[4, -4, -4]} intensity={0.8} color="#ef4444" />
          <spotLight position={[0, 10, 0]} angle={0.4} penumbra={1} intensity={1.5} castShadow />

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
