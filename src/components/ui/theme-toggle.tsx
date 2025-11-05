/**
 * @fileoverview Enterprise Theme Toggle Components for Eventify SAS
 * Advanced theme management interface with analytics, accessibility, and performance optimization
 *
 * Features:
 * - 🎨 Multiple component variants (Toggle, Selector, Compact, Indicator)
 * - 📊 Analytics tracking for theme usage patterns
 * - ♿ Enterprise accessibility with Spanish language support
 * - ⚡ Performance optimization with memoization and smooth animations
 * - 🎯 Integration with Eventify brand themes and design system
 * - 🛡️ Error handling and graceful degradation
 * - 🔧 TypeScript safety with comprehensive interfaces
 * - 📱 Responsive design for all device types
 *
 * @author Eventify Team
 * @version 2.0.0
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  Sun,
  Moon,
  Monitor,
  Check,
  ChevronDown,
  Sparkles,
  Building2,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@radix-ui/react-tooltip"
import { useEnterpriseTheme } from "@/components/theme-provider"

// Type alias for theme names to avoid repetition
type SupportedTheme =
  | "light"
  | "dark"
  | "system"
  | "eventify-gold"
  | "eventify-professional"
import { cn } from "@/lib/utils"

// =====================================================
// BRANDED TYPES FOR ENHANCED TYPE SAFETY
// =====================================================

/** Theme toggle variant types */
export type ThemeToggleVariant =
  | "default"
  | "compact"
  | "icon-only"
  | "selector"

/** Theme toggle size options */
export type ThemeToggleSize = "sm" | "md" | "lg"

/** Theme analytics events specific to toggle interactions */
export type ThemeToggleAnalytics = {
  action:
  | "theme_toggle_clicked"
  | "theme_selector_opened"
  | "theme_preview_viewed"
  | "keyboard_shortcut_used"
  previousTheme: string
  newTheme: string
  variant: ThemeToggleVariant
  interactionType: "click" | "keyboard" | "touch"
  timestamp: number
}

/** Theme configuration with enhanced metadata */
export interface ThemeConfig {
  id: string
  name: string
  label: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  preview: {
    primary: string
    secondary: string
    background: string
  }
  category: "system" | "standard" | "eventify"
  isCustom: boolean
}

// =====================================================
// THEME CONFIGURATION SYSTEM
// =====================================================

/** Comprehensive theme configuration with Eventify brand themes */
const THEME_CONFIGURATIONS: Record<string, ThemeConfig> = {
  light: {
    id: "light",
    name: "light",
    label: "Claro",
    description: "Tema claro",
    icon: Sun,
    preview: {
      primary: "#415A77",
      secondary: "#D4AE2F",
      background: "#F2EFEA",
    },
    category: "standard",
    isCustom: false,
  },
  dark: {
    id: "dark",
    name: "dark",
    label: "Oscuro",
    description: "Tema oscuro",
    icon: Moon,
    preview: {
      primary: "#D4AE2F",
      secondary: "#415A77",
      background: "#0A0A0A",
    },
    category: "standard",
    isCustom: false,
  },
  system: {
    id: "system",
    name: "system",
    label: "Sistema",
    description: "Sigue la preferencia del sistema operativo",
    icon: Monitor,
    preview: {
      primary: "#415A77",
      secondary: "#D4AE2F",
      background: "#F2EFEA",
    },
    category: "system",
    isCustom: false,
  },
  "eventify-gold": {
    id: "eventify-gold",
    name: "eventify-gold",
    label: "Eventify Dorado",
    description: "Tema premium con acentos dorados de la marca",
    icon: Sparkles,
    preview: {
      primary: "#D4AE2F",
      secondary: "#B8941F",
      background: "#FFF9E6",
    },
    category: "eventify",
    isCustom: true,
  },
  "eventify-professional": {
    id: "eventify-professional",
    name: "eventify-professional",
    label: "Eventify Profesional",
    description: "Tema corporativo para presentaciones empresariales",
    icon: Building2,
    preview: {
      primary: "#1B263B",
      secondary: "#415A77",
      background: "#F8F9FA",
    },
    category: "eventify",
    isCustom: true,
  },
} as const

// =====================================================
// COMPONENT VARIANTS SYSTEM
// =====================================================

/** Component variant styles using CVA */
const themeToggleVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-background border border-input hover:bg-accent hover:text-accent-foreground",
        compact:
          "bg-transparent hover:bg-accent hover:text-accent-foreground border border-transparent",
        "icon-only":
          "bg-transparent hover:bg-accent hover:text-accent-foreground rounded-full",
        selector:
          "bg-background border border-input hover:bg-accent hover:text-accent-foreground justify-between",
      },
      size: {
        sm: "h-8 px-2 text-xs",
        md: "h-9 px-3 text-sm",
        lg: "h-10 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface ThemeToggleProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof themeToggleVariants> {
  /** Enable analytics tracking */
  enableAnalytics?: boolean
  /** Show theme labels */
  showLabel?: boolean
  /** Enable keyboard shortcuts */
  enableKeyboardShortcuts?: boolean
  /** Custom class name */
  className?: string
}

// =====================================================
// ANALYTICS & UTILITIES
// =====================================================

/**
 * Track theme toggle analytics events
 */
const trackThemeToggleAnalytics = (
  event: ThemeToggleAnalytics,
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
        previous_theme: event.previousTheme,
        new_theme: event.newTheme,
        toggle_variant: event.variant,
        interaction_type: event.interactionType,
        event_category: "theme_toggle",
        event_label: `${event.variant}_${event.action}`,
        custom_parameters: {
          timestamp: event.timestamp,
          is_custom_theme:
            THEME_CONFIGURATIONS[event.newTheme]?.isCustom || false,
          theme_category:
            THEME_CONFIGURATIONS[event.newTheme]?.category || "unknown",
        },
      })
    }

    // Development logging removed - theme changes visible in UI
  } catch (error) {
    // Silent fail in production
    if (process.env.NODE_ENV === "development") {
      console.warn("Theme toggle analytics tracking failed:", error)
    }
  }
}

/**
 * Get next theme in cycle for compact toggle
 */
const getNextTheme = (
  currentTheme: string,
  availableThemes: string[]
): string => {
  const currentIndex = availableThemes.indexOf(currentTheme)
  const nextIndex = (currentIndex + 1) % availableThemes.length
  return availableThemes[nextIndex]
}

/**
 * Generate accessibility label for theme
 */
const getThemeAccessibilityLabel = (
  theme: string,
  isActive: boolean = false
): string => {
  const config = THEME_CONFIGURATIONS[theme]
  if (!config) return theme

  const activePrefix = isActive ? "Tema activo: " : "Cambiar a tema: "
  return `${activePrefix}${config.label}. ${config.description}`
}

// =====================================================
// MAIN THEME TOGGLE COMPONENT
// =====================================================

/**
 * Enterprise Theme Toggle Component
 *
 * Primary theme toggle with professional animations and comprehensive functionality
 *
 * @param props - Theme toggle configuration
 * @returns JSX element for theme toggle interface
 *
 * @example
 * ```tsx
 * <EnterpriseThemeToggle
 *   variant="default"
 *   size="md"
 *   showLabel={true}
 *   enableAnalytics={true}
 * />
 * ```
 */
export const EnterpriseThemeToggle = React.memo<ThemeToggleProps>(
  ({
    variant = "default",
    size = "md",
    enableAnalytics = true,
    showLabel = false,
    enableKeyboardShortcuts = true,
    className,
    ...props
  }) => {
    const [mounted, setMounted] = React.useState(false)
    const [isChanging, setIsChanging] = React.useState(false)
    const { theme, setTheme, resolvedTheme, themes } = useEnterpriseTheme()

    // Mount safety for SSR
    React.useEffect(() => {
      setMounted(true)
    }, [])

    // Keyboard shortcuts
    /**
     * Keyboard shortcuts setup
     */
    React.useEffect(() => {
      if (!enableKeyboardShortcuts || !mounted) return

      const handleKeyboard = (event: KeyboardEvent) => {
        if (event.ctrlKey && event.shiftKey && event.key === "T") {
          event.preventDefault()
          const availableThemes = themes.filter((t) => t !== "system")
          const nextTheme = getNextTheme(theme || "light", availableThemes)

          // Inline theme change to avoid dependency issues
          const newTheme = nextTheme
          const previousTheme = theme || "light"

          if (newTheme === previousTheme) return

          setIsChanging(true)

          // Track analytics
          if (enableAnalytics) {
            trackThemeToggleAnalytics(
              {
                action: "theme_toggle_clicked",
                previousTheme,
                newTheme,
                variant: variant || "default",
                interactionType: "keyboard",
                timestamp: Date.now(),
              },
              enableAnalytics
            )
          }

          // Apply theme change
          setTheme(newTheme as SupportedTheme)

          // Reset loading state
          setTimeout(() => setIsChanging(false), 300)
        }
      }

      document.addEventListener("keydown", handleKeyboard)
      return () => document.removeEventListener("keydown", handleKeyboard)
    }, [
      theme,
      themes,
      enableKeyboardShortcuts,
      mounted,
      variant,
      enableAnalytics,
      setTheme,
      isChanging,
    ])

    /**
     * Handle theme change with analytics and animation
     */
    const handleThemeChange = React.useCallback(
      (newTheme: string, interactionType: "click" | "keyboard" = "click") => {
        if (isChanging || !mounted) return

        const previousTheme = theme || "light"
        setIsChanging(true)

        // Track analytics
        if (enableAnalytics) {
          trackThemeToggleAnalytics(
            {
              action: "theme_toggle_clicked",
              previousTheme,
              newTheme,
              variant: variant || "default",
              interactionType,
              timestamp: Date.now(),
            },
            enableAnalytics
          )
        }

        // Apply theme change
        setTheme(newTheme as SupportedTheme)

        // Reset loading state
        setTimeout(() => setIsChanging(false), 300)
      },
      [theme, variant, enableAnalytics, setTheme, isChanging, mounted]
    )

    /**
     * Toggle between light and dark for default behavior
     */
    const toggleTheme = React.useCallback(() => {
      const newTheme = resolvedTheme === "dark" ? "light" : "dark"
      handleThemeChange(newTheme)
    }, [resolvedTheme, handleThemeChange])

    // Map size to button component size
    const getButtonSize = (
      toggleSize: "sm" | "md" | "lg" | null
    ): "xs" | "sm" | "default" | "lg" | "xl" | "icon" => {
      if (toggleSize === "sm") return "sm"
      if (toggleSize === "lg") return "lg"
      return "default"
    }

    const buttonSize = getButtonSize(size)
    if (!mounted) {
      return (
        <Button
          variant="outline"
          size={buttonSize}
          disabled
          className={cn(
            themeToggleVariants({ variant, size }),
            "opacity-50",
            className
          )}
        >
          <Loader2 className="h-4 w-4 animate-spin" />
          {showLabel && <span className="ml-2">Cargando...</span>}
        </Button>
      )
    }

    const currentConfig =
      THEME_CONFIGURATIONS[resolvedTheme || theme || "light"]
    const IconComponent = currentConfig?.icon || Sun

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size={buttonSize}
              onClick={toggleTheme}
              disabled={isChanging}
              className={cn(
                themeToggleVariants({ variant, size }),
                "group relative overflow-hidden",
                className
              )}
              aria-label={getThemeAccessibilityLabel(
                resolvedTheme || theme || "light",
                true
              )}
              {...props}
            >
              <div className="flex items-center gap-2">
                {/* Animated icon container */}
                <div className="relative">
                  <div
                    className={cn(
                      "absolute inset-0 flex items-center justify-center transition-all duration-300",
                      isChanging ? "scale-0 opacity-0" : "scale-100 opacity-100"
                    )}
                  >
                    <IconComponent
                      className={cn(
                        "h-4 w-4 transition-colors duration-200",
                        resolvedTheme === "dark"
                          ? "text-blue-400"
                          : "text-yellow-500"
                      )}
                    />
                  </div>

                  {/* Loading spinner during transition */}
                  <div
                    className={cn(
                      "absolute inset-0 flex items-center justify-center transition-all duration-300",
                      isChanging ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    )}
                  >
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>

                  {/* Icon placeholder for consistent sizing */}
                  <div className="h-4 w-4 opacity-0">
                    <IconComponent className="h-4 w-4" />
                  </div>
                </div>

                {/* Theme label */}
                {showLabel && (
                  <span className="text-xs font-medium">
                    {currentConfig?.label || "Tema"}
                  </span>
                )}
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 translate-x-[-100%] -skew-x-12 transform bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-500 group-hover:translate-x-[100%] group-hover:opacity-100" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">
              {currentConfig?.description}
              {enableKeyboardShortcuts && (
                <span className="text-muted-foreground mt-1 block text-xs">
                  Click para cambiar
                </span>
              )}
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }
)

EnterpriseThemeToggle.displayName = "EnterpriseThemeToggle"

// =====================================================
// ADVANCED THEME SELECTOR COMPONENT
// =====================================================

export interface ThemeSelectorProps {
  /** Enable analytics tracking */
  enableAnalytics?: boolean
  /** Show theme previews */
  showPreviews?: boolean
  /** Custom class name */
  className?: string
}

/**
 * Advanced Theme Selector Component
 *
 * Dropdown selector with previews and comprehensive theme options
 *
 * @param props - Theme selector configuration
 * @returns JSX element for theme selector interface
 */
export const AdvancedThemeSelector = React.memo<ThemeSelectorProps>(
  ({ enableAnalytics = true, showPreviews = true, className }) => {
    const [mounted, setMounted] = React.useState(false)
    const [isOpen, setIsOpen] = React.useState(false)
    const { theme, setTheme, resolvedTheme, themes } = useEnterpriseTheme()

    React.useEffect(() => {
      setMounted(true)
    }, [])

    const handleThemeSelect = React.useCallback(
      (newTheme: string) => {
        const previousTheme = theme || "light"

        if (enableAnalytics) {
          trackThemeToggleAnalytics(
            {
              action: "theme_selector_opened",
              previousTheme,
              newTheme,
              variant: "selector",
              interactionType: "click",
              timestamp: Date.now(),
            },
            enableAnalytics
          )
        }

        setTheme(newTheme as SupportedTheme)
        setIsOpen(false)
      },
      [theme, setTheme, enableAnalytics]
    )

    if (!mounted) {
      return (
        <Button
          variant="outline"
          disabled
          className={cn("justify-between", className)}
        >
          <span>Cargando...</span>
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      )
    }

    const currentConfig =
      THEME_CONFIGURATIONS[resolvedTheme || theme || "light"]
    const availableThemes = themes.filter((t) => THEME_CONFIGURATIONS[t])

    return (
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={cn("justify-between", className)}
            aria-label="Seleccionar tema"
          >
            <div className="flex items-center gap-2">
              {currentConfig?.icon && (
                <currentConfig.icon className="h-4 w-4" />
              )}
              <span>{currentConfig?.label || "Tema"}</span>
            </div>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Temas Disponibles</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {/* System themes */}
          {availableThemes
            .filter((t) => THEME_CONFIGURATIONS[t]?.category === "system")
            .map((themeId) => {
              const config = THEME_CONFIGURATIONS[themeId]
              const isActive = (resolvedTheme || theme) === themeId

              return (
                <DropdownMenuItem
                  key={themeId}
                  onClick={() => handleThemeSelect(themeId)}
                  className="cursor-pointer"
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-2">
                      <config.icon className="h-4 w-4" />
                      <div>
                        <div className="font-medium">{config.label}</div>
                        <div className="text-muted-foreground text-xs">
                          {config.description}
                        </div>
                      </div>
                    </div>
                    {showPreviews && (
                      <div className="flex gap-1">
                        <div
                          className="h-3 w-3 rounded-full border"
                          style={{ backgroundColor: config.preview.primary }}
                        />
                        <div
                          className="h-3 w-3 rounded-full border"
                          style={{ backgroundColor: config.preview.secondary }}
                        />
                      </div>
                    )}
                    {isActive && <Check className="h-4 w-4" />}
                  </div>
                </DropdownMenuItem>
              )
            })}

          <DropdownMenuSeparator />

          {/* Standard themes */}
          {availableThemes
            .filter((t) => THEME_CONFIGURATIONS[t]?.category === "standard")
            .map((themeId) => {
              const config = THEME_CONFIGURATIONS[themeId]
              const isActive = (resolvedTheme || theme) === themeId

              return (
                <DropdownMenuItem
                  key={themeId}
                  onClick={() => handleThemeSelect(themeId)}
                  className="cursor-pointer"
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center gap-2">
                      <config.icon className="h-4 w-4" />
                      <div>
                        <div className="font-medium">{config.label}</div>
                        <div className="text-muted-foreground text-xs">
                          {config.description}
                        </div>
                      </div>
                    </div>
                    {showPreviews && (
                      <div className="flex gap-1">
                        <div
                          className="h-3 w-3 rounded-full border"
                          style={{ backgroundColor: config.preview.primary }}
                        />
                        <div
                          className="h-3 w-3 rounded-full border"
                          style={{ backgroundColor: config.preview.secondary }}
                        />
                      </div>
                    )}
                    {isActive && <Check className="h-4 w-4" />}
                  </div>
                </DropdownMenuItem>
              )
            })}

          {/* Eventify custom themes */}
          {availableThemes.some(
            (t) => THEME_CONFIGURATIONS[t]?.category === "eventify"
          ) && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Temas Eventify</DropdownMenuLabel>
                {availableThemes
                  .filter((t) => THEME_CONFIGURATIONS[t]?.category === "eventify")
                  .map((themeId) => {
                    const config = THEME_CONFIGURATIONS[themeId]
                    const isActive = (resolvedTheme || theme) === themeId

                    return (
                      <DropdownMenuItem
                        key={themeId}
                        onClick={() => handleThemeSelect(themeId)}
                        className="cursor-pointer"
                      >
                        <div className="flex w-full items-center justify-between">
                          <div className="flex items-center gap-2">
                            <config.icon className="h-4 w-4" />
                            <div>
                              <div className="font-medium">{config.label}</div>
                              <div className="text-muted-foreground text-xs">
                                {config.description}
                              </div>
                            </div>
                          </div>
                          {showPreviews && (
                            <div className="flex gap-1">
                              <div
                                className="h-3 w-3 rounded-full border"
                                style={{
                                  backgroundColor: config.preview.primary,
                                }}
                              />
                              <div
                                className="h-3 w-3 rounded-full border"
                                style={{
                                  backgroundColor: config.preview.secondary,
                                }}
                              />
                            </div>
                          )}
                          {isActive && <Check className="h-4 w-4" />}
                        </div>
                      </DropdownMenuItem>
                    )
                  })}
              </>
            )}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
)

AdvancedThemeSelector.displayName = "AdvancedThemeSelector"

// =====================================================
// COMPACT THEME TOGGLE COMPONENT
// =====================================================

export interface CompactThemeToggleProps {
  /** Enable analytics tracking */
  enableAnalytics?: boolean
  /** Custom class name */
  className?: string
}

/**
 * Compact Theme Toggle Component
 *
 * Minimal theme toggle for constrained spaces with cycling functionality
 *
 * @param props - Compact toggle configuration
 * @returns JSX element for compact theme toggle
 */
export const CompactThemeToggle = React.memo<CompactThemeToggleProps>(
  ({ enableAnalytics = true, className }) => {
    const [mounted, setMounted] = React.useState(false)
    const { theme, setTheme, resolvedTheme, themes } = useEnterpriseTheme()

    React.useEffect(() => {
      setMounted(true)
    }, [])

    const cycleTheme = React.useCallback(() => {
      const availableThemes = themes.filter((t) => t !== "system")
      const nextTheme = getNextTheme(theme || "light", availableThemes)

      if (enableAnalytics) {
        trackThemeToggleAnalytics(
          {
            action: "theme_toggle_clicked",
            previousTheme: theme || "light",
            newTheme: nextTheme,
            variant: "compact",
            interactionType: "click",
            timestamp: Date.now(),
          },
          enableAnalytics
        )
      }

      setTheme(nextTheme as SupportedTheme)
    }, [theme, themes, setTheme, enableAnalytics])

    if (!mounted) {
      return (
        <Button
          variant="ghost"
          size="sm"
          disabled
          className={cn("h-8 w-8 p-0", className)}
        >
          <Loader2 className="h-4 w-4 animate-spin" />
        </Button>
      )
    }

    const currentConfig =
      THEME_CONFIGURATIONS[resolvedTheme || theme || "light"]
    const IconComponent = currentConfig?.icon || Sun

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              onClick={cycleTheme}
              className={cn("h-8 w-8 rounded-full p-0", className)}
              aria-label={getThemeAccessibilityLabel(
                resolvedTheme || theme || "light"
              )}
            >
              <IconComponent className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">{currentConfig?.label}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }
)

CompactThemeToggle.displayName = "CompactThemeToggle"

// =====================================================
// LEGACY COMPATIBILITY EXPORTS
// =====================================================

/**
 * Legacy ThemeToggle component for backward compatibility
 * @deprecated Use EnterpriseThemeToggle instead
 */
export const ThemeToggle = EnterpriseThemeToggle

/**
 * Legacy ThemeSelector component for backward compatibility
 * @deprecated Use AdvancedThemeSelector instead
 */
export const ThemeSelector = AdvancedThemeSelector

// Export default for convenience
export default EnterpriseThemeToggle
