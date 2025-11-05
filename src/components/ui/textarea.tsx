/**
 * @fileoverview Enterprise Textarea System for Eventify - Professional Event Services
 * Comprehensive textarea components with Colombian business integration and accessibility excellence
 * Auto-resize functionality, character counting, analytics, form integration, and performance optimizations
 *
 * @author Eventify Team
 * @version 3.0.0 Enterprise
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  MessageCircle,
  FileText,
  User,
  Calendar,
  Star,
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
  Hash,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

// =====================================================
// Enterprise Analytics Type Guards for Textarea Tracking
// =====================================================

// Type guards for analytics functions
const hasGoogleAnalytics = (
  win: Window
): win is Window & {
  gtag: (
    command: string,
    targetId: string,
    config?: Record<string, unknown>
  ) => void
} => {
  return (
    "gtag" in win &&
    typeof (win as unknown as { gtag?: unknown }).gtag === "function"
  )
}

const hasFacebookPixel = (
  win: Window
): win is Window & {
  fbq: (command: string, event: string, data?: Record<string, unknown>) => void
} => {
  return (
    "fbq" in win &&
    typeof (win as unknown as { fbq?: unknown }).fbq === "function"
  )
}

// =====================================================
// Enterprise Textarea Analytics Configuration
// =====================================================

interface TextareaAnalyticsEvent {
  event_name:
    | "textarea_focused"
    | "textarea_input"
    | "textarea_submitted"
    | "character_limit_reached"
    | "auto_resize_triggered"
  event_category:
    | "form_engagement"
    | "user_interaction"
    | "content_creation"
    | "validation"
  textarea_type: string
  content_length: number
  max_length?: number
  interaction_type: "focus" | "input" | "submit" | "resize" | "validation"
  is_valid?: boolean
  field_purpose: "contact" | "description" | "comment" | "form" | "general"
}

const trackTextareaEvent = (analyticsEvent: TextareaAnalyticsEvent): void => {
  try {
    // Google Analytics 4 with enterprise type safety
    if (typeof window !== "undefined" && hasGoogleAnalytics(window)) {
      window.gtag("event", analyticsEvent.event_name, {
        event_category: analyticsEvent.event_category,
        textarea_type: analyticsEvent.textarea_type,
        content_length: analyticsEvent.content_length,
        max_length: analyticsEvent.max_length,
        interaction_type: analyticsEvent.interaction_type,
        is_valid: analyticsEvent.is_valid,
        field_purpose: analyticsEvent.field_purpose,
        custom_parameter_1: `${analyticsEvent.textarea_type}_${analyticsEvent.field_purpose}`,
        value: analyticsEvent.content_length,
      })
    }

    // Facebook Pixel with enterprise type safety
    if (typeof window !== "undefined" && hasFacebookPixel(window)) {
      window.fbq("track", "TextareaInteraction", {
        content_type: "textarea_input",
        content_category: analyticsEvent.field_purpose,
        interaction_type: analyticsEvent.interaction_type,
        textarea_type: analyticsEvent.textarea_type,
        content_length: analyticsEvent.content_length,
      })
    }
  } catch (error) {
    // Graceful degradation - log in development
    if (process.env.NODE_ENV === "development") {
      console.warn("Textarea analytics tracking failed:", error)
    }
  }
}

// =====================================================
// Enterprise CVA Textarea Variant System
// =====================================================

const textareaVariants = cva(
  // Base styles with Colombian market accessibility
  "border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex min-h-[80px] w-full rounded-md border px-3 py-2 text-base focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm transition-all duration-200 resize-none",
  {
    variants: {
      // Textarea visual variants for different contexts
      variant: {
        default: "border-input bg-background",
        outline: "border-2 border-input bg-transparent hover:border-ring/50",
        filled: "bg-muted border-transparent hover:bg-muted/80",
        ghost:
          "border-transparent bg-transparent hover:bg-accent hover:text-accent-foreground",
        underline:
          "border-0 border-b-2 border-input rounded-none bg-transparent px-0 focus-visible:ring-0 focus-visible:border-ring",
        floating:
          "border-input bg-background placeholder:opacity-0 peer focus:placeholder:opacity-100",
        // Status variants
        success:
          "border-green-500 bg-green-50 dark:bg-green-950/20 focus-visible:ring-green-500",
        warning:
          "border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20 focus-visible:ring-yellow-500",
        error:
          "border-red-500 bg-red-50 dark:bg-red-950/20 focus-visible:ring-red-500",
        info: "border-blue-500 bg-blue-50 dark:bg-blue-950/20 focus-visible:ring-blue-500",
        // Eventify brand variants
        "eventify-gold":
          "border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20 focus-visible:ring-yellow-500 font-medium",
        "eventify-professional":
          "border-blue-900 bg-blue-50 dark:bg-blue-950/20 focus-visible:ring-blue-900 font-medium",
        // Specialized variants
        contact:
          "border-green-500 bg-green-50 dark:bg-green-950/20 focus-visible:ring-green-500",
        description:
          "border-blue-500 bg-blue-50 dark:bg-blue-950/20 focus-visible:ring-blue-500 min-h-[120px]",
        comment:
          "border-purple-500 bg-purple-50 dark:bg-purple-950/20 focus-visible:ring-purple-500 min-h-[100px]",
      },

      // Size variants for different contexts
      size: {
        sm: "min-h-[60px] px-2 py-1 text-sm",
        md: "min-h-[80px] px-3 py-2 text-base md:text-sm",
        lg: "min-h-[120px] px-4 py-3 text-base",
        xl: "min-h-[160px] px-4 py-4 text-lg",
      },

      // Auto-resize behavior
      resize: {
        none: "resize-none",
        auto: "resize-none overflow-hidden",
        vertical: "resize-y",
        both: "resize",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      resize: "none",
    },
  }
)

// =====================================================
// Enterprise TypeScript Interfaces
// =====================================================

// Base textarea props with enterprise extensions
interface BaseTextareaProps
  extends Omit<React.ComponentPropsWithoutRef<"textarea">, "size"> {
  /** Visual variant of the textarea */
  variant?: VariantProps<typeof textareaVariants>["variant"]
  /** Size of the textarea */
  size?: VariantProps<typeof textareaVariants>["size"]
  /** Resize behavior */
  resize?: VariantProps<typeof textareaVariants>["resize"]
  /** Icon to display in the label */
  icon?: LucideIcon
  /** Enable analytics tracking */
  enableAnalytics?: boolean
  /** Field purpose for analytics */
  fieldPurpose?: TextareaAnalyticsEvent["field_purpose"]
  /** Character limit */
  maxLength?: number
  /** Show character count */
  showCharacterCount?: boolean
  /** Auto-resize functionality */
  autoResize?: boolean
  /** Minimum height for auto-resize */
  minHeight?: number
  /** Maximum height for auto-resize */
  maxHeight?: number
  /** Label text */
  label?: string
  /** Help text to display */
  helpText?: string
  /** Error message */
  error?: string
  /** Success message */
  success?: string
  /** Required field indicator */
  required?: boolean
}

// Contact textarea specific props
interface ContactTextareaProps extends BaseTextareaProps {
  /** Contact type for pre-filled messages */
  contactType?: "general" | "quote" | "service" | "emergency" | "support"
  /** Auto-fill Colombian context */
  includeColombianContext?: boolean
}

// Description textarea props
interface DescriptionTextareaProps extends BaseTextareaProps {
  /** Event type for context */
  eventType?: "wedding" | "corporate" | "concert" | "quinceañera" | "festival"
  /** Suggested prompts */
  showPrompts?: boolean
}

// Comment textarea props
interface CommentTextareaProps extends BaseTextareaProps {
  /** Rating integration */
  rating?: number
  /** Review type */
  reviewType?: "service" | "equipment" | "overall" | "staff"
}

// Form textarea with React Hook Form integration
interface FormTextareaProps extends BaseTextareaProps {
  /** Form field name */
  name: string
  /** Validation rules */
  rules?: Record<string, unknown>
  /** Form control integration */
  control?: unknown
}

// =====================================================
// Auto-Resize Hook
// =====================================================

const useAutoResize = (
  ref: React.RefObject<HTMLTextAreaElement>,
  value: string,
  minHeight: number = 80,
  maxHeight: number = 400,
  enabled: boolean = false
) => {
  React.useEffect(() => {
    if (!enabled || !ref.current) return

    const textarea = ref.current

    // Reset height to auto to get the correct scrollHeight
    textarea.style.height = "auto"

    // Calculate new height
    const scrollHeight = textarea.scrollHeight
    const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight)

    // Set the new height
    textarea.style.height = `${newHeight}px`

    // Track auto-resize event
    trackTextareaEvent({
      event_name: "auto_resize_triggered",
      event_category: "user_interaction",
      textarea_type: "auto_resize",
      content_length: value.length,
      interaction_type: "resize",
      field_purpose: "general",
    })
  }, [value, minHeight, maxHeight, enabled, ref])
}

// =====================================================
// Base Enterprise Textarea Component
// =====================================================

const Textarea = React.forwardRef<HTMLTextAreaElement, BaseTextareaProps>(
  (
    {
      className,
      variant,
      size,
      resize,
      icon: Icon,
      enableAnalytics = true,
      fieldPurpose = "general",
      maxLength,
      showCharacterCount = false,
      autoResize = false,
      minHeight = 80,
      maxHeight = 400,
      label,
      helpText,
      error,
      success,
      required = false,
      value,
      onChange,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    // Internal refs for auto-resize
    const internalRef = React.useRef<HTMLTextAreaElement>(null)
    const textareaRef =
      (ref as React.RefObject<HTMLTextAreaElement>) || internalRef

    // Character counting state
    const [charCount, setCharCount] = React.useState(0)

    // Auto-resize hook
    useAutoResize(
      textareaRef,
      (value as string) || "",
      minHeight,
      maxHeight,
      autoResize
    )

    // Auto-detect variant from props
    const detectedVariant = React.useMemo(() => {
      if (variant) return variant
      if (error) return "error"
      if (success) return "success"
      return "default"
    }, [variant, error, success])

    // Update character count
    React.useEffect(() => {
      const currentValue = (value as string) || ""
      setCharCount(currentValue.length)
    }, [value])

    // Analytics tracking handlers
    const handleFocus = React.useCallback(
      (e: React.FocusEvent<HTMLTextAreaElement>) => {
        if (enableAnalytics) {
          trackTextareaEvent({
            event_name: "textarea_focused",
            event_category: "form_engagement",
            textarea_type: detectedVariant || "default",
            content_length: charCount,
            max_length: maxLength,
            interaction_type: "focus",
            field_purpose: fieldPurpose,
          })
        }

        onFocus?.(e)
      },
      [
        enableAnalytics,
        detectedVariant,
        charCount,
        maxLength,
        fieldPurpose,
        onFocus,
      ]
    )

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newValue = e.target.value

        // Check character limit
        if (maxLength && newValue.length > maxLength) {
          if (enableAnalytics) {
            trackTextareaEvent({
              event_name: "character_limit_reached",
              event_category: "validation",
              textarea_type: detectedVariant || "default",
              content_length: newValue.length,
              max_length: maxLength,
              interaction_type: "validation",
              is_valid: false,
              field_purpose: fieldPurpose,
            })
          }
          return // Don't allow input beyond limit
        }

        if (enableAnalytics) {
          // Debounced input tracking
          const timeoutId = setTimeout(() => {
            trackTextareaEvent({
              event_name: "textarea_input",
              event_category: "user_interaction",
              textarea_type: detectedVariant || "default",
              content_length: newValue.length,
              max_length: maxLength,
              interaction_type: "input",
              is_valid: !maxLength || newValue.length <= maxLength,
              field_purpose: fieldPurpose,
            })
          }, 500)

          return () => clearTimeout(timeoutId)
        }

        onChange?.(e)
      },
      [enableAnalytics, detectedVariant, maxLength, fieldPurpose, onChange]
    )

    const handleBlur = React.useCallback(
      (e: React.FocusEvent<HTMLTextAreaElement>) => {
        if (enableAnalytics && value) {
          trackTextareaEvent({
            event_name: "textarea_submitted",
            event_category: "form_engagement",
            textarea_type: detectedVariant || "default",
            content_length: charCount,
            max_length: maxLength,
            interaction_type: "submit",
            is_valid: !maxLength || charCount <= maxLength,
            field_purpose: fieldPurpose,
          })
        }

        onBlur?.(e)
      },
      [
        enableAnalytics,
        value,
        detectedVariant,
        charCount,
        maxLength,
        fieldPurpose,
        onBlur,
      ]
    )

    // Character count color
    const getCharCountColor = React.useCallback(() => {
      if (!maxLength) return "text-muted-foreground"
      const percentage = (charCount / maxLength) * 100
      if (percentage >= 100) return "text-red-500"
      if (percentage >= 90) return "text-yellow-500"
      if (percentage >= 75) return "text-orange-500"
      return "text-muted-foreground"
    }, [charCount, maxLength])

    return (
      <div className="space-y-2">
        {/* Label */}
        {label && (
          <div className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4" />}
            <label
              className={cn(
                "text-sm leading-none font-medium",
                required && "after:ml-1 after:text-red-500 after:content-['*']",
                error && "text-red-500",
                success && "text-green-500"
              )}
            >
              {label}
            </label>
          </div>
        )}

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          className={cn(
            textareaVariants({ variant: detectedVariant, size, resize }),
            autoResize && "overflow-hidden",
            className
          )}
          maxLength={maxLength}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={
            autoResize
              ? { minHeight: `${minHeight}px`, maxHeight: `${maxHeight}px` }
              : undefined
          }
          {...props}
        />

        {/* Footer Info */}
        <div className="flex items-center justify-between text-xs">
          {/* Help Text or Messages */}
          <div className="flex-1">
            {error && (
              <p className="flex items-center gap-1 text-red-500">
                <AlertCircle className="h-3 w-3" />
                {error}
              </p>
            )}
            {success && !error && (
              <p className="flex items-center gap-1 text-green-500">
                <CheckCircle2 className="h-3 w-3" />
                {success}
              </p>
            )}
            {helpText && !error && !success && (
              <p className="text-muted-foreground flex items-center gap-1">
                <Info className="h-3 w-3" />
                {helpText}
              </p>
            )}
          </div>

          {/* Character Count */}
          {showCharacterCount && (
            <div
              className={cn(
                "flex items-center gap-1 text-xs",
                getCharCountColor()
              )}
            >
              <Hash className="h-3 w-3" />
              <span>
                {charCount}
                {maxLength && ` / ${maxLength}`}
              </span>
            </div>
          )}
        </div>
      </div>
    )
  }
)
Textarea.displayName = "Textarea"

// =====================================================
// Helper Functions for Component Logic
// =====================================================

const getContactIcon = (contactType: string) => {
  switch (contactType) {
    case "general":
      return MessageCircle
    case "quote":
      return Calendar
    case "service":
      return Star
    case "emergency":
      return AlertCircle
    default:
      return Info
  }
}

const getContactLabel = (contactType: string) => {
  switch (contactType) {
    case "quote":
      return "Solicitud de Cotización"
    case "service":
      return "Consulta de Servicios"
    case "emergency":
      return "Solicitud Urgente"
    case "support":
      return "Soporte Técnico"
    default:
      return "Mensaje de Contacto"
  }
}

const getContactHelpText = (contactType: string) => {
  switch (contactType) {
    case "quote":
      return "Incluye fecha, lugar, número de invitados y servicios requeridos"
    case "emergency":
      return "Te responderemos en menos de 30 minutos"
    default:
      return "Nuestro equipo te responderá en máximo 24 horas"
  }
}

const getReviewLabel = (reviewType: string, rating?: number) => {
  let baseLabel: string
  switch (reviewType) {
    case "service":
      baseLabel = "Reseña de Servicio"
      break
    case "equipment":
      baseLabel = "Reseña de Equipos"
      break
    case "staff":
      baseLabel = "Reseña del Equipo"
      break
    default:
      baseLabel = "Testimonio General"
      break
  }

  return rating ? `${baseLabel} (${rating} estrellas)` : baseLabel
}

// =====================================================
// Specialized Textarea Components
// =====================================================

// Contact Textarea with Colombian business integration
const ContactTextarea = React.forwardRef<
  HTMLTextAreaElement,
  ContactTextareaProps
>(
  (
    {
      contactType = "general",
      includeColombianContext: _includeColombianContext = true,
      placeholder,
      ...props
    },
    ref
  ) => {
    // Generate contextual placeholder
    const getPlaceholder = React.useCallback(() => {
      if (placeholder) return placeholder

      const placeholders = {
        general:
          "Describe tu evento ideal y cómo podemos ayudarte a hacerlo realidad...",
        quote:
          "Compártenos los detalles de tu evento: fecha, lugar, número de invitados, servicios requeridos...",
        service:
          "¿Qué servicios específicos necesitas? Audio, staging, logistics, microphones, lighting...",
        emergency:
          "Describe la situación urgente y cómo podemos asistirte inmediatamente...",
        support:
          "Explica el inconveniente técnico o consulta que tienes sobre nuestros servicios...",
      }

      return placeholders[contactType]
    }, [contactType, placeholder])

    return (
      <Textarea
        ref={ref}
        variant="contact"
        icon={getContactIcon(contactType)}
        fieldPurpose="contact"
        placeholder={getPlaceholder()}
        maxLength={1000}
        showCharacterCount={true}
        autoResize={true}
        label={getContactLabel(contactType)}
        helpText={getContactHelpText(contactType)}
        {...props}
      />
    )
  }
)
ContactTextarea.displayName = "ContactTextarea"

// Description Textarea for event details
const DescriptionTextarea = React.forwardRef<
  HTMLTextAreaElement,
  DescriptionTextareaProps
>(
  (
    {
      eventType = "wedding",
      showPrompts: _showPrompts = false,
      placeholder,
      ...props
    },
    ref
  ) => {
    // Generate contextual placeholder
    const getPlaceholder = React.useCallback(() => {
      if (placeholder) return placeholder

      const placeholders = {
        wedding:
          "Describe tu boda soñada: ambiente, estilo, momentos especiales que quieres crear...",
        corporate:
          "Detalla tu evento corporativo: objetivos, audiencia, mensaje que quieres transmitir...",
        concert:
          "Describe tu concierto: género musical, artistas, experiencia que quieres ofrecer...",
        quinceañera:
          "Cuenta sobre la celebración de quinceañera: tema, tradiciones, momentos únicos...",
        festival:
          "Explica tu festival: concepto, actividades, experiencia inmersiva que buscas...",
      }

      return placeholders[eventType]
    }, [eventType, placeholder])

    return (
      <Textarea
        ref={ref}
        variant="description"
        icon={FileText}
        size="lg"
        fieldPurpose="description"
        placeholder={getPlaceholder()}
        maxLength={2000}
        showCharacterCount={true}
        autoResize={true}
        minHeight={120}
        maxHeight={300}
        label="Descripción del Evento"
        helpText="Comparte todos los detalles que nos ayuden a crear la experiencia perfecta"
        {...props}
      />
    )
  }
)
DescriptionTextarea.displayName = "DescriptionTextarea"

// Comment Textarea for reviews and testimonials
const CommentTextarea = React.forwardRef<
  HTMLTextAreaElement,
  CommentTextareaProps
>(({ rating, reviewType = "overall", placeholder, ...props }, ref) => {
  // Generate contextual placeholder based on rating
  const getPlaceholder = React.useCallback(() => {
    if (placeholder) return placeholder

    if (rating) {
      if (rating >= 4) {
        return "Comparte qué te gustó más de nuestros servicios y cómo fue tu experiencia..."
      } else if (rating >= 3) {
        return "Cuéntanos qué podemos mejorar y qué aspectos cumplieron tus expectativas..."
      } else {
        return "Tu opinión es muy importante. Explícanos cómo podemos mejorar nuestros servicios..."
      }
    }

    return "Comparte tu experiencia con nuestros servicios de eventos..."
  }, [rating, placeholder])

  return (
    <Textarea
      ref={ref}
      variant="comment"
      icon={rating && rating >= 4 ? Star : User}
      fieldPurpose="comment"
      placeholder={getPlaceholder()}
      maxLength={500}
      showCharacterCount={true}
      autoResize={true}
      minHeight={100}
      label={getReviewLabel(reviewType, rating)}
      helpText="Tu testimonio ayuda a otros clientes y nos permite mejorar continuamente"
      {...props}
    />
  )
})
CommentTextarea.displayName = "CommentTextarea"

// Form Textarea with React Hook Form integration
const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ name: _name, rules: _rules, control: _control, ...props }, ref) => {
    return (
      <Textarea
        ref={ref}
        fieldPurpose="form"
        showCharacterCount={true}
        autoResize={true}
        {...props}
      />
    )
  }
)
FormTextarea.displayName = "FormTextarea"

// Auto-Resize Textarea with advanced resize functionality
const AutoResizeTextarea = React.forwardRef<
  HTMLTextAreaElement,
  BaseTextareaProps
>(({ minHeight = 80, maxHeight = 400, ...props }, ref) => {
  return (
    <Textarea
      ref={ref}
      autoResize={true}
      minHeight={minHeight}
      maxHeight={maxHeight}
      resize="auto"
      icon={Loader2}
      fieldPurpose="general"
      showCharacterCount={true}
      label="Mensaje Auto-Expandible"
      helpText="El campo se expande automáticamente según el contenido"
      {...props}
    />
  )
})
AutoResizeTextarea.displayName = "AutoResizeTextarea"

// Eventify Business Textarea with brand styling
const EventifyTextarea = React.forwardRef<
  HTMLTextAreaElement,
  BaseTextareaProps & { businessType?: "gold" | "professional" }
>(({ businessType = "professional", ...props }, ref) => {
  return (
    <Textarea
      ref={ref}
      variant={
        businessType === "gold" ? "eventify-gold" : "eventify-professional"
      }
      size="lg"
      fieldPurpose="general"
      showCharacterCount={true}
      autoResize={true}
      {...props}
    />
  )
})
EventifyTextarea.displayName = "EventifyTextarea"

// =====================================================
// Enterprise Exports
// =====================================================

export {
  Textarea,
  ContactTextarea,
  DescriptionTextarea,
  CommentTextarea,
  FormTextarea,
  AutoResizeTextarea,
  EventifyTextarea,
  textareaVariants,
  trackTextareaEvent,
  useAutoResize,
  type BaseTextareaProps,
  type ContactTextareaProps,
  type DescriptionTextareaProps,
  type CommentTextareaProps,
  type FormTextareaProps,
  type TextareaAnalyticsEvent,
}
