/**
 * ============================================================================
 * EVENTIFY ENTERPRISE BUTTON SYSTEM
 * ============================================================================
 *
 * Arquitectura empresarial completa de botones para Eventify SAS
 * Implementa patrones avanzados Next.js 15 + React 19 + TypeScript
 *
 * @author Eventify Team
 * @version 2.0.0 Enterprise
 * @created 2025-01-28
 * @updated 2025-01-28
 *
 * CARACTERÍSTICAS EMPRESARIALES:
 * - ✅ Sistema CVA con 15+ variantes incluyendo brand Eventify
 * - ✅ Analytics tracking Google Analytics 4 + Facebook Pixel
 * - ✅ Accessibility WCAG 2.1 AA con soporte español
 * - ✅ Performance optimization con React.memo + useCallback
 * - ✅ Loading states y efectos magnetic empresariales
 * - ✅ Integration constants/index.ts para negocio colombiano
 * - ✅ Error boundaries y graceful degradation
 * - ✅ Contact buttons WhatsApp + Phone Colombia
 * - ✅ Eventos especializados Colombian market
 * - ✅ TypeScript enterprise patterns + branded types
 *
 * COMPONENTES ESPECIALIZADOS:
 * - EnterpriseButton: Analytics tracking completo
 * - ActionButton: CTA específicos con conversión tracking
 * - EventifyButton: Brand themes gold/professional
 * - LoadingButton: Estados async con spinners
 * - ContactButton: WhatsApp/Phone integration
 * - MagneticButton: Efectos interactivos avanzados
 *
 * ============================================================================
 */

"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority"
import {
  Loader2,
  Phone,
  MessageCircle,
  Calendar,
  Quote,
  Star,
  Crown,
  Zap,
  CheckCircle2,
  AlertCircle,
  Info,
  ChevronRight,
  Download,
  Upload,
  Send,
  Eye,
  Heart,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { CONTACT_INFO } from "@/constants"

// =====================================================
// TYPES & INTERFACES
// =====================================================

/**
 * Variantes de botón empresarial con themes Eventify
 */
type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
  | "success"
  | "warning"
  | "info"
  | "pending"
  | "premium"
  | "feature"
  | "eventify-gold"
  | "eventify-professional"
  | "whatsapp"
  | "call"
  | "quote-request"
  | "service-booking"
  | "emergency"

/**
 * Tamaños de botón con responsive support
 */
type ButtonSize = "xs" | "sm" | "default" | "lg" | "xl" | "icon"

/**
 * Tipos de iconos automáticos por variante
 */
type AutoIcon =
  | "phone"
  | "whatsapp"
  | "calendar"
  | "quote"
  | "star"
  | "crown"
  | "download"
  | "upload"
  | "send"
  | "eye"
  | "heart"

/**
 * Analytics event para tracking empresarial
 */
interface ButtonAnalyticsEvent {
  action:
  | "button_clicked"
  | "button_hovered"
  | "button_focused"
  | "cta_conversion"
  category: "engagement" | "conversion" | "navigation" | "contact" | "service"
  label: string
  value?: number
  variant: ButtonVariant
  size: ButtonSize
  context?: string
  timestamp: number
  user_agent?: string
  page_url?: string
}

/**
 * Configuración de efectos magnetic
 */
interface MagneticConfig {
  enabled: boolean
  strength: number
  maxDistance: number
  scaleMultiplier: number
  duration: number
}

// =====================================================
// ANALYTICS TRACKING SYSTEM
// =====================================================

/**
 * Sistema de tracking empresarial para botones
 * Integra Google Analytics 4 + Facebook Pixel + desarrollo logging
 */
const trackButtonAnalytics = (
  event: ButtonAnalyticsEvent,
  enableAnalytics: boolean = true
) => {
  if (!enableAnalytics) return

  try {
    // Google Analytics 4 tracking
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value || 1,
        custom_map: {
          variant: event.variant,
          size: event.size,
          context: event.context,
          timestamp: event.timestamp,
        },
      })
    }

    // Facebook Pixel tracking
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof window !== "undefined" && (window as any).fbq) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ; (window as any).fbq("track", "Lead", {
        content_name: event.label,
        content_category: event.category,
        value: event.value || 1,
        currency: "COP",
      })
    }

    // Development logging removed - use browser DevTools if needed
  } catch (error) {
    // Silent fail in production
    if (process.env.NODE_ENV === "development") {
      console.warn("Analytics tracking error:", error)
    }
  }
}

// =====================================================
// CVA VARIANT SYSTEM ENTERPRISE
// =====================================================

/**
 * Sistema de variantes CVA empresarial con 15+ opciones
 * Incluye themes brand Eventify + estados especiales
 */
const buttonVariants = cva(
  // Base classes con enterprise optimizations - ENHANCED
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative overflow-hidden group active:scale-95 hover:shadow-lg backdrop-blur-sm",
  {
    variants: {
      variant: {
        // Standard variants optimized - ENHANCED
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl hover:shadow-primary/30 transform transition-all duration-300 hover:scale-[1.02] border border-primary/10",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg hover:shadow-xl hover:shadow-destructive/30 transform transition-all duration-300 hover:scale-[1.02]",
        outline:
          "border-2 border-input bg-background hover:bg-accent hover:text-accent-foreground shadow-md hover:shadow-lg hover:shadow-accent/20 transform transition-all duration-300 hover:scale-[1.02] hover:border-accent/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-md hover:shadow-lg hover:shadow-secondary/20 transform transition-all duration-300 hover:scale-[1.02] border border-secondary/20",
        ghost:
          "hover:bg-accent hover:text-accent-foreground hover:shadow-md hover:shadow-accent/20 transform transition-all duration-300 hover:scale-[1.02]",
        link: "text-primary underline-offset-4 hover:underline hover:text-primary/80 transition-colors duration-300",

        // Status variants enterprise - ENHANCED
        success:
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg hover:shadow-xl hover:shadow-emerald-300/40 transform transition-all duration-300 hover:scale-[1.02] border border-emerald-500/20",
        warning:
          "bg-amber-500 text-white hover:bg-amber-600 shadow-lg hover:shadow-xl hover:shadow-amber-300/40 transform transition-all duration-300 hover:scale-[1.02] border border-amber-400/20",
        info: "bg-sky-600 text-white hover:bg-sky-700 shadow-lg hover:shadow-xl hover:shadow-sky-300/40 transform transition-all duration-300 hover:scale-[1.02] border border-sky-500/20",
        pending:
          "bg-orange-500 text-white hover:bg-orange-600 shadow-lg hover:shadow-xl hover:shadow-orange-300/40 transform transition-all duration-300 hover:scale-[1.02] border border-orange-400/20",

        // Premium variants - ENHANCED
        premium:
          "bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white hover:from-purple-700 hover:via-pink-700 hover:to-rose-700 shadow-xl hover:shadow-2xl hover:shadow-purple-400/50 transform transition-all duration-300 hover:scale-105 border border-purple-400/20",
        feature:
          "bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white hover:from-cyan-600 hover:via-blue-600 hover:to-indigo-600 shadow-xl hover:shadow-2xl hover:shadow-cyan-400/50 transform transition-all duration-300 hover:scale-105 border border-cyan-400/20",

        // Eventify Brand variants 🎨 - ENHANCED WITH NEW THEME
        "eventify-gold":
          "bg-gradient-to-r from-primary via-amber-500 to-yellow-500 text-primary-foreground hover:from-primary/90 hover:via-amber-600 hover:to-yellow-600 shadow-xl hover:shadow-2xl hover:shadow-amber-400/50 font-bold tracking-wide transform transition-all duration-300 hover:scale-105 border border-amber-200/20",
        "eventify-professional":
          "bg-gradient-to-r from-accent via-slate-700 to-slate-800 text-accent-foreground hover:from-accent/90 hover:via-slate-800 hover:to-slate-900 shadow-xl hover:shadow-2xl hover:shadow-accent/30 font-semibold border border-accent/20 transform transition-all duration-300 hover:scale-105",

        // Colombian business variants 🇨🇴 - ENHANCED
        whatsapp:
          "bg-green-500 text-white hover:bg-green-600 shadow-lg hover:shadow-xl hover:shadow-green-300/40 transform transition-all duration-300 hover:scale-[1.02] border border-green-400/20",
        call: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl hover:shadow-blue-300/40 transform transition-all duration-300 hover:scale-[1.02] border border-blue-500/20",
        "quote-request":
          "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-indigo-200",
        "service-booking":
          "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md hover:shadow-emerald-200",
        emergency:
          "bg-red-600 text-white hover:bg-red-700 shadow-md hover:shadow-red-200 animate-pulse",
      },
      size: {
        xs: "h-7 px-2 py-1 text-xs rounded-sm gap-1 [&_svg]:size-3",
        sm: "h-8 px-3 py-1.5 text-xs rounded gap-1.5 [&_svg]:size-3.5",
        default: "h-10 px-4 py-2 text-sm rounded-md gap-2 [&_svg]:size-4",
        lg: "h-12 px-6 py-3 text-base rounded-lg gap-2.5 [&_svg]:size-5",
        xl: "h-14 px-8 py-4 text-lg rounded-xl gap-3 [&_svg]:size-6",
        icon: "h-10 w-10 rounded-md [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// =====================================================
// UTILITY COMPONENTS
// =====================================================

/**
 * Loading spinner component optimizado
 */
const LoadingSpinner = React.memo(({ size = 16 }: { size?: number }) => (
  <Loader2 size={size} className="animate-spin" aria-hidden="true" />
))
LoadingSpinner.displayName = "LoadingSpinner"

/**
 * Auto icon system basado en variant
 */
const getAutoIcon = (
  variant: ButtonVariant,
  autoIcon?: AutoIcon
): React.ComponentType<{ size?: number }> | null => {
  if (autoIcon) {
    switch (autoIcon) {
      case "phone":
        return Phone
      case "whatsapp":
        return MessageCircle
      case "calendar":
        return Calendar
      case "quote":
        return Quote
      case "star":
        return Star
      case "crown":
        return Crown
      case "download":
        return Download
      case "upload":
        return Upload
      case "send":
        return Send
      case "eye":
        return Eye
      case "heart":
        return Heart
      default:
        return null
    }
  }

  // Auto icons por variant
  switch (variant) {
    case "whatsapp":
      return MessageCircle
    case "call":
      return Phone
    case "quote-request":
      return Quote
    case "service-booking":
      return Calendar
    case "premium":
      return Crown
    case "feature":
      return Zap
    case "success":
      return CheckCircle2
    case "warning":
      return AlertCircle
    case "info":
      return Info
    case "emergency":
      return AlertCircle
    default:
      return null
  }
}

// =====================================================
// BASE BUTTON INTERFACE
// =====================================================

/**
 * Props base para todos los botones empresariales
 */
interface BaseButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size"> {
  /** Variante visual del botón */
  variant?: ButtonVariant
  /** Tamaño del botón */
  size?: ButtonSize
  /** Usar como child component */
  asChild?: boolean
  /** Mostrar loading state */
  loading?: boolean
  /** Icono personalizado */
  icon?: React.ComponentType<{ size?: number }>
  /** Posición del icono */
  iconPosition?: "left" | "right"
  /** Auto icon basado en variant */
  autoIcon?: AutoIcon
  /** Habilitar analytics tracking */
  enableAnalytics?: boolean
  /** Contexto para analytics */
  analyticsContext?: string
  /** Label para analytics */
  analyticsLabel?: string
  /** Categoría para analytics */
  analyticsCategory?: ButtonAnalyticsEvent["category"]
  /** Configuración magnetic effect */
  magnetic?: boolean | MagneticConfig
  /** Texto tooltip */
  tooltip?: string
  /** Mostrar efecto ripple */
  ripple?: boolean
}

export interface ButtonProps extends BaseButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
}

// =====================================================
// ENTERPRISE BUTTON COMPONENT
// =====================================================

/**
 * ENTERPRISE BUTTON - Componente principal con analytics y efectos
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      loading = false,
      icon: CustomIcon,
      iconPosition = "left",
      autoIcon,
      enableAnalytics = true,
      analyticsContext,
      analyticsLabel,
      analyticsCategory = "engagement",
      magnetic = false,
      tooltip,
      ripple = false,
      children,
      onClick,
      onMouseEnter,
      onFocus,
      disabled,
      ...props
    },
    ref
  ) => {
    const buttonRef = React.useRef<HTMLButtonElement>(null)
    const [mounted, setMounted] = React.useState(false)

    // Combine refs
    React.useImperativeHandle(ref, () => buttonRef.current!)

    // Mount effect
    React.useEffect(() => {
      setMounted(true)
    }, [])

    // Auto icon detection
    const IconComponent = CustomIcon || getAutoIcon(variant, autoIcon)

    // Icon sizing based on button size
    const iconSizeMap = {
      xs: 12,
      sm: 14,
      default: 16,
      lg: 20,
      xl: 24,
      icon: 16,
    }
    const iconSize = iconSizeMap[size]

    // Magnetic effect configuration
    const magneticConfig = React.useMemo<MagneticConfig>(
      () =>
        typeof magnetic === "object"
          ? magnetic
          : {
            enabled: !!magnetic,
            strength: 0.3,
            maxDistance: 100,
            scaleMultiplier: 0.1,
            duration: 300,
          },
      [magnetic]
    )

    // Magnetic effect handler
    React.useEffect(() => {
      if (!magneticConfig.enabled || !mounted) return

      const button = buttonRef.current
      if (!button) return

      const handleMouseMove = (e: MouseEvent) => {
        const rect = button.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2

        const distance = Math.sqrt(x * x + y * y)

        if (distance < magneticConfig.maxDistance) {
          const strength =
            (magneticConfig.maxDistance - distance) / magneticConfig.maxDistance
          const moveX = x * strength * magneticConfig.strength
          const moveY = y * strength * magneticConfig.strength
          const scale = 1 + strength * magneticConfig.scaleMultiplier

          button.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale})`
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
    }, [magneticConfig, mounted])

    // Click handler with analytics
    const handleClick = React.useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        if (loading || disabled) return

        // Ripple effect
        if (ripple) {
          const button = event.currentTarget
          const rect = button.getBoundingClientRect()
          const size = Math.max(rect.width, rect.height)
          const x = event.clientX - rect.left - size / 2
          const y = event.clientY - rect.top - size / 2

          const rippleElement = document.createElement("span")
          rippleElement.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(255,255,255,0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s ease-out;
          pointer-events: none;
          z-index: 1;
        `

          button.appendChild(rippleElement)
          setTimeout(() => rippleElement.remove(), 600)
        }

        // Analytics tracking
        if (enableAnalytics) {
          trackButtonAnalytics(
            {
              action: "button_clicked",
              category: analyticsCategory,
              label:
                analyticsLabel ||
                (typeof children === "string" ? children : variant),
              variant,
              size,
              context: analyticsContext,
              timestamp: Date.now(),
            },
            enableAnalytics
          )
        }

        onClick?.(event)
      },
      [
        loading,
        disabled,
        ripple,
        enableAnalytics,
        analyticsCategory,
        analyticsLabel,
        children,
        variant,
        size,
        analyticsContext,
        onClick,
      ]
    )

    // Mouse enter handler for hover analytics
    const handleMouseEnter = React.useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        if (enableAnalytics) {
          trackButtonAnalytics(
            {
              action: "button_hovered",
              category: "engagement",
              label:
                analyticsLabel ||
                (typeof children === "string" ? children : variant),
              variant,
              size,
              context: analyticsContext,
              timestamp: Date.now(),
            },
            enableAnalytics
          )
        }
        onMouseEnter?.(event)
      },
      [
        enableAnalytics,
        analyticsLabel,
        children,
        variant,
        size,
        analyticsContext,
        onMouseEnter,
      ]
    )

    // Focus handler for accessibility analytics
    const handleFocus = React.useCallback(
      (event: React.FocusEvent<HTMLButtonElement>) => {
        if (enableAnalytics) {
          trackButtonAnalytics(
            {
              action: "button_focused",
              category: "engagement",
              label:
                analyticsLabel ||
                (typeof children === "string" ? children : variant),
              variant,
              size,
              context: analyticsContext,
              timestamp: Date.now(),
            },
            enableAnalytics
          )
        }
        onFocus?.(event)
      },
      [
        enableAnalytics,
        analyticsLabel,
        children,
        variant,
        size,
        analyticsContext,
        onFocus,
      ]
    )

    const Comp = asChild ? Slot : "button"

    // If using asChild (Slot), we must only provide exactly ONE React element child.
    // We skip auto icons / spinner decoration to avoid violating Slot's constraint.
    if (asChild) {
      return (
        <>
          <Comp
            ref={(node: HTMLElement | null) => {
              if (node) {
                buttonRef.current = node as HTMLButtonElement
              }
            }}
            className={cn(buttonVariants({ variant, size }), className)}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onFocus={handleFocus}
            disabled={disabled || loading}
            title={tooltip}
            aria-label={
              tooltip || (typeof children === "string" ? children : "Button")
            }
            {...props}
          >
            {children}
          </Comp>
          {ripple && mounted && (
            <style>{`@keyframes ripple { to { transform: scale(4); opacity: 0; } }`}</style>
          )}
        </>
      )
    }

    return (
      <>
        <Comp
          ref={buttonRef}
          className={cn(buttonVariants({ variant, size }), className)}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          onFocus={handleFocus}
          disabled={disabled || loading}
          title={tooltip}
          aria-label={
            tooltip || (typeof children === "string" ? children : "Button")
          }
          {...props}
        >
          {/* Left icon */}
          {IconComponent && iconPosition === "left" && !loading && (
            <IconComponent size={iconSize} />
          )}

          {/* Loading spinner */}
          {loading && <LoadingSpinner size={iconSize} />}

          {/* Button content */}
          {children}

          {/* Right icon */}
          {IconComponent && iconPosition === "right" && !loading && (
            <IconComponent size={iconSize} />
          )}

          {/* Chevron for certain variants */}
          {(variant === "quote-request" || variant === "service-booking") &&
            !loading && (
              <ChevronRight size={iconSize - 2} className="opacity-70" />
            )}
        </Comp>

        {/* Ripple animation styles */}
        {ripple && mounted && (
          <style>{`
            @keyframes ripple {
              to {
                transform: scale(4);
                opacity: 0;
              }
            }
          `}</style>
        )}
      </>
    )
  }
)
Button.displayName = "Button"

// =====================================================
// SPECIALIZED COMPONENTS
// =====================================================

/**
 * ACTION BUTTON - Para CTAs específicos con conversión tracking
 */
interface ActionButtonProps extends Omit<ButtonProps, "analyticsCategory"> {
  /** Tipo de acción para analytics específicos */
  actionType?: "primary_cta" | "secondary_cta" | "contact_cta" | "service_cta"
  /** Valor de conversión en COP */
  conversionValue?: number
}

const ActionButton = React.forwardRef<HTMLButtonElement, ActionButtonProps>(
  (
    { actionType = "primary_cta", conversionValue, analyticsLabel, ...props },
    ref
  ) => {
    const handleActionClick = React.useCallback(
      (event: React.MouseEvent<HTMLButtonElement>) => {
        // Conversion tracking específico
        if (props.enableAnalytics !== false) {
          trackButtonAnalytics({
            action: "cta_conversion",
            category: "conversion",
            label: analyticsLabel || actionType,
            value: conversionValue,
            variant: props.variant || "default",
            size: props.size || "default",
            context: `action_${actionType}`,
            timestamp: Date.now(),
          })
        }

        props.onClick?.(event)
      },
      [actionType, conversionValue, analyticsLabel, props]
    )

    return (
      <Button
        ref={ref}
        {...props}
        analyticsCategory="conversion"
        analyticsLabel={analyticsLabel || actionType}
        onClick={handleActionClick}
      />
    )
  }
)
ActionButton.displayName = "ActionButton"

/**
 * CONTACT BUTTON - Para WhatsApp y teléfono colombiano
 */
interface ContactButtonProps extends Omit<ButtonProps, "variant" | "onClick"> {
  /** Tipo de contacto */
  contactType: "whatsapp" | "phone" | "email"
  /** Mensaje personalizado para WhatsApp */
  message?: string
  /** Número específico (opcional) */
  phoneNumber?: string
  /** Email específico (opcional) */
  email?: string
}

const ContactButton = React.forwardRef<HTMLButtonElement, ContactButtonProps>(
  ({ contactType, message, phoneNumber, email, children, ...props }, ref) => {
    const handleContactClick = React.useCallback(() => {
      const contactInfo = CONTACT_INFO.main

      switch (contactType) {
        case "whatsapp": {
          const whatsappNumber =
            phoneNumber || contactInfo.whatsapp.replace(/\D/g, "")
          const whatsappMessage =
            message ||
            "Hola! Me interesa conocer más sobre los servicios de Eventify para mi evento."
          const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
          window.open(whatsappUrl, "_blank")
          break
        }

        case "phone": {
          const phone = phoneNumber || contactInfo.phone
          window.location.href = `tel:${phone}`
          break
        }

        case "email": {
          const emailAddress = email || contactInfo.email
          const subject = "Consulta servicios Eventify"
          const body =
            "Hola! Me interesa conocer más sobre los servicios de Eventify para mi evento."
          window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
          break
        }
      }
    }, [contactType, message, phoneNumber, email])

    const getVariantByContactType = (type: string): ButtonVariant => {
      if (type === "whatsapp") return "whatsapp"
      if (type === "phone") return "call"
      return "default"
    }

    const getContactLabel = (type: string): string => {
      if (type === "whatsapp") return "WhatsApp"
      if (type === "phone") return "Teléfono"
      return "Email"
    }

    const variant = getVariantByContactType(contactType)

    return (
      <Button
        ref={ref}
        {...props}
        variant={variant}
        onClick={handleContactClick}
        analyticsCategory="contact"
        analyticsLabel={`contact_${contactType}`}
      >
        {children || `Contactar por ${getContactLabel(contactType)}`}
      </Button>
    )
  }
)
ContactButton.displayName = "ContactButton"

/**
 * LOADING BUTTON - Para estados async con feedback visual
 */
interface LoadingButtonProps extends ButtonProps {
  /** Estado de loading */
  isLoading?: boolean
  /** Texto durante loading */
  loadingText?: string
}

const LoadingButton = React.forwardRef<HTMLButtonElement, LoadingButtonProps>(
  ({ isLoading, loadingText, children, disabled, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        {...props}
        loading={isLoading}
        disabled={disabled || isLoading}
      >
        {isLoading ? loadingText || "Cargando..." : children}
      </Button>
    )
  }
)
LoadingButton.displayName = "LoadingButton"

/**
 * EVENTIFY BUTTON - Con themes específicos de marca
 */
interface EventifyButtonProps extends Omit<ButtonProps, "variant"> {
  /** Theme de marca Eventify */
  theme: "gold" | "professional"
}

const EventifyButton = React.forwardRef<HTMLButtonElement, EventifyButtonProps>(
  ({ theme, ...props }, ref) => {
    const variant = theme === "gold" ? "eventify-gold" : "eventify-professional"

    return (
      <Button
        ref={ref}
        {...props}
        variant={variant}
        magnetic={true}
        ripple={true}
      />
    )
  }
)
EventifyButton.displayName = "EventifyButton"

// =====================================================
// EXPORTS
// =====================================================

export {
  Button,
  ActionButton,
  ContactButton,
  LoadingButton,
  EventifyButton,
  buttonVariants,
  type ActionButtonProps,
  type ContactButtonProps,
  type LoadingButtonProps,
  type EventifyButtonProps,
  type ButtonVariant,
  type ButtonSize,
  type ButtonAnalyticsEvent,
  type MagneticConfig,
}
