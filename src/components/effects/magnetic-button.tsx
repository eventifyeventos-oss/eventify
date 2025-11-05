"use client"

import { useRef, useEffect, type ReactNode } from "react"
import { Button } from "@/components/ui/button"

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  size?: "sm" | "default" | "lg"
  variant?: "default" | "outline" | "ghost"
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  size = "default",
  variant = "default",
}: Readonly<MagneticButtonProps>) {
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const button = buttonRef.current
    if (!button) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      const distance = Math.sqrt(x * x + y * y)
      const maxDistance = 100

      if (distance < maxDistance) {
        const strength = (maxDistance - distance) / maxDistance
        const moveX = x * strength * 0.3
        const moveY = y * strength * 0.3

        button.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + strength * 0.1})`
      } else {
        button.style.transform = "translate(0px, 0px) scale(1)"
      }
    }

    const handleMouseLeave = () => {
      button.style.transform = "translate(0px, 0px) scale(1)"
    }

    document.addEventListener("mousemove", handleMouseMove)
    button.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      button.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <Button
      ref={buttonRef}
      className={`transition-all duration-300 ease-out ${className}`}
      onClick={onClick}
      size={size}
      variant={variant}
    >
      {children}
    </Button>
  )
}
