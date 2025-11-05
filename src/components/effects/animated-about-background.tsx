/**
 * @fileoverview Fun Animated Background Component for About Section - Eventify SAS
 * Lightweight CSS-only animations with theme support
 *
 * Features:
 * - 🎨 CSS-only animations for maximum performance
 * - 🌈 Colorful floating geometric shapes
 * - 🎯 Perfect theme adaptation (Light/Dark)
 * - ⚡ Zero JavaScript performance impact
 * - 🎪 Fun and engaging visual effects
 * - ♿ Respects prefers-reduced-motion
 *
 * @author Eventify Team
 * @version 2.0.0
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

"use client"

export function AnimatedAboutBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Dynamic Gradient Background - Theme Aware */}
      <div className="from-primary/5 via-background to-accent/5 dark:from-primary/10 dark:via-background dark:to-accent/10 absolute inset-0 bg-gradient-to-br" />

      {/* Floating Geometric Shapes - CSS Animations Only */}

      {/* Large Gold Circle - Top Left */}
      <div className="from-primary/20 to-primary/10 animate-in fade-in zoom-in absolute -top-20 -left-20 h-40 w-40 rounded-full bg-gradient-to-br delay-100 duration-[8s] motion-safe:animate-pulse motion-safe:[animation-duration:6s]" />

      {/* Blue Square - Top Right */}
      <div className="from-accent/25 to-accent/15 animate-in slide-in-from-right-24 fade-in absolute -top-10 -right-10 h-32 w-32 rotate-45 bg-gradient-to-br delay-300 duration-[6s] motion-safe:animate-bounce motion-safe:[animation-duration:8s]" />

      {/* Purple Triangle - Middle Left */}
      <div className="animate-in slide-in-from-left-32 fade-in absolute top-1/3 -left-16 h-0 w-0 border-r-[60px] border-b-[100px] border-l-[60px] border-r-transparent border-b-purple-400/20 border-l-transparent delay-500 duration-[7s] motion-safe:animate-pulse motion-safe:[animation-duration:10s]" />

      {/* Orange Hexagon - Bottom Right */}
      <div className="animate-in slide-in-from-bottom-20 zoom-in absolute -right-20 bottom-20 h-36 w-36 bg-gradient-to-br from-orange-400/20 to-yellow-400/15 delay-700 duration-[9s] [clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)] motion-safe:animate-bounce motion-safe:[animation-duration:12s]" />

      {/* Small Floating Dots */}
      <div className="bg-primary/30 animate-in fade-in zoom-in absolute top-1/4 left-1/4 h-6 w-6 rounded-full delay-1000 duration-[4s] motion-safe:animate-ping motion-safe:[animation-duration:4s]" />

      <div className="bg-accent/25 animate-in fade-in zoom-in absolute top-3/4 left-3/4 h-8 w-8 rounded-full delay-1200 duration-[5s] motion-safe:animate-pulse motion-safe:[animation-duration:3s]" />

      <div className="animate-in fade-in zoom-in absolute top-1/2 right-1/4 h-4 w-4 rounded-full bg-purple-400/30 delay-1500 duration-[6s] motion-safe:animate-ping motion-safe:[animation-duration:5s]" />

      {/* Medium Decorative Elements */}

      {/* Rotating Diamond - Center */}
      <div className="from-primary/15 to-accent/10 animate-in zoom-in fade-in absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gradient-to-br delay-200 duration-[8s] motion-safe:animate-spin motion-safe:[animation-duration:20s]" />

      {/* Floating Ring - Top Center */}
      <div className="border-primary/20 bg-primary/5 animate-in slide-in-from-top-12 fade-in absolute top-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full border-4 delay-400 duration-[7s] motion-safe:animate-bounce motion-safe:[animation-duration:6s]" />

      {/* Star Shape - Bottom Left */}
      <div className="animate-in slide-in-from-left-20 zoom-in absolute bottom-32 left-16 h-16 w-16 bg-yellow-400/20 delay-600 duration-[6s] [clip-path:polygon(50%_0%,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)] motion-safe:animate-pulse motion-safe:[animation-duration:4s]" />

      {/* Interactive Light Beams - More Prominent in Dark Mode */}
      <div className="absolute inset-0 opacity-30 dark:opacity-60">
        {/* Beam 1 */}
        <div className="from-primary/40 animate-in fade-in absolute top-0 left-1/4 h-full w-1 bg-gradient-to-b via-transparent to-transparent delay-800 duration-[10s] motion-safe:animate-pulse motion-safe:[animation-duration:8s]" />

        {/* Beam 2 */}
        <div className="from-accent/30 animate-in fade-in absolute top-0 right-1/3 h-full w-0.5 bg-gradient-to-b via-transparent to-transparent delay-1000 duration-[12s] motion-safe:animate-pulse motion-safe:[animation-duration:10s]" />
      </div>

      {/* Subtle Animated Overlays */}
      <div className="absolute inset-0">
        {/* Radial Pulse */}
        <div className="bg-gradient-radial from-primary/5 via-primary/2 animate-in zoom-in fade-in absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full to-transparent delay-300 duration-[15s] motion-safe:animate-pulse motion-safe:[animation-duration:12s]" />

        {/* Floating Gradient Orb */}
        <div className="bg-gradient-radial from-accent/10 via-accent/5 animate-in slide-in-from-right-12 fade-in absolute top-1/4 right-1/4 h-48 w-48 rounded-full to-transparent delay-1100 duration-[10s] motion-safe:animate-bounce motion-safe:[animation-duration:15s]" />
      </div>

      {/* Theme-Specific Enhancement Layers */}

      {/* Light Mode Enhancement */}
      <div className="absolute inset-0 opacity-100 dark:opacity-0">
        <div className="animate-in fade-in zoom-in absolute bottom-1/4 left-1/3 h-32 w-32 rounded-full bg-gradient-to-br from-yellow-300/15 to-orange-300/10 delay-1300 duration-[8s] motion-safe:animate-pulse motion-safe:[animation-duration:7s]" />
      </div>

      {/* Dark Mode Enhancement */}
      <div className="absolute inset-0 opacity-0 dark:opacity-100">
        {/* Glowing Elements for Dark Mode */}
        <div className="animate-in fade-in zoom-in absolute top-1/3 right-1/3 h-24 w-24 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-400/15 shadow-lg shadow-cyan-400/20 delay-1400 duration-[9s] motion-safe:animate-pulse motion-safe:[animation-duration:5s]" />

        <div className="animate-in fade-in zoom-in absolute bottom-1/3 left-1/2 h-20 w-20 rounded-full bg-gradient-to-br from-purple-400/25 to-pink-400/15 shadow-lg shadow-purple-400/20 delay-1600 duration-[7s] motion-safe:animate-ping motion-safe:[animation-duration:6s]" />
      </div>
    </div>
  )
}
