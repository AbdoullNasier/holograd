import { useEffect, useRef } from 'react'
import type { ThemeId } from '../types'

interface Props {
  name: string
  theme: ThemeId
  stage: number
}

export default function ThreeFallback({ name, theme, stage }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const palette: Record<ThemeId, [string, string]> = {
      royal: ['#a66cff', '#ffd875'],
      pink: ['#ff83bd', '#ffe1ea'],
      blue: ['#62aaff', '#84efff'],
      cosmic: ['#b966ff', '#67e8f9'],
    }
    const [primary, secondary] = palette[theme]
    let frame = 0
    let animation = 0
    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const width = rect?.width ?? canvas.clientWidth
      const height = rect?.height ?? canvas.clientHeight
      if (canvas.width !== width * devicePixelRatio || canvas.height !== height * devicePixelRatio) {
        canvas.width = width * devicePixelRatio
        canvas.height = height * devicePixelRatio
      }
      context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
      context.clearRect(0, 0, width, height)
      context.fillStyle = 'rgba(3, 2, 12, .15)'
      context.fillRect(0, 0, width, height)
      const centerX = width / 2
      const centerY = height * 0.42
      for (let i = 0; i < 30; i++) {
        const angle = i * 2.399 + frame * 0.002
        const radius = 30 + (i % 10) * 11
        context.fillStyle = i % 2 ? primary : secondary
        context.globalAlpha = 0.35
        context.beginPath()
        context.arc(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius * 0.55, 2, 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1
      context.textAlign = 'center'
      context.fillStyle = secondary
      context.font = `700 ${Math.min(44, width / 12)}px Georgia`
      context.fillText(stage >= 2 ? name : 'HoloGrad', centerX, centerY)
      frame++
      animation = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(animation)
  }, [name, theme, stage])

  return <canvas ref={canvasRef} className="fallback-canvas" aria-label="Graduation celebration visual" />
}
