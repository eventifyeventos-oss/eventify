"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BackButtonProps
  extends Readonly<React.ComponentPropsWithoutRef<typeof Button>> {
  readonly fallbackHref?: string
}

/**
 * Safe Back Button Component for Next.js App Router
 * Uses router.back() instead of javascript: URLs which are blocked by React for security
 */
export function BackButton({
  children,
  className,
  fallbackHref = "/",
  ...props
}: BackButtonProps) {
  const router = useRouter()

  const handleGoBack = () => {
    try {
      // Check if there's previous history
      if (typeof window !== "undefined" && window.history.length > 1) {
        router.back()
      } else {
        // Fallback to home page if no history
        router.push(fallbackHref)
      }
    } catch (error) {
      // Silent error handling - navigate to fallback
      if (process.env.NODE_ENV === "development") {
        console.error("Navigation error:", error)
      }
      router.push(fallbackHref)
    }
  }

  return (
    <Button onClick={handleGoBack} className={cn(className)} {...props}>
      {children || (
        <>
          <ArrowLeft className="mr-3 h-5 w-5" />
          Volver Atrás
        </>
      )}
    </Button>
  )
}
