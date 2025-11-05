/**
 * @fileoverview Animated Equipment Background for Eventify SAS
 * Custom animated background component specifically for equipment showcase section
 *
 * Features:
 * - 🎨 Theme-aware animations (light/dark mode)
 * - ⚡ Performance optimized with CSS animations
 * - 🎯 Eventify brand colors and identity
 * - 🌟 Eye-catching floating elements
 * - 📱 Responsive design for all devices
 * - ♿ Respects reduced motion preferences
 *
 * @author Eventify Team
 * @version 1.0.0
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function AnimatedEquipmentBackground() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Generate stable IDs for decorative elements (not dependent on array index)
  const particleIds = [
    "particle-alpha",
    "particle-beta",
    "particle-gamma",
    "particle-delta",
    "particle-epsilon",
    "particle-zeta",
    "particle-eta",
    "particle-theta",
  ]

  const waveIds = [
    "wave-bass",
    "wave-mid-low",
    "wave-mid",
    "wave-mid-high",
    "wave-treble",
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  const isDark = theme === "dark"

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base gradient background */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          isDark
            ? "from-night via-oxford-blue/50 to-yinmn-blue/30 bg-gradient-to-br"
            : "from-isabelline to-gold/10 bg-gradient-to-br via-white"
        }`}
      />

      {/* Floating Equipment Icons */}
      <div className="relative h-full w-full">
        {/* Large floating circle - Sound waves */}
        <div
          className={`animate-float-slow absolute top-20 left-10 h-32 w-32 rounded-full transition-all duration-1000 ${
            isDark
              ? "from-gold/20 to-gold/5 bg-gradient-to-br shadow-[0_0_50px_rgba(212,174,47,0.3)]"
              : "from-yinmn-blue/15 to-yinmn-blue/5 bg-gradient-to-br shadow-[0_0_30px_rgba(65,90,119,0.2)]"
          }`}
        >
          <div
            className={`absolute inset-4 rounded-full border-2 transition-colors duration-1000 ${
              isDark ? "border-gold/30" : "border-yinmn-blue/20"
            }`}
          />
          <div
            className={`absolute inset-8 rounded-full border transition-colors duration-1000 ${
              isDark ? "border-gold/20" : "border-yinmn-blue/15"
            }`}
          />
        </div>

        {/* Medium floating shape - Stage lights */}
        <div
          className={`animate-float-medium absolute top-40 right-20 h-24 w-24 transition-all duration-1000 ${
            isDark
              ? "from-yinmn-blue/25 to-oxford-blue/15 bg-gradient-to-tr shadow-[0_0_40px_rgba(65,90,119,0.4)]"
              : "from-gold/20 to-gold/10 bg-gradient-to-tr shadow-[0_0_25px_rgba(212,174,47,0.3)]"
          }`}
          style={{
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
          }}
        />

        {/* Small floating particles */}
        {particleIds.map((particleId, i) => (
          <div
            key={particleId}
            className={`absolute h-3 w-3 rounded-full transition-all duration-1000 ${
              isDark ? "bg-gold/40" : "bg-yinmn-blue/30"
            }`}
            style={{
              top: `${15 + i * 12}%`,
              left: `${10 + i * 11}%`,
              animationDelay: `${i * 0.5}s`,
              animation: `float-particle 6s ease-in-out infinite`,
            }}
          />
        ))}

        {/* Geometric shapes for visual interest */}
        <div
          className={`animate-rotate-slow absolute bottom-32 left-1/4 h-16 w-16 transition-all duration-1000 ${
            isDark
              ? "from-oxford-blue/30 to-yinmn-blue/20 bg-gradient-to-br"
              : "from-gold/25 to-gold/15 bg-gradient-to-br"
          }`}
          style={{
            clipPath:
              "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
          }}
        />

        {/* Pulsing orbs */}
        <div
          className={`animate-pulse-slow absolute top-1/2 right-1/3 h-20 w-20 rounded-full transition-all duration-1000 ${
            isDark
              ? "bg-gradient-radial from-gold/20 via-gold/10 to-transparent"
              : "bg-gradient-radial from-yinmn-blue/15 via-yinmn-blue/8 to-transparent"
          }`}
        />

        {/* Equipment-themed floating elements */}
        <div
          className={`animate-sway absolute right-10 bottom-20 h-20 w-12 transition-all duration-1000 ${
            isDark
              ? "from-yinmn-blue/30 to-oxford-blue/20 bg-gradient-to-t"
              : "from-gold/25 to-gold/15 bg-gradient-to-t"
          }`}
          style={{
            borderRadius: "6px 6px 2px 2px",
          }}
        >
          {/* Microphone details */}
          <div
            className={`absolute top-2 left-1/2 h-8 w-8 -translate-x-1/2 transform rounded-full ${
              isDark ? "bg-gold/40" : "bg-yinmn-blue/30"
            }`}
          />
          <div
            className={`absolute bottom-2 left-1/2 h-2 w-6 -translate-x-1/2 transform rounded-full ${
              isDark ? "bg-oxford-blue/50" : "bg-gold/20"
            }`}
          />
        </div>

        {/* Sound wave visualization */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 transform">
          {waveIds.map((waveId, i) => (
            <div
              key={waveId}
              className={`absolute w-1 transition-all duration-1000 ${
                isDark ? "bg-gold/30" : "bg-yinmn-blue/25"
              }`}
              style={{
                height: `${20 + (i % 3) * 15}px`,
                left: `${i * 8}px`,
                top: "50%",
                transform: "translateY(-50%)",
                borderRadius: "2px",
                animationDelay: `${i * 0.2}s`,
                animation: `sound-wave 2s ease-in-out infinite alternate`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
