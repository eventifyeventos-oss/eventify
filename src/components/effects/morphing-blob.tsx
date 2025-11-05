"use client"

import { useEffect, useRef } from "react"

interface MorphingBlobProps {
  className?: string
  color?: string
}

export function MorphingBlob({
  className = "",
  color = "#D4AE2F",
}: MorphingBlobProps) {
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const path = pathRef.current
    if (!path) return

    let animationId: number
    let time = 0

    const animate = () => {
      time += 0.02

      const points = []
      const numPoints = 6
      const radius = 100

      for (let i = 0; i < numPoints; i++) {
        const angle = (i / numPoints) * Math.PI * 2
        const noise = Math.sin(time + i) * 20
        const x = Math.cos(angle) * (radius + noise) + 150
        const y = Math.sin(angle) * (radius + noise) + 150
        points.push([x, y])
      }

      // Create smooth curve through points
      let pathData = `M ${points[0][0]} ${points[0][1]}`

      for (let i = 0; i < points.length; i++) {
        const current = points[i]
        const next = points[(i + 1) % points.length]
        const controlX = (current[0] + next[0]) / 2
        const controlY = (current[1] + next[1]) / 2

        pathData += ` Q ${current[0]} ${current[1]} ${controlX} ${controlY}`
      }

      pathData += " Z"
      path.setAttribute("d", pathData)

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  return (
    <svg
      className={`absolute ${className}`}
      width="300"
      height="300"
      viewBox="0 0 300 300"
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path ref={pathRef} fill={color} opacity="0.3" filter="url(#glow)" />
    </svg>
  )
}
