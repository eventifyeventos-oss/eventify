"use client"

import Image from "next/image"
import { useTheme } from "next-themes"
import { useMounted } from "@/hooks/use-mounted"

interface EventifyWatermarkProps {
  /** Custom opacity for the watermark (default: 0.1) */
  readonly opacity?: number
  /** Custom size for the watermark (default: 120) */
  readonly size?: number
  /** Custom position from top (default: 2rem) */
  readonly top?: string
  /** Custom position from left (default: 2rem) */
  readonly left?: string
  /** Additional CSS classes */
  readonly className?: string
}

/**
 * Eventify Watermark Component
 *
 * Displays the Eventify logo as a watermark in the corner of sections.
 * Theme-aware: uses dark logo in light mode and light logo in dark mode.
 * Only visible on desktop (hidden on mobile/tablet).
 *
 * @param opacity - Opacity of the watermark (0.05 to 0.2)
 * @param size - Size of the watermark in pixels
 * @param top - Distance from top
 * @param left - Distance from left
 * @param className - Additional CSS classes
 */
export function EventifyWatermark({
  opacity = 0.08,
  size = 120,
  top = "2rem",
  left = "2rem",
  className = "",
}: EventifyWatermarkProps) {
  const { theme } = useTheme()
  const mounted = useMounted()

  // Don't render during hydration to prevent flash
  if (!mounted) {
    return null
  }

  // Determine which logo to use based on theme
  // Light mode = dark logo for visibility
  // Dark mode = light logo for visibility
  const logoSrc = theme === "light" ? "/Eventifyy.PNG" : "/Eventify.PNG"

  return (
    <div
      className={`pointer-events-none absolute z-0 hidden transition-opacity duration-1000 xl:block ${className}`}
      style={{
        top,
        left,
        opacity,
        width: `${size}px`,
        height: `${size}px`,
      }}
      aria-hidden="true"
    >
      <div className="relative h-full w-full">
        <Image
          src={logoSrc}
          alt=""
          fill
          className="object-contain transition-opacity duration-500"
          priority={false}
          loading="lazy"
        />
      </div>
    </div>
  )
}

/**
 * Preset watermark configurations for different sections
 */
export const WatermarkPresets = {
  /** For hero section - larger and more prominent */
  hero: {
    size: 140,
    opacity: 0.12,
    top: "3rem",
    left: "3rem",
  },

  /** For content sections - standard size */
  section: {
    size: 120,
    opacity: 0.08,
    top: "2rem",
    left: "2rem",
  },

  /** For smaller sections - more subtle */
  subtle: {
    size: 100,
    opacity: 0.06,
    top: "1.5rem",
    left: "1.5rem",
  },

  /** For footer or bottom sections */
  footer: {
    size: 110,
    opacity: 0.05,
    top: "2rem",
    left: "2rem",
  },
} as const

/**
 * Quick preset watermark components
 */
export const HeroWatermark = (
  props: Omit<EventifyWatermarkProps, keyof typeof WatermarkPresets.hero>
) => <EventifyWatermark {...WatermarkPresets.hero} {...props} />

export const SectionWatermark = (
  props: Omit<EventifyWatermarkProps, keyof typeof WatermarkPresets.section>
) => <EventifyWatermark {...WatermarkPresets.section} {...props} />

export const SubtleWatermark = (
  props: Omit<EventifyWatermarkProps, keyof typeof WatermarkPresets.subtle>
) => <EventifyWatermark {...WatermarkPresets.subtle} {...props} />

export const FooterWatermark = (
  props: Omit<EventifyWatermarkProps, keyof typeof WatermarkPresets.footer>
) => <EventifyWatermark {...WatermarkPresets.footer} {...props} />
