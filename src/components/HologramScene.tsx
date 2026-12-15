import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, Stars } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'
import type { ThemeId } from '../types'

const palettes: Record<ThemeId, { primary: string; secondary: string }> = {
  royal: { primary: '#8f5cff', secondary: '#ffd875' },
  pink: { primary: '#ff70a6', secondary: '#ffe0ec' },
  blue: { primary: '#3979ff', secondary: '#74efff' },
  cosmic: { primary: '#b56cff', secondary: '#65e8ff' },
}

function GraduationCap({ theme, stage }: { theme: ThemeId; stage: number }) {
  const group = useRef<THREE.Group>(null)
  const { primary, secondary } = palettes[theme]
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.elapsedTime * 0.16
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12
  })
  return (
    <Float speed={1.4} floatIntensity={0.5}>
      <group ref={group} scale={stage === 1 ? 1 : 0.72} position={[0, stage >= 2 ? 1.7 : 0, 0]}>
        <mesh rotation={[0, 0, 0]} castShadow>
          <boxGeometry args={[2.25, 0.16, 2.25]} />
          <meshStandardMaterial color={primary} metalness={0.75} roughness={0.18} />
        </mesh>
        <mesh position={[0, -0.38, 0]} castShadow>
          <cylinderGeometry args={[0.92, 1.05, 0.7, 32]} />
          <meshStandardMaterial color="#141026" metalness={0.25} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.12, -1.05]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.09, 0.025, 10, 24]} />
          <meshStandardMaterial color={secondary} emissive={secondary} emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[0, 0.1, -1.58]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.11, 0.55, 12]} />
          <meshStandardMaterial color={secondary} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  )
}

function Petals({ theme, stage }: { theme: ThemeId; stage: number }) {
  const petals = useRef<THREE.Group>(null)
  const color = palettes[theme].secondary
  useFrame((state) => {
    if (petals.current) petals.current.rotation.y = state.clock.elapsedTime * 0.08
  })
  if (stage < 3) return null
  return (
    <group ref={petals}>
      {Array.from({ length: 18 }).map((_, index) => {
        const angle = (index / 18) * Math.PI * 2
        return (
          <mesh key={index} position={[Math.cos(angle) * (1.8 + (index % 3) * 0.35), -0.8 + (index % 4) * 0.45, Math.sin(angle) * 1.5]} rotation={[0.8, angle, angle]}>
            <sphereGeometry args={[0.11, 10, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.45} />
          </mesh>
        )
      })}
    </group>
  )
}

export default function HologramScene({ theme, stage }: { theme: ThemeId; stage: number }) {
  const palette = palettes[theme]
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.5], fov: 42 }} gl={{ alpha: true, antialias: true }}>
      <fog attach="fog" args={['#080514', 5, 11]} />
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 4, 4]} intensity={18} color={palette.secondary} />
      <pointLight position={[-3, -2, 3]} intensity={12} color={palette.primary} />
      <Stars radius={30} depth={20} count={reducedMotion ? 150 : 500} factor={2} saturation={0.4} fade />
      <Sparkles count={reducedMotion ? 30 : 90} scale={[7, 5, 5]} size={1.5} speed={reducedMotion ? 0 : 0.35} color={palette.secondary} />
      <GraduationCap theme={theme} stage={stage} />
      <Petals theme={theme} stage={stage} />
    </Canvas>
  )
}
