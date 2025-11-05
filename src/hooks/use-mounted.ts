/**
 * @fileoverview Custom React Hook for Safe SSR Hydration
 * Prevents hydration mismatches when using client-side only features
 *
 * This hook is particularly useful for:
 * - Theme-dependent rendering with next-themes
 * - Browser API usage that doesn't exist on server
 * - Client-side state that differs from server state
 *
 * @author Eventify Team
 * @version 1.0.0
 * @since 2025
 */

"use client"

import { useState, useEffect } from "react"

/**
 * Hook to safely detect when a component has mounted on the client
 *
 * This prevents hydration mismatches by ensuring that any client-side
 * dependent code only runs after the initial hydration is complete.
 *
 * @returns {boolean} true if the component has mounted on the client
 *
 * @example
 * ```tsx
 * import { useMounted } from '@/hooks/use-mounted'
 * import { useTheme } from 'next-themes'
 *
 * function ThemeButton() {
 *   const { theme, setTheme } = useTheme()
 *   const mounted = useMounted()
 *
 *   if (!mounted) {
 *     return <div className="h-10 w-24 bg-gray-200 animate-pulse rounded" />
 *   }
 *
 *   return (
 *     <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
 *       {theme === 'dark' ? '🌙' : '☀️'}
 *     </button>
 *   )
 * }
 * ```
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
