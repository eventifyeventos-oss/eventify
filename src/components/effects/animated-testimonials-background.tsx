"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export default function AnimatedTestimonialsBackground() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Compute once to avoid repeated strict equality checks in JSX
  const isDark = theme === "dark"

  // Deterministic pseudo-random generator to avoid SSR hydration mismatches
  // and lint warnings about unstable values during render.
  const lcg = (seed: number) => {
    // Linear congruential generator constants
    const a = 1664525
    const c = 1013904223
    const m = 2 ** 32
    const x = (a * (seed + 1) + c) % m
    return x / m
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Stable IDs to avoid using array index as React keys
  const bubbleIds = [
    "bubble-alpha",
    "bubble-beta",
    "bubble-gamma",
    "bubble-delta",
    "bubble-epsilon",
    "bubble-zeta",
    "bubble-eta",
    "bubble-theta",
  ] as const

  const starIds = Array.from(
    { length: 12 },
    (_, k) => `testimonial-star-${k + 1}`
  )
  const particleIds = Array.from(
    { length: 20 },
    (_, k) => `testimonial-particle-${k + 1}`
  )
  const badgeIds = Array.from(
    { length: 6 },
    (_, k) => `testimonial-badge-${k + 1}`
  )

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Gradient Background */}
      <div
        className={`absolute inset-0 transition-all duration-700 ${
          isDark
            ? "from-night/20 via-oxford-blue/10 to-yinmn-blue/20 bg-gradient-to-br"
            : "from-isabelline/30 via-background/80 to-gold/10 bg-gradient-to-br"
        }`}
      />

      {/* Floating Speech Bubbles */}
      <div className="absolute inset-0" aria-hidden="true">
        {bubbleIds.map((bubbleId, i) => (
          <div
            key={bubbleId}
            className={`animate-float-testimonial absolute rounded-2xl transition-all duration-700 ${
              isDark
                ? "from-gold/10 to-yinmn-blue/20 border-gold/20 border bg-gradient-to-br"
                : "to-gold/20 border-gold/30 border bg-gradient-to-br from-white/40"
            }`}
            style={{
              left: `${15 + i * 12}%`,
              top: `${10 + (i % 3) * 30}%`,
              width: `${60 + (i % 3) * 20}px`,
              height: `${40 + (i % 2) * 15}px`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + (i % 3)}s`,
            }}
          >
            {/* Bubble tail */}
            <div
              className={`absolute -bottom-2 left-4 h-0 w-0 border-t-[8px] border-r-[8px] border-l-[8px] border-transparent transition-colors duration-700 ${
                isDark ? "border-t-gold/10" : "border-t-white/40"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Rating Stars */}
      <div className="absolute inset-0" aria-hidden="true">
        {starIds.map((starId, i) => (
          <div
            key={starId}
            className={`animate-pulse-star absolute transition-colors duration-700 ${
              isDark ? "text-gold/40" : "text-gold/60"
            }`}
            style={{
              left: `${5 + i * 8}%`,
              top: `${5 + (i % 4) * 25}%`,
              fontSize: `${12 + (i % 3) * 4}px`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${2 + (i % 2)}s`,
            }}
          >
            ★
          </div>
        ))}
      </div>

      {/* Quote Marks */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className={`animate-fade-scale absolute top-10 left-10 font-serif text-8xl transition-colors duration-700 ${
            isDark ? "text-oxford-blue/10" : "text-isabelline/40"
          }`}
          style={{ animationDuration: "6s" }}
        >
          "
        </div>
        <div
          className={`animate-fade-scale absolute right-10 bottom-10 rotate-180 font-serif text-8xl transition-colors duration-700 ${
            isDark ? "text-yinmn-blue/10" : "text-gold/20"
          }`}
          style={{ animationDuration: "8s", animationDelay: "2s" }}
        >
          "
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0" aria-hidden="true">
        {particleIds.map((particleId, i) => (
          <div
            key={particleId}
            className={`animate-float-up absolute h-1 w-1 rounded-full transition-colors duration-700 ${
              isDark ? "bg-gold/30" : "bg-oxford-blue/20"
            }`}
            style={{
              left: `${lcg(i) * 100}%`,
              top: `${lcg(i + 101) * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${5 + lcg(i + 202) * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Trust Badges */}
      <div className="absolute inset-0" aria-hidden="true">
        {badgeIds.map((badgeId, i) => (
          <div
            key={badgeId}
            className={`animate-spin-slow absolute flex items-center justify-center rounded-full transition-all duration-700 ${
              isDark
                ? "from-gold/5 to-yinmn-blue/10 border-gold/10 border bg-gradient-to-r"
                : "to-gold/10 border-oxford-blue/20 border bg-gradient-to-r from-white/20"
            }`}
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 2) * 40}%`,
              width: "24px",
              height: "24px",
              animationDelay: `${i * 1.2}s`,
              animationDuration: "12s",
            }}
          >
            <div
              className={`h-2 w-2 rounded-full transition-colors duration-700 ${
                isDark ? "bg-gold/40" : "bg-oxford-blue/30"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Geometric Patterns */}
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <svg
          className="absolute top-0 left-0 h-full w-full"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <pattern
              id="testimonial-pattern"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="20"
                cy="20"
                r="1"
                fill={isDark ? "#D4AE2F20" : "#1B365A20"}
                className="animate-pulse"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#testimonial-pattern)" />
        </svg>
      </div>
    </div>
  )
}
