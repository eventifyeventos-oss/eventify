/**
 * @fileoverview Enterprise Label System for Eventify - Professional Event Services
 * Comprehensive label components with Colombian business integration and accessibility excellence
 * Advanced styling, analytics, form integration, and performance optimizations
 *
 * @author Eventify Team
 * @version 3.0.0 Enterprise
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"
import { cva, type VariantProps } from "class-variance-authority"
import {
  Asterisk,
  Info,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Loader2,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

// =====================================================
// Enterprise Analytics Type Guards for Label Tracking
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
// Enterprise Label Analytics Configuration
// =====================================================

interface LabelAnalyticsEvent {
  event_name:
    | "label_clicked"
    | "label_focused"
    | "label_viewed"
    | "form_label_interaction"
    | "required_field_focused"
  event_category: "form_engagement" | "accessibility" | "user_interaction"
  label_type: string
  label_text: string
  field_category: "required" | "optional" | "status" | "interactive" | "group"
  interaction_type: "click" | "focus" | "view" | "hover" | "keyboard"
  is_required?: boolean
  has_error?: boolean
}

const trackLabelEvent = (analyticsEvent: LabelAnalyticsEvent): void => {
  try {
    // Google Analytics 4 with enterprise type safety
    if (typeof window !== "undefined" && hasGoogleAnalytics(window)) {
      window.gtag("event", analyticsEvent.event_name, {
        event_category: analyticsEvent.event_category,
        label_type: analyticsEvent.label_type,
        label_text: analyticsEvent.label_text.slice(0, 50), // Limit length
        field_category: analyticsEvent.field_category,
        interaction_type: analyticsEvent.interaction_type,
        is_required: analyticsEvent.is_required,
        has_error: analyticsEvent.has_error,
        custom_parameter_1: `${analyticsEvent.label_type}_${analyticsEvent.field_category}`,
        value: analyticsEvent.is_required ? 2 : 1,
      })
    }

    // Facebook Pixel with enterprise type safety
    if (typeof window !== "undefined" && hasFacebookPixel(window)) {
      window.fbq("track", "FormLabelInteraction", {
        content_type: "form_label",
        content_category: analyticsEvent.field_category,
        interaction_type: analyticsEvent.interaction_type,
        label_type: analyticsEvent.label_type,
        is_required: analyticsEvent.is_required,
      })
    }
  } catch (error) {
    // Graceful degradation - log in development
    if (process.env.NODE_ENV === "development") {
      console.warn("Label analytics tracking failed:", error)
    }
  }
}

// =====================================================
// Enterprise CVA Label Variant System
// =====================================================

const labelVariants = cva(
  // Base styles with Colombian market accessibility
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 transition-colors duration-200",
  {
    variants: {
      // Label visual variants for different contexts
      variant: {
        default: "text-foreground",
        required:
          "text-foreground after:content-['*'] after:text-red-500 after:ml-1",
        optional: "text-muted-foreground",
        error: "text-red-600 dark:text-red-400",
        success: "text-green-600 dark:text-green-400",
        warning: "text-yellow-600 dark:text-yellow-400",
        info: "text-blue-600 dark:text-blue-400",
        muted: "text-muted-foreground",
        accent: "text-primary",
        ghost: "text-muted-foreground/70 hover:text-foreground",
        outline: "text-foreground border border-input rounded px-2 py-1",
        subtle: "text-muted-foreground/80",
        // Eventify brand variants
        "eventify-gold": "text-yellow-600 dark:text-yellow-400 font-semibold",
        "eventify-professional":
          "text-blue-900 dark:text-blue-300 font-semibold",
        // Interactive states
        interactive: "text-foreground hover:text-primary cursor-pointer",
        disabled: "text-muted-foreground/50 cursor-not-allowed",
      },

      // Size variants for different contexts
      size: {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg",
      },

      // Weight variants for emphasis
      weight: {
        normal: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      weight: "medium",
    },
  }
)

// =====================================================
// Enterprise TypeScript Interfaces
// =====================================================

// Base label props with enterprise extensions
interface BaseLabelProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>,
    "asChild"
  > {
  /** Visual variant of the label */
  variant?: VariantProps<typeof labelVariants>["variant"]
  /** Size of the label */
  size?: VariantProps<typeof labelVariants>["size"]
  /** Font weight of the label */
  weight?: VariantProps<typeof labelVariants>["weight"]
  /** Icon to display before the label text */
  icon?: LucideIcon
  /** Icon to display after the label text */
  endIcon?: LucideIcon
  /** Enable analytics tracking */
  enableAnalytics?: boolean
  /** Field category for analytics */
  fieldCategory?: LabelAnalyticsEvent["field_category"]
  /** Required field indicator */
  required?: boolean
  /** Error state */
  error?: boolean
  /** Help text to display */
  helpText?: string
  /** Tooltip text for additional context */
  tooltip?: string
  /** Custom click handler */
  onLabelClick?: () => void
}

// Form label specific props
interface FormLabelProps extends BaseLabelProps {
  /** Associated field name for form integration */
  fieldName?: string
  /** Field validation state */
  validationState?: "valid" | "invalid" | "pending"
  /** Show field requirement indicator */
  showRequiredIndicator?: boolean
}

// Status label props for status indicators
interface StatusLabelProps extends BaseLabelProps {
  /** Status type */
  status: "success" | "error" | "warning" | "info" | "pending" | "inactive"
  /** Show status icon */
  showIcon?: boolean
  /** Animate status changes */
  animate?: boolean
}

// Interactive label props for clickable labels
interface InteractiveLabelProps extends BaseLabelProps {
  /** Click handler */
  onClick: () => void
  /** Keyboard activation */
  onActivate?: () => void
  /** Loading state */
  loading?: boolean
  /** Active state */
  active?: boolean
}

// =====================================================
// Base Enterprise Label Component
// =====================================================

const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  BaseLabelProps
>(
  (
    {
      className,
      variant,
      size,
      weight,
      icon: Icon,
      endIcon: EndIcon,
      enableAnalytics = true,
      fieldCategory = "optional",
      required = false,
      error = false,
      helpText,
      tooltip,
      onLabelClick,
      children,
      onClick,
      onFocus,
      onMouseEnter,
      ...props
    },
    ref
  ) => {
    // Auto-detect variant from props
    const detectedVariant = React.useMemo(() => {
      if (variant) return variant
      if (error) return "error"
      if (required) return "required"
      return "default"
    }, [variant, error, required])

    // Analytics tracking handlers
    const handleClick = React.useCallback(
      (e: React.MouseEvent<HTMLLabelElement>) => {
        if (enableAnalytics) {
          trackLabelEvent({
            event_name: "label_clicked",
            event_category: "form_engagement",
            label_type: detectedVariant || "default",
            label_text:
              typeof children === "string" ? children : "complex_content",
            field_category: fieldCategory,
            interaction_type: "click",
            is_required: required,
            has_error: error,
          })
        }

        onLabelClick?.()
        onClick?.(e)
      },
      [
        enableAnalytics,
        detectedVariant,
        children,
        fieldCategory,
        required,
        error,
        onLabelClick,
        onClick,
      ]
    )

    const handleFocus = React.useCallback(
      (e: React.FocusEvent<HTMLLabelElement>) => {
        if (enableAnalytics) {
          trackLabelEvent({
            event_name: "label_focused",
            event_category: "accessibility",
            label_type: detectedVariant || "default",
            label_text:
              typeof children === "string" ? children : "complex_content",
            field_category: fieldCategory,
            interaction_type: "focus",
            is_required: required,
            has_error: error,
          })
        }

        onFocus?.(e)
      },
      [
        enableAnalytics,
        detectedVariant,
        children,
        fieldCategory,
        required,
        error,
        onFocus,
      ]
    )

    const handleMouseEnter = React.useCallback(
      (e: React.MouseEvent<HTMLLabelElement>) => {
        if (enableAnalytics) {
          // Debounced hover tracking
          const timeoutId = setTimeout(() => {
            trackLabelEvent({
              event_name: "label_viewed",
              event_category: "user_interaction",
              label_type: detectedVariant || "default",
              label_text:
                typeof children === "string" ? children : "complex_content",
              field_category: fieldCategory,
              interaction_type: "hover",
              is_required: required,
              has_error: error,
            })
          }, 500)

          return () => clearTimeout(timeoutId)
        }

        onMouseEnter?.(e)
      },
      [
        enableAnalytics,
        detectedVariant,
        children,
        fieldCategory,
        required,
        error,
        onMouseEnter,
      ]
    )

    return (
      <div className="space-y-1">
        <LabelPrimitive.Root
          ref={ref}
          className={cn(
            labelVariants({ variant: detectedVariant, size, weight }),
            onLabelClick && "cursor-pointer",
            className
          )}
          onClick={handleClick}
          onFocus={handleFocus}
          onMouseEnter={handleMouseEnter}
          title={tooltip}
          {...props}
        >
          <div className="flex items-center gap-1.5">
            {/* Leading Icon */}
            {Icon && (
              <Icon
                className={cn(
                  "flex-shrink-0",
                  size === "xs" && "h-3 w-3",
                  size === "sm" && "h-3.5 w-3.5",
                  size === "md" && "h-4 w-4",
                  size === "lg" && "h-4 w-4",
                  size === "xl" && "h-5 w-5"
                )}
              />
            )}

            {/* Label Content */}
            <span className="flex-1">{children}</span>

            {/* Required Indicator (if not using required variant) */}
            {required && variant !== "required" && (
              <Asterisk className="h-3 w-3 flex-shrink-0 text-red-500" />
            )}

            {/* Trailing Icon */}
            {EndIcon && (
              <EndIcon
                className={cn(
                  "flex-shrink-0",
                  size === "xs" && "h-3 w-3",
                  size === "sm" && "h-3.5 w-3.5",
                  size === "md" && "h-4 w-4",
                  size === "lg" && "h-4 w-4",
                  size === "xl" && "h-5 w-5"
                )}
              />
            )}
          </div>
        </LabelPrimitive.Root>

        {/* Help Text */}
        {helpText && (
          <p
            className={cn(
              "text-muted-foreground text-xs",
              error && "text-red-500"
            )}
          >
            <Info className="mr-1 inline h-3 w-3" />
            {helpText}
          </p>
        )}
      </div>
    )
  }
)
Label.displayName = "Label"

// =====================================================
// Specialized Label Components
// =====================================================

// Form Label with enhanced form integration
const FormLabel = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  FormLabelProps
>(
  (
    {
      fieldName,
      validationState,
      showRequiredIndicator = true,
      required,
      error,
      ...props
    },
    ref
  ) => {
    // Auto-detect variant from validation state
    const detectedVariant = React.useMemo(() => {
      if (error) return "error"
      if (validationState === "invalid") return "error"
      if (validationState === "valid") return "success"
      if (validationState === "pending") return "info"
      if (required && showRequiredIndicator) return "required"
      return "default"
    }, [error, validationState, required, showRequiredIndicator])

    return (
      <Label
        ref={ref}
        variant={detectedVariant}
        required={required && showRequiredIndicator}
        error={error || validationState === "invalid"}
        fieldCategory="required"
        htmlFor={fieldName}
        {...props}
      />
    )
  }
)
FormLabel.displayName = "FormLabel"

// Status Label with visual status indicators
const StatusLabel = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  StatusLabelProps
>(({ status, showIcon = true, animate = false, children, ...props }, ref) => {
  // Status icon mapping
  const statusIcons = {
    success: CheckCircle2,
    error: XCircle,
    warning: AlertTriangle,
    info: AlertCircle,
    pending: Loader2,
    inactive: HelpCircle,
  }

  // Status variant mapping
  const statusVariants = {
    success: "success" as const,
    error: "error" as const,
    warning: "warning" as const,
    info: "info" as const,
    pending: "info" as const,
    inactive: "muted" as const,
  }

  const StatusIcon = statusIcons[status]

  return (
    <Label
      ref={ref}
      variant={statusVariants[status]}
      icon={showIcon ? StatusIcon : undefined}
      fieldCategory="status"
      className={cn(
        animate && status === "pending" && "animate-pulse",
        "flex items-center gap-2"
      )}
      {...props}
    >
      {children}
    </Label>
  )
})
StatusLabel.displayName = "StatusLabel"

// Interactive Label for clickable actions
const InteractiveLabel = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  InteractiveLabelProps
>(
  (
    {
      onClick,
      onActivate,
      loading = false,
      active = false,
      children,
      ...props
    },
    ref
  ) => {
    const handleClick = React.useCallback(() => {
      if (!loading) {
        onClick()
      }
    }, [loading, onClick])

    const handleKeyDown = React.useCallback(
      (e: React.KeyboardEvent) => {
        if ((e.key === "Enter" || e.key === " ") && !loading) {
          e.preventDefault()
          if (onActivate) {
            onActivate()
          } else {
            onClick()
          }
        }
      },
      [loading, onActivate, onClick]
    )

    return (
      <Label
        ref={ref}
        variant={active ? "accent" : "interactive"}
        endIcon={loading ? Loader2 : undefined}
        onLabelClick={handleClick}
        fieldCategory="interactive"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cn(
          "transition-all duration-200 select-none",
          "hover:bg-accent hover:text-accent-foreground rounded-md px-2 py-1",
          active && "bg-accent text-accent-foreground",
          loading && "cursor-wait opacity-50",
          "focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        )}
        {...props}
      >
        {children}
      </Label>
    )
  }
)
InteractiveLabel.displayName = "InteractiveLabel"

// Required Label specifically for required fields
const RequiredLabel = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  BaseLabelProps
>(({ children, ...props }, ref) => {
  return (
    <Label
      ref={ref}
      variant="required"
      required={true}
      fieldCategory="required"
      {...props}
    >
      {children}
    </Label>
  )
})
RequiredLabel.displayName = "RequiredLabel"

// Group Label for fieldset groupings
const GroupLabel = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  BaseLabelProps & { groupType?: "section" | "fieldset" | "category" }
>(({ groupType = "section", children, ...props }, ref) => {
  const GroupIcon = groupType === "category" ? Star : Users

  return (
    <Label
      ref={ref}
      variant="accent"
      size="lg"
      weight="semibold"
      icon={GroupIcon}
      fieldCategory="group"
      className="border-border mb-4 border-b pb-2"
      {...props}
    >
      {children}
    </Label>
  )
})
GroupLabel.displayName = "GroupLabel"

// Colombian Business Label with local context
const BusinessLabel = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  BaseLabelProps & {
    businessType?: "contact" | "service" | "pricing" | "legal"
  }
>(({ businessType = "contact", children, ...props }, ref) => {
  return (
    <Label
      ref={ref}
      variant="eventify-professional"
      size="md"
      weight="semibold"
      fieldCategory="required"
      helpText={
        businessType === "legal"
          ? "Campo requerido por normativa colombiana"
          : undefined
      }
      {...props}
    >
      {children}
    </Label>
  )
})
BusinessLabel.displayName = "BusinessLabel"

// =====================================================
// Enterprise Exports
// =====================================================

export {
  Label,
  FormLabel,
  StatusLabel,
  InteractiveLabel,
  RequiredLabel,
  GroupLabel,
  BusinessLabel,
  labelVariants,
  trackLabelEvent,
  type BaseLabelProps,
  type FormLabelProps,
  type StatusLabelProps,
  type InteractiveLabelProps,
  type LabelAnalyticsEvent,
}
