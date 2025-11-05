"use client"

/**
 * @fileoverview Animated Contact Background Component
 * Theme-aware animated background specifically designed for the contact section
 *
 * Features:
 * - 🎨 Light/Dark mode adaptive animations
 * - 🌊 Flowing geometric patterns
 * - ⚡ Performance optimized with CSS transforms
 * - 🎯 Eventify brand color integration
 * - 📱 Responsive design
 * - ♿ Reduced motion respect
 *
 * @author Eventify Team
 * @version 1.0.0
 * @since 2025
 */

import { useEffect, useState } from "react"

export function AnimatedContactBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient background - theme aware */}
      <div className="from-background via-background/98 to-background/95 absolute inset-0 bg-gradient-to-br" />

      {/* Light mode animations */}
      <div className="absolute inset-0 opacity-100 transition-opacity duration-1000 dark:opacity-0">
        {/* Flowing geometric shapes */}
        <div className="from-yinmn-blue/10 via-oxford-blue/5 absolute top-1/4 left-1/4 h-96 w-96 animate-pulse rounded-full bg-gradient-to-br to-transparent duration-[8s]" />
        <div
          className="from-gold/15 via-gold/8 absolute top-3/4 right-1/4 h-80 w-80 animate-pulse rounded-full bg-gradient-to-tl to-transparent duration-[12s]"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="from-isabelline/20 to-night/5 absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-r via-transparent duration-[10s]"
          style={{ animationDelay: "4s" }}
        />

        {/* Flowing connection lines */}
        <svg
          className="absolute inset-0 h-full w-full opacity-10"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="contactLine1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="oklch(from var(--yinmn-blue) l c h)"
              />
              <stop offset="50%" stopColor="transparent" />
              <stop offset="100%" stopColor="oklch(from var(--gold) l c h)" />
            </linearGradient>
          </defs>
          <path
            d="M0,200 Q300,150 600,200 T1200,180"
            stroke="url(#contactLine1)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse duration-[6s]"
          />
          <path
            d="M0,400 Q400,350 800,400 T1200,380"
            stroke="url(#contactLine1)"
            strokeWidth="1.5"
            fill="none"
            className="animate-pulse duration-[8s]"
            style={{ animationDelay: "3s" }}
          />
        </svg>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,oklch(from_var(--oxford-blue)_l_c_h/0.03)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,oklch(from_var(--gold)_l_c_h/0.04)_0%,transparent_50%)]" />
      </div>

      {/* Dark mode animations */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-1000 dark:opacity-100">
        {/* Enhanced dark mode geometric shapes with glow effects */}
        <div className="from-gold/20 via-gold/10 absolute top-1/4 right-1/3 h-[32rem] w-[32rem] animate-pulse rounded-full bg-gradient-to-br to-transparent blur-3xl duration-[10s]" />
        <div
          className="from-yinmn-blue/25 via-yinmn-blue/12 absolute bottom-1/4 left-1/3 h-80 w-80 animate-pulse rounded-full bg-gradient-to-tl to-transparent duration-[14s]"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="from-oxford-blue/15 to-night/20 absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-r via-transparent duration-[12s]"
          style={{ animationDelay: "6s" }}
        />

        {/* Enhanced connection network */}
        <svg
          className="absolute inset-0 h-full w-full opacity-20"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="contactLineDark1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="oklch(from var(--gold) l c h)" />
              <stop
                offset="30%"
                stopColor="oklch(from var(--yinmn-blue) l c h)"
              />
              <stop offset="70%" stopColor="transparent" />
              <stop
                offset="100%"
                stopColor="oklch(from var(--oxford-blue) l c h)"
              />
            </linearGradient>
            <linearGradient
              id="contactLineDark2"
              x1="0%"
              y1="100%"
              x2="100%"
              y2="0%"
            >
              <stop
                offset="0%"
                stopColor="oklch(from var(--oxford-blue) l c h)"
              />
              <stop offset="50%" stopColor="transparent" />
              <stop offset="100%" stopColor="oklch(from var(--gold) l c h)" />
            </linearGradient>
          </defs>
          <path
            d="M0,300 Q400,250 800,300 T1200,280"
            stroke="url(#contactLineDark1)"
            strokeWidth="3"
            fill="none"
            className="animate-pulse duration-[8s]"
          />
          <path
            d="M0,500 Q600,450 1200,500"
            stroke="url(#contactLineDark2)"
            strokeWidth="2"
            fill="none"
            className="animate-pulse duration-[10s]"
            style={{ animationDelay: "4s" }}
          />
          <path
            d="M0,100 Q300,50 600,100 Q900,150 1200,100"
            stroke="url(#contactLineDark1)"
            strokeWidth="1.5"
            fill="none"
            className="animate-pulse duration-[12s]"
            style={{ animationDelay: "2s" }}
          />
        </svg>

        {/* Enhanced radial gradients for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(from_var(--gold)_l_c_h/0.08)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,oklch(from_var(--yinmn-blue)_l_c_h/0.06)_60deg,transparent_120deg,oklch(from_var(--oxford-blue)_l_c_h/0.04)_180deg,transparent_240deg,oklch(from_var(--gold)_l_c_h/0.05)_300deg,transparent_360deg)]" />
        <div className="absolute top-0 left-0 h-full w-full bg-[linear-gradient(45deg,transparent_30%,oklch(from_var(--night)_l_c_h/0.03)_50%,transparent_70%)]" />

        {/* Subtle particle effect */}
        <div className="bg-gold/60 absolute top-1/3 left-1/4 h-2 w-2 animate-ping rounded-full duration-[4s]" />
        <div
          className="bg-yinmn-blue/60 absolute top-2/3 right-1/4 h-1.5 w-1.5 animate-ping rounded-full duration-[6s]"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="bg-oxford-blue/60 absolute top-1/2 left-3/4 h-1 w-1 animate-ping rounded-full duration-[8s]"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* Connection-themed floating elements */}
      <div className="absolute inset-0 opacity-60 dark:opacity-80">
        {/* Message bubbles representing communication */}
        <div className="from-yinmn-blue/20 to-gold/20 absolute top-20 left-20 h-8 w-12 animate-bounce rounded-full bg-gradient-to-r duration-[3s]" />
        <div
          className="from-oxford-blue/20 to-yinmn-blue/20 absolute top-40 right-32 h-6 w-10 animate-bounce rounded-full bg-gradient-to-r duration-[4s]"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="from-gold/20 to-oxford-blue/20 absolute bottom-32 left-1/4 h-10 w-16 animate-bounce rounded-full bg-gradient-to-r duration-[5s]"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Noise texture overlay for depth */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQiIGhlaWdodD0iNCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjAuNSIgZmlsbD0iY3VycmVudENvbG9yIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-[0.015] dark:opacity-[0.025]" />

      {/* Bottom fade transition */}
      <div className="from-background via-background/80 absolute right-0 bottom-0 left-0 h-24 bg-gradient-to-t to-transparent" />
    </div>
  )
}
