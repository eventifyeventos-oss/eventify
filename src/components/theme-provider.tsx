/**
 * @fileoverview Enterprise Theme Provider for Eventify SAS
 * Advanced theme management with analytics, error handling, and performance optimization
 *
 * Features:
 * - 🎨 Multi-theme support (Light, Dark, System, Custom)
 * - 📊 Analytics tracking for theme usage patterns
 * - 🛡️ Error boundaries and graceful degradation
 * - ⚡ Performance optimizations and SSR handling
 * - ♿ Accessibility compliance with ARIA announcements
 * - 🎯 Brand integration with Eventify color system
 * - 🔧 Enterprise configuration management
 * - 📝 Comprehensive TypeScript support
 *
 * @author Eventify Team
 * @version 2.0.0
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

"use client"

import * as React from "react"
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps as NextThemeProviderProps,
} from "next-themes"

// =====================================================
// BRANDED TYPES FOR ENHANCED TYPE SAFETY
// =====================================================

/** Supported theme names with brand alignment */
export type ThemeName =
  | "light"
  | "dark"
  | "system"
  | "eventify-gold"
  | "eventify-professional"

/** Theme analytics events */
export type ThemeAnalyticsEvent = {
  action:
  | "theme_changed"
  | "theme_loaded"
  | "theme_error"
  | "theme_system_detected"
  theme: ThemeName
  source:
  | "user_selection"
  | "system_preference"
  | "default_load"
  | "error_fallback"
  timestamp: number
  performance?: {
    loadTime: number
    hydrationTime: number
  }
}

/** Enhanced theme provider configuration */
export interface EnterpriseThemeProviderProps
  extends Omit<NextThemeProviderProps, "themes" | "defaultTheme"> {
  /** Enable analytics tracking for theme changes */
  enableAnalytics?: boolean
  /** Enable performance monitoring */
  enablePerformanceMonitoring?: boolean
  /** Enable accessibility announcements */
  enableA11yAnnouncements?: boolean
  /** Custom storage key for multi-tenant scenarios */
  customStorageKey?: string
  /** Environment identifier for analytics segmentation */
  environment?: "development" | "staging" | "production"
  /** Custom themes beyond light/dark */
  customThemes?: ThemeName[]
  /** Fallback theme for error scenarios */
  fallbackTheme?: ThemeName
}

// =====================================================
// THEME CONFIGURATION
// =====================================================

/** Default theme configuration aligned with Eventify brand */
const EVENTIFY_THEME_CONFIG = {
  themes: [
    "light",
    "dark",
    "system",
    "eventify-gold",
    "eventify-professional",
  ] as ThemeName[],

  defaultTheme: "system" as ThemeName,

  // Theme-specific CSS custom properties mapping
  themeMapping: {
    light: {
      "--theme-primary": "#415A77",
      "--theme-secondary": "#D4AE2F",
      "--theme-background": "#F2EFEA",
      "--theme-surface": "#FFFFFF",
      "--theme-text": "#0A0A0A",
      "--theme-accent": "#1B263B",
    },
    dark: {
      "--theme-primary": "#D4AE2F",
      "--theme-secondary": "#415A77",
      "--theme-background": "#0A0A0A",
      "--theme-surface": "#1B263B",
      "--theme-text": "#F2EFEA",
      "--theme-accent": "#415A77",
    },
    "eventify-gold": {
      "--theme-primary": "#D4AE2F",
      "--theme-secondary": "#B8941F",
      "--theme-background": "#FFF9E6",
      "--theme-surface": "#FFFFFF",
      "--theme-text": "#1B263B",
      "--theme-accent": "#415A77",
    },
    "eventify-professional": {
      "--theme-primary": "#1B263B",
      "--theme-secondary": "#415A77",
      "--theme-background": "#F8F9FA",
      "--theme-surface": "#FFFFFF",
      "--theme-text": "#0A0A0A",
      "--theme-accent": "#D4AE2F",
    },
  },
} as const

// =====================================================
// ANALYTICS & MONITORING UTILITIES
// =====================================================

/**
 * Track theme-related analytics events
 * Integrates with Google Analytics 4 for business intelligence
 */
const trackThemeAnalytics = (
  event: ThemeAnalyticsEvent,
  enableAnalytics: boolean = true
) => {
  if (!enableAnalytics || typeof window === "undefined") return

  try {
    // Google Analytics 4 tracking
    if (
      typeof (
        window as unknown as {
          gtag?: (
            command: string,
            targetId: string,
            config?: Record<string, unknown>
          ) => void
        }
      ).gtag === "function"
    ) {
      ; (
        window as unknown as {
          gtag: (
            command: string,
            targetId: string,
            config?: Record<string, unknown>
          ) => void
        }
      ).gtag("event", event.action, {
        theme_name: event.theme,
        theme_source: event.source,
        event_category: "theme_management",
        event_label: `theme_${event.action}`,
        custom_parameters: {
          environment: process.env.NODE_ENV,
          timestamp: event.timestamp,
          performance_data: event.performance,
        },
      })
    }

    // Console logging for development
    if (process.env.NODE_ENV === "development") {
      console.log("🎨 Theme Analytics:", event)
    }
  } catch (error) {
    console.warn("Theme analytics tracking failed:", error)
  }
}

/**
 * Performance monitoring for theme operations
 */
const measureThemePerformance = () => {
  const startTime = performance.now()

  return {
    end: () => performance.now() - startTime,
    startTime,
  }
}

/**
 * Accessibility announcement for theme changes
 */
const announceThemeChange = (theme: ThemeName, enableA11y: boolean = true) => {
  if (!enableA11y || typeof window === "undefined") return

  try {
    // Create Spanish announcement for theme change
    let themeLabel: string
    if (theme === "light") {
      themeLabel = "claro"
    } else if (theme === "dark") {
      themeLabel = "oscuro"
    } else if (theme === "system") {
      themeLabel = "sistema"
    } else {
      themeLabel = theme
    }

    const announcement = `Tema cambiado a ${themeLabel}`

    // Create live region for screen readers
    const liveRegion =
      document.getElementById("theme-announcer") ||
      (() => {
        const region = document.createElement("div")
        region.id = "theme-announcer"
        region.setAttribute("aria-live", "polite")
        region.setAttribute("aria-atomic", "true")
        region.style.position = "absolute"
        region.style.left = "-10000px"
        region.style.width = "1px"
        region.style.height = "1px"
        region.style.overflow = "hidden"
        document.body.appendChild(region)
        return region
      })()

    liveRegion.textContent = announcement

    // Clear after announcement
    setTimeout(() => {
      liveRegion.textContent = ""
    }, 1000)
  } catch (error) {
    console.warn("Theme accessibility announcement failed:", error)
  }
}

// =====================================================
// ERROR HANDLING
// =====================================================

/**
 * Theme Error Boundary Component
 * Provides graceful degradation for theme loading failures
 */
class ThemeErrorBoundary extends React.Component<
  { children: React.ReactNode; fallbackTheme: ThemeName },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode; fallbackTheme: ThemeName }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log critical errors in development only
    if (process.env.NODE_ENV === "development") {
      console.error("Theme Provider Error:", error, errorInfo)
    }

    // Track error for analytics
    trackThemeAnalytics({
      action: "theme_error",
      theme: this.props.fallbackTheme,
      source: "error_fallback",
      timestamp: Date.now(),
    })
  }

  render() {
    if (this.state.hasError) {
      // Fallback to basic theme provider
      return (
        <NextThemesProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={true}
          disableTransitionOnChange={true}
        >
          {this.props.children}
        </NextThemesProvider>
      )
    }

    return this.props.children
  }
}

// =====================================================
// MAIN THEME PROVIDER COMPONENT
// =====================================================

/**
 * Enterprise Theme Provider Component
 *
 * Provides comprehensive theme management for Eventify applications with:
 * - Multi-theme support including custom brand themes
 * - Analytics tracking for business intelligence
 * - Performance monitoring and optimization
 * - Accessibility compliance with screen reader support
 * - Error handling with graceful degradation
 * - SSR-safe implementation
 *
 * @param props - Enhanced theme provider configuration
 * @returns JSX element wrapping application with theme management
 *
 * @example
 * ```tsx
 * <ThemeProvider
 *   enableAnalytics={true}
 *   enablePerformanceMonitoring={true}
 *   enableA11yAnnouncements={true}
 *   environment="production"
 * >
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({
  children,
  enableAnalytics = true,
  enablePerformanceMonitoring = true,
  enableA11yAnnouncements = true,
  customStorageKey = "eventify-theme",
  customThemes,
  fallbackTheme = "light",
  ...props
}: Readonly<EnterpriseThemeProviderProps>) {
  // Performance monitoring
  const performanceRef = React.useRef<ReturnType<
    typeof measureThemePerformance
  > | null>(null)

  // Theme configuration with custom themes support
  const themes = React.useMemo(() => {
    const baseThemes = EVENTIFY_THEME_CONFIG.themes
    return customThemes ? [...baseThemes, ...customThemes] : baseThemes
  }, [customThemes])

  // Initialize performance monitoring
  React.useEffect(() => {
    if (enablePerformanceMonitoring) {
      performanceRef.current = measureThemePerformance()

      const handleLoad = () => {
        if (performanceRef.current) {
          const loadTime = performanceRef.current.end()

          trackThemeAnalytics(
            {
              action: "theme_loaded",
              theme: "system",
              source: "default_load",
              timestamp: Date.now(),
              performance: {
                loadTime,
                hydrationTime: loadTime,
              },
            },
            enableAnalytics
          )
        }
      }

      // Track initial load
      if (document.readyState === "complete") {
        handleLoad()
      } else {
        window.addEventListener("load", handleLoad)
        return () => window.removeEventListener("load", handleLoad)
      }
    }
  }, [enablePerformanceMonitoring, enableAnalytics])

  // Apply CSS custom properties for theme system
  React.useEffect(() => {
    if (typeof window === "undefined") return

    // Observer for theme changes
    const handleThemeChange = (theme: string) => {
      const themeProps =
        EVENTIFY_THEME_CONFIG.themeMapping[
        theme as keyof typeof EVENTIFY_THEME_CONFIG.themeMapping
        ]
      if (!themeProps) return

      const root = document.documentElement
      Object.entries(themeProps).forEach(([property, value]) => {
        root.style.setProperty(property, value)
      })

      // Track theme change
      if (enableAnalytics) {
        trackThemeAnalytics(
          {
            action: "theme_changed",
            theme: theme as ThemeName,
            source: "user_selection",
            timestamp: Date.now(),
          },
          enableAnalytics
        )
      }

      // Accessibility announcement
      announceThemeChange(theme as ThemeName, enableA11yAnnouncements)
    }

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "class"
        ) {
          const target = mutation.target as HTMLElement
          const classList = target.classList

          // Find active theme and handle change
          for (const theme of themes) {
            if (classList.contains(theme)) {
              handleThemeChange(theme)
              break
            }
          }
        }
      }
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [themes, enableAnalytics, enableA11yAnnouncements])

  // Enhanced theme provider configuration
  const themeProviderProps: NextThemeProviderProps = {
    attribute: "class",
    defaultTheme: EVENTIFY_THEME_CONFIG.defaultTheme,
    enableSystem: true,
    enableColorScheme: true,
    disableTransitionOnChange: true,
    themes: themes,
    storageKey: customStorageKey,

    // CSP compliance for production
    scriptProps: {
      "data-cfasync": "false", // Cloudflare Rocket Loader compatibility
    },

    ...props,
  }

  return (
    <ThemeErrorBoundary fallbackTheme={fallbackTheme}>
      <NextThemesProvider {...themeProviderProps}>
        {children}
      </NextThemesProvider>
    </ThemeErrorBoundary>
  )
}

// =====================================================
// ENHANCED THEME HOOK
// =====================================================

import { useTheme } from "next-themes"

/**
 * Enhanced theme hook with enterprise features
 * Provides additional functionality beyond standard useTheme
 */
export function useEnterpriseTheme() {
  const { theme, setTheme, resolvedTheme, systemTheme, themes } = useTheme()

  /**
   * Set theme with analytics tracking
   */
  const setThemeWithAnalytics = React.useCallback(
    (newTheme: ThemeName | ((theme: string) => string)) => {
      const currentTheme = theme || "light"
      const targetTheme =
        typeof newTheme === "function" ? newTheme(currentTheme) : newTheme

      // Performance measurement
      const perf = measureThemePerformance()

      setTheme(targetTheme)

      // Track change
      setTimeout(() => {
        trackThemeAnalytics({
          action: "theme_changed",
          theme: targetTheme as ThemeName,
          source: "user_selection",
          timestamp: Date.now(),
          performance: {
            loadTime: perf.end(),
            hydrationTime: perf.end(),
          },
        })
      }, 100)
    },
    [theme, setTheme]
  )

  /**
   * Get theme-specific CSS custom properties
   */
  const getThemeProperties = React.useCallback(
    (themeName?: string) => {
      const activeTheme = themeName || resolvedTheme || theme
      return EVENTIFY_THEME_CONFIG.themeMapping[
        activeTheme as keyof typeof EVENTIFY_THEME_CONFIG.themeMapping
      ]
    },
    [theme, resolvedTheme]
  )

  /**
   * Check if current theme is a custom Eventify theme
   */
  const isCustomTheme = React.useMemo(() => {
    return theme?.startsWith("eventify-") || false
  }, [theme])

  return {
    theme,
    setTheme: setThemeWithAnalytics,
    resolvedTheme,
    systemTheme,
    themes,
    getThemeProperties,
    isCustomTheme,
    // Enterprise-specific utilities
    trackThemeAnalytics,
    announceThemeChange,
    EVENTIFY_THEME_CONFIG,
  }
}

/**
 * Type declarations for global theme analytics
 */
declare global {
  interface Window {
    gtag: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>
    ) => void
  }
}
