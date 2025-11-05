"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useMounted } from "@/hooks/use-mounted"

export function EventifyLogo() {
  const { theme } = useTheme()
  const mounted = useMounted()

  // Show a placeholder during hydration
  if (!mounted) {
    return (
      <Link href="/" className="group flex items-center space-x-3">
        <div className="relative h-10 w-12 animate-pulse rounded-lg bg-gray-200 transition-transform duration-300 group-hover:scale-110"></div>
        <div className="font-playful text-isabelline group-hover:text-gold text-2xl font-bold transition-colors duration-300">
          Eventify
        </div>
      </Link>
    )
  }

  // Determine which logo to use based on theme
  const logoSrc = theme === "light" ? "/Eventifyy.PNG" : "/Eventify.PNG"

  return (
    <Link href="/" className="group flex items-center space-x-4">
      {/* Official Eventify Logo - Theme Aware & Larger */}
      <div className="relative h-12 w-16 transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-18">
        <Image
          src={logoSrc}
          alt="Eventify Logo"
          fill
          className="object-contain transition-opacity duration-300"
          priority
        />
        {/* Light rays effect on hover */}
        <div className="absolute -inset-2 opacity-0 transition-opacity duration-300 group-hover:opacity-30">
          <div className="from-gold absolute top-0 left-1/2 h-4 w-0.5 -translate-x-1/2 -translate-y-full transform bg-gradient-to-t to-transparent"></div>
          <div className="from-gold absolute bottom-0 left-1/2 h-4 w-0.5 -translate-x-1/2 translate-y-full transform bg-gradient-to-b to-transparent"></div>
          <div className="from-gold absolute top-1/2 left-0 h-0.5 w-4 -translate-x-full -translate-y-1/2 transform bg-gradient-to-l to-transparent"></div>
          <div className="from-gold absolute top-1/2 right-0 h-0.5 w-4 translate-x-full -translate-y-1/2 transform bg-gradient-to-r to-transparent"></div>
        </div>
      </div>

      {/* Brand Name - Theme Aware Text */}
      <div
        className={`font-playful group-hover:text-gold text-2xl font-bold transition-colors duration-300 sm:text-3xl ${
          theme === "light" ? "text-oxford-blue" : "text-isabelline"
        }`}
      >
        Eventify
      </div>
    </Link>
  )
}
