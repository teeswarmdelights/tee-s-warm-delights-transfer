'use client'

import Image from 'next/image'
import { useEffect, useRef, type RefObject } from 'react'

type ProductSceneProps = {
  image: string
  storyRef: RefObject<HTMLDivElement | null>
}

type Pose = { x: number; y: number; size: number; roll: number }

const desktopPoses: Pose[] = [
  { x: 0.72, y: 0.5, size: 0.56, roll: 7 },
  { x: 0.73, y: 0.58, size: 0.67, roll: 12 },
  { x: 0.28, y: 0.5, size: 0.56, roll: -5 },
  { x: 0.7, y: 0.55, size: 0.62, roll: 18 },
]

const mobilePoses: Pose[] = [
  { x: 0.56, y: 0.69, size: 0.31, roll: 7 },
  { x: 0.55, y: 0.73, size: 0.35, roll: 12 },
  { x: 0.45, y: 0.73, size: 0.32, roll: -5 },
  { x: 0.55, y: 0.73, size: 0.35, roll: 18 },
]

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function lerp(from: number, to: number, amount: number) {
  return from + (to - from) * amount
}

function easeInOutCubic(value: number) {
  return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2
}

export default function ProductScene({ image, storyRef }: ProductSceneProps) {
  const visualRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const updatePose = () => {
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        frame = 0
        const visual = visualRef.current
        const story = storyRef.current
        if (!visual || !story) return

        const storyTop = story.getBoundingClientRect().top + window.scrollY
        const viewportHeight = Math.max(1, window.innerHeight)
        const progress = clamp((window.scrollY - storyTop) / viewportHeight, 0, 3)
        const segment = Math.min(2, Math.floor(progress))
        const localProgress = clamp(progress - segment, 0, 1)
        const easedProgress = progress >= 3
          ? 1
          : easeInOutCubic(clamp((localProgress - 0.04) / 0.68, 0, 1))
        const poses = window.innerWidth < 820 || window.innerHeight / window.innerWidth > 1.25
          ? mobilePoses
          : desktopPoses
        const from = poses[segment]
        const to = poses[segment + 1]
        const pose = {
          x: lerp(from.x, to.x, easedProgress),
          y: lerp(from.y, to.y, easedProgress),
          size: lerp(from.size, to.size, easedProgress),
          roll: lerp(from.roll, to.roll, easedProgress),
        }
        const baseSize = poses === mobilePoses ? 0.33 : 0.6

        visual.style.left = `${pose.x * 100}%`
        visual.style.top = `${pose.y * 100}%`
        visual.style.setProperty('--pose-scale', `${pose.size / baseSize}`)
        visual.style.setProperty('--pose-roll', `${pose.roll}deg`)
      })
    }

    updatePose()
    window.addEventListener('scroll', updatePose, { passive: true })
    window.addEventListener('resize', updatePose)

    return () => {
      window.removeEventListener('scroll', updatePose)
      window.removeEventListener('resize', updatePose)
      if (frame) window.cancelAnimationFrame(frame)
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
