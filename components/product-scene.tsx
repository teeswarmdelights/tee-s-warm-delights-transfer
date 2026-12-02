'use client'

import { Environment } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import Image from 'next/image'
import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import {
  ACESFilmicToneMapping,
  BufferGeometry,
  Float32BufferAttribute,
  MathUtils,
  SRGBColorSpace,
  type Group,
} from 'three'
import type { ProductKind } from '@/lib/bakery-products'

type ProductSceneProps = {
  kind: ProductKind
  image: string
  storyRef: RefObject<HTMLDivElement | null>
}

type Pose = { x: number; y: number; h: number; roll: number; pitch: number }

const desktopPoses: Pose[] = [
  { x: 0.72, y: 0.5, h: 0.56, roll: 7, pitch: 16 },
  { x: 0.73, y: 0.58, h: 0.67, roll: 12, pitch: 10 },
  { x: 0.28, y: 0.5, h: 0.56, roll: -5, pitch: -4 },
  { x: 0.7, y: 0.55, h: 0.62, roll: 18, pitch: -12 },
]

const mobilePoses: Pose[] = [
  { x: 0.56, y: 0.69, h: 0.31, roll: 7, pitch: 16 },
  { x: 0.55, y: 0.73, h: 0.35, roll: 12, pitch: 10 },
  { x: 0.45, y: 0.73, h: 0.32, roll: -5, pitch: -4 },
  { x: 0.55, y: 0.73, h: 0.35, roll: 18, pitch: -12 },
]

function easeInOutCubic(value: number) {
  return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2
}

function Cookie({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  color = '#d49a5a',
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  color?: string
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.52, 0.52, 0.16, 48, 1]} />
        <meshStandardMaterial color={color} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.085, 0]} castShadow>
        <cylinderGeometry args={[0.44, 0.44, 0.025, 48]} />
        <meshStandardMaterial color="#e8bc7d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.104, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusKnotGeometry args={[0.17, 0.045, 72, 8, 2, 3]} />
        <meshStandardMaterial color="#bd7840" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.098, 0]}>
        <torusGeometry args={[0.37, 0.012, 8, 48]} />
        <meshStandardMaterial color="#f1d39e" roughness={0.78} />
      </mesh>
    </group>
  )
}

function Muffin({ position = [0, 0, 0] as [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, -0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.43, 0.32, 0.5, 24, 1]} />
        <meshStandardMaterial color="#dfc1a3" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.12, 0]} scale={[1, 0.78, 1]} castShadow receiveShadow>
        <sphereGeometry args={[0.45, 32, 24]} />
        <meshStandardMaterial color="#b96e3b" roughness={0.92} />
      </mesh>
      <mesh position={[0.13, 0.35, 0.13]} scale={[0.13, 0.07, 0.11]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#703f2f" roughness={0.78} />
      </mesh>
      <mesh position={[-0.15, 0.34, -0.12]} scale={[0.1, 0.06, 0.09]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial color="#74452f" roughness={0.78} />
      </mesh>
    </group>
  )
}

function QueenCake({ position = [0, 0, 0] as [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, -0.13, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.34, 0.52, 28, 1]} />
        <meshStandardMaterial color="#e5c5a1" roughness={0.87} />
      </mesh>
      <mesh position={[0, 0.16, 0]} scale={[1, 0.74, 1]} castShadow receiveShadow>
        <sphereGeometry args={[0.43, 32, 24]} />
        <meshStandardMaterial color="#d49a61" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.47, 0]} castShadow>
        <sphereGeometry args={[0.12, 20, 16]} />
        <meshStandardMaterial color="#f5e6ce" roughness={0.58} />
      </mesh>
      <mesh position={[0.08, 0.54, 0.025]} castShadow>
        <sphereGeometry args={[0.055, 16, 12]} />
        <meshStandardMaterial color="#b96455" roughness={0.55} />
      </mesh>
    </group>
  )
}

function Scone({ position = [0, 0, 0] as [number, number, number], rotation = [0, 0, 0] as [number, number, number], scale = 1 }: { position?: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh scale={[0.76, 0.54, 0.72]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color="#d49758" roughness={0.96} flatShading />
      </mesh>
      <mesh position={[0, 0.25, 0]} scale={[0.4, 0.18, 0.38]} castShadow>
        <sphereGeometry args={[0.55, 18, 12]} />
        <meshStandardMaterial color="#efc487" roughness={0.94} />
      </mesh>
    </group>
  )
}

function CoconutFlecks() {
  const geometry = useMemo(() => {
    const count = 92
    const points = new Float32Array(count * 3)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    for (let index = 0; index < count; index += 1) {
      const y = 1 - (index / (count - 1)) * 2
      const radius = Math.sqrt(1 - y * y)
      const angle = goldenAngle * index
      points[index * 3] = Math.cos(angle) * radius * 0.405
      points[index * 3 + 1] = y * 0.405
      points[index * 3 + 2] = Math.sin(angle) * radius * 0.405
    }

    const nextGeometry = new BufferGeometry()
    nextGeometry.setAttribute('position', new Float32BufferAttribute(points, 3))
    return nextGeometry
  }, [])

  return (
    <points geometry={geometry}>
      <pointsMaterial color="#fffaf0" size={0.035} sizeAttenuation />
    </points>
  )
}

function Snowball({ position = [0, 0, 0] as [number, number, number], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.41, 32, 24]} />
        <meshStandardMaterial color="#f1e6d5" roughness={1} />
      </mesh>
      <CoconutFlecks />
    </group>
  )
}

function Plate() {
  return (
    <group position={[0, -0.42, 0]}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[1.05, 0.96, 0.13, 64]} />
        <meshStandardMaterial color="#f7f0e6" roughness={0.32} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.075, 0]}>
        <torusGeometry args={[0.94, 0.028, 12, 64]} />
        <meshStandardMaterial color="#c3a67b" roughness={0.42} metalness={0.25} />
      </mesh>
    </group>
  )
}

function ProductModel({ kind }: { kind: ProductKind }) {
  if (kind === 'biscuits') {
    return (
      <group>
        <Cookie position={[-0.43, -0.1, 0.05]} rotation={[0.18, 0.1, -0.12]} scale={0.82} color="#bf7744" />
        <Cookie position={[0.38, -0.04, 0.05]} rotation={[-0.1, 0.25, 0.08]} scale={0.92} color="#d9a05e" />
        <Cookie position={[0, 0.34, -0.2]} rotation={[0.12, -0.1, 0.18]} scale={0.76} color="#d49655" />
        <Cookie position={[-0.3, 0.18, 0.56]} rotation={[0.2, 0.15, 0.13]} scale={0.63} color="#c98248" />
      </group>
    )
  }

  if (kind === 'muffins') {
    return (
      <group>
        <Muffin position={[-0.44, -0.02, 0.12]} />
        <Muffin position={[0.4, 0.06, -0.06]} />
        <Muffin position={[0, 0.52, -0.34]} />
      </group>
    )
  }

  if (kind === 'queen-cakes') {
    return (
      <group>
        <QueenCake position={[-0.46, -0.05, 0.05]} />
        <QueenCake position={[0.42, 0.04, -0.06]} />
        <QueenCake position={[0, 0.53, -0.38]} />
      </group>
    )
  }

  if (kind === 'scones') {
    return (
      <group>
        <Scone position={[-0.38, 0.04, 0.03]} rotation={[0.08, 0.2, -0.16]} />
        <Scone position={[0.38, 0.12, -0.02]} rotation={[-0.12, -0.14, 0.18]} />
        <Scone position={[0, 0.38, -0.38]} rotation={[0.18, 0.3, -0.05]} scale={0.82} />
      </group>
    )
  }

  if (kind === 'snowballs') {
    return (
      <group>
        <Snowball position={[-0.43, 0, 0.02]} scale={0.92} />
        <Snowball position={[0.4, 0.03, -0.08]} scale={1.04} />
        <Snowball position={[0, 0.48, -0.34]} scale={0.84} />
      </group>
    )
  }

  return (
    <group>
      <Plate />
      <Cookie position={[-0.48, 0.02, 0.08]} scale={0.66} color="#bf7744" />
      <Cookie position={[0.38, 0.08, -0.08]} scale={0.7} color="#d9a05e" />
      <Snowball position={[0.03, 0.24, 0.43]} scale={0.65} />
      <Muffin position={[0.1, -0.02, -0.42]} />
    </group>
  )
}

function AnimatedProduct({ kind, storyRef }: Pick<ProductSceneProps, 'kind' | 'storyRef'>) {
  const groupRef = useRef<Group>(null)
  const reducedMotion = useRef(false)
  const startTime = useRef<number | null>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => { reducedMotion.current = media.matches }
    updatePreference()
    media.addEventListener('change', updatePreference)
    return () => media.removeEventListener('change', updatePreference)
  }, [])

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return

    const now = state.clock.elapsedTime
    startTime.current ??= now
    const reduce = reducedMotion.current
    const intro = reduce ? 1 : MathUtils.clamp((now - startTime.current) / 0.9, 0, 1)
    const viewportHeight = state.viewport.height
    const viewportWidth = state.viewport.width
    const storyTop = storyRef.current
      ? storyRef.current.getBoundingClientRect().top + window.scrollY
      : 0
    const viewHeight = Math.max(1, window.innerHeight)
    const scrollProgress = MathUtils.clamp((window.scrollY - storyTop) / viewHeight, 0, 3)
    const segment = Math.min(2, Math.floor(scrollProgress))
    const local = MathUtils.clamp(scrollProgress - segment, 0, 1)
    const eased = scrollProgress >= 3 ? 1 : easeInOutCubic(MathUtils.clamp((local - 0.04) / 0.68, 0, 1))
    const poses = state.size.width < 820 || state.size.height / state.size.width > 1.25 ? mobilePoses : desktopPoses
    const from = poses[segment]
    const to = poses[segment + 1]
    const pose = {
      x: MathUtils.lerp(from.x, to.x, eased),
      y: MathUtils.lerp(from.y, to.y, eased),
      h: MathUtils.lerp(from.h, to.h, eased),
      roll: MathUtils.lerp(from.roll, to.roll, eased),
      pitch: MathUtils.lerp(from.pitch, to.pitch, eased),
    }

    const targetX = (pose.x - 0.5) * viewportWidth
    const targetY = (0.5 - pose.y) * viewportHeight + (1 - intro) * -2.6
    const targetScale = (pose.h * viewportHeight / 2.1) * intro
    const damping = 1 - Math.exp(-delta * 7.5)

    group.position.x = MathUtils.lerp(group.position.x, targetX, damping)
    group.position.y = MathUtils.lerp(group.position.y, targetY, damping)
    group.scale.setScalar(MathUtils.lerp(group.scale.x, targetScale, damping))
    group.rotation.x = MathUtils.lerp(group.rotation.x, MathUtils.degToRad(pose.pitch), damping)
    group.rotation.z = MathUtils.lerp(group.rotation.z, MathUtils.degToRad(pose.roll), damping)

    if (!reduce) group.rotation.y += delta * Math.PI / 2
  })

  return (
    <group ref={groupRef}>
      <ProductModel kind={kind} />
    </group>
  )
}

function ProductPhotoFallback({ image, storyRef }: Pick<ProductSceneProps, 'image' | 'storyRef'>) {
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updatePose = () => {
      const visual = visualRef.current
      const story = storyRef.current
      if (!visual || !story) return

      const storyTop = story.getBoundingClientRect().top + window.scrollY
      const height = Math.max(1, window.innerHeight)
      const progress = MathUtils.clamp((window.scrollY - storyTop) / height, 0, 3)
      const segment = Math.min(2, Math.floor(progress))
      const local = MathUtils.clamp(progress - segment, 0, 1)
      const eased = progress >= 3 ? 1 : easeInOutCubic(MathUtils.clamp((local - 0.04) / 0.68, 0, 1))
      const poses = window.innerWidth < 820 || window.innerHeight / window.innerWidth > 1.25 ? mobilePoses : desktopPoses
      const from = poses[segment]
      const to = poses[segment + 1]
      const pose = {
        x: MathUtils.lerp(from.x, to.x, eased),
        y: MathUtils.lerp(from.y, to.y, eased),
        h: MathUtils.lerp(from.h, to.h, eased),
      }
      const baseHeight = poses === mobilePoses ? 0.33 : 0.6
      visual.style.left = `${pose.x * 100}%`
      visual.style.top = `${pose.y * 100}%`
      visual.style.setProperty('--pose-scale', `${pose.h / baseHeight}`)
    }

    updatePose()
    window.addEventListener('scroll', updatePose, { passive: true })
    window.addEventListener('resize', updatePose)
    return () => {
      window.removeEventListener('scroll', updatePose)
      window.removeEventListener('resize', updatePose)
    }
  }, [storyRef])

  return (
    <div className="product-scene-fallback" aria-hidden="true">
      <div className="product-fallback-image" ref={visualRef}>
        <Image src={image} alt="" fill unoptimized loading="eager" sizes="(max-width: 760px) 75vw, 44vw" />
      </div>
    </div>
  )
}

type SceneErrorBoundaryProps = { fallback: ReactNode; children: ReactNode }
type SceneErrorBoundaryState = { hasError: boolean }

class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  state: SceneErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

export default function ProductScene({ kind, image, storyRef }: ProductSceneProps) {
  const [webgl2Available, setWebgl2Available] = useState(false)
  const fallback = <ProductPhotoFallback image={image} storyRef={storyRef} />

  useEffect(() => {
    const canvas = document.createElement('canvas')
    let context: WebGL2RenderingContext | null = null

    try {
      context = canvas.getContext('webgl2')
    } catch {
      context = null
    }

    if (context) context.getExtension('WEBGL_lose_context')?.loseContext()
    setWebgl2Available(Boolean(context))
  }, [])

  if (!webgl2Available) return fallback

  return (
    <SceneErrorBoundary fallback={fallback}>
      <div className="product-scene-canvas" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0, 9], fov: 28, near: 0.1, far: 40 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.outputColorSpace = SRGBColorSpace
            gl.toneMapping = ACESFilmicToneMapping
            gl.toneMappingExposure = 1.15
          }}
        >
          <ambientLight intensity={1.15} />
          <directionalLight castShadow position={[2, 3, 4]} intensity={2.1} color="#fff8ef" />
          <directionalLight position={[-3, 1.5, -2]} intensity={1.2} color="#f6d6c9" />
          <Environment preset="studio" />
          <AnimatedProduct kind={kind} storyRef={storyRef} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  )
}
