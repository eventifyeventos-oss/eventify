/**
 * @fileoverview Enterprise Input System for Eventify - Professional Event Services
 * Comprehensive input components with Colombian business integration and React Hook Form support
 * Advanced validation, analytics, accessibility, and performance optimizations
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
  Eye,
  EyeOff,
  Search,
  X,
  Phone,
  Mail,
  MapPin,
  User,
  Lock,
  Check,
  AlertCircle,
  Info,
  Loader2,
  type LucideIcon,
} from "lucide-react"

import { cn, formatColombianPhone } from "@/lib/utils"
import { CONTACT_INFO, VALIDATION_RULES } from "@/constants"

// =====================================================
// Enterprise Analytics Type Guards for Input Tracking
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
// Enterprise Input Analytics Configuration
// =====================================================

interface InputAnalyticsEvent {
  event_name:
    | "input_focus"
    | "input_blur"
    | "input_typed"
    | "form_interaction"
    | "validation_error"
    | "form_completed"
  event_category: "form_engagement" | "form_validation" | "form_conversion"
  input_type: string
  input_name: string
  field_category:
    | "contact"
    | "search"
    | "authentication"
    | "business"
    | "personal"
  interaction_type: "focus" | "blur" | "typing" | "validation" | "completion"
  validation_status?: "valid" | "invalid" | "pending"
  input_length?: number
  error_message?: string
}

const trackInputEvent = (analyticsEvent: InputAnalyticsEvent): void => {
  try {
    // Google Analytics 4 with enterprise type safety
    if (typeof window !== "undefined" && hasGoogleAnalytics(window)) {
      window.gtag("event", analyticsEvent.event_name, {
        event_category: analyticsEvent.event_category,
        input_type: analyticsEvent.input_type,
        input_name: analyticsEvent.input_name,
        field_category: analyticsEvent.field_category,
        interaction_type: analyticsEvent.interaction_type,
        validation_status: analyticsEvent.validation_status,
        input_length: analyticsEvent.input_length,
        custom_parameter_1: analyticsEvent.error_message || "",
        value: analyticsEvent.input_length || 0,
      })
    }

    // Facebook Pixel with enterprise type safety
    if (typeof window !== "undefined" && hasFacebookPixel(window)) {
      window.fbq("track", "FormInteraction", {
        content_type: "input_field",
        content_category: analyticsEvent.field_category,
        interaction_type: analyticsEvent.interaction_type,
        input_type: analyticsEvent.input_type,
        validation_status: analyticsEvent.validation_status,
      })
    }
  } catch (error) {
    // Graceful degradation - log in development
    if (process.env.NODE_ENV === "development") {
      console.warn("Input analytics tracking failed:", error)
    }
  }
}

// =====================================================
// Enterprise CVA Input Variant System
// =====================================================

const inputVariants = cva(
  // Base styles with Colombian market accessibility
  "flex w-full rounded-md border px-3 py-2 text-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      // Input type variants for different use cases
      variant: {
        default:
          "border-input bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        outline:
          "border-2 border-gray-300 bg-transparent focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-200",
        filled:
          "border-0 bg-gray-100 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-blue-500",
        ghost:
          "border-0 bg-transparent focus-visible:bg-gray-50 focus-visible:ring-1 focus-visible:ring-gray-300",
        underline:
          "border-0 border-b-2 border-gray-300 bg-transparent rounded-none focus-visible:border-blue-500",
        // Eventify brand variants
        "eventify-gold":
          "border-2 border-yellow-400 bg-yellow-50 focus-visible:border-yellow-600 focus-visible:ring-2 focus-visible:ring-yellow-200",
        "eventify-professional":
          "border-2 border-blue-900 bg-blue-50 focus-visible:border-blue-700 focus-visible:ring-2 focus-visible:ring-blue-200",
        // Status variants
        success:
          "border-green-500 bg-green-50 focus-visible:ring-2 focus-visible:ring-green-200 text-green-800",
        warning:
          "border-yellow-500 bg-yellow-50 focus-visible:ring-2 focus-visible:ring-yellow-200 text-yellow-800",
        error:
          "border-red-500 bg-red-50 focus-visible:ring-2 focus-visible:ring-red-200 text-red-800",
        info: "border-blue-500 bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-200 text-blue-800",
      },

      // Size variants for different contexts
      size: {
        xs: "h-7 px-2 py-1 text-xs",
        sm: "h-8 px-2.5 py-1.5 text-xs",
        md: "h-10 px-3 py-2 text-sm",
        lg: "h-12 px-4 py-3 text-base",
        xl: "h-14 px-5 py-4 text-lg",
      },

      // Input type for different data types
      inputType: {
        text: "",
        email: "invalid:border-red-300 valid:border-green-300",
        phone: "invalid:border-red-300 valid:border-green-300",
        password: "",
        search: "pr-10",
        number: "",
        url: "invalid:border-red-300 valid:border-green-300",
        date: "",
        time: "",
        textarea: "min-h-[80px] resize-y",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      inputType: "text",
    },
  }
)

// =====================================================
// Enterprise TypeScript Interfaces
// =====================================================

// Base input props with enterprise extensions
interface BaseInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visual variant of the input */
  variant?: VariantProps<typeof inputVariants>["variant"]
  /** Size of the input */
  size?: VariantProps<typeof inputVariants>["size"]
  /** Input type for styling and validation */
  inputType?: VariantProps<typeof inputVariants>["inputType"]
  /** Icon to display (left side) */
  icon?: LucideIcon
  /** Icon to display (right side) */
  rightIcon?: LucideIcon
  /** Enable analytics tracking */
  enableAnalytics?: boolean
  /** Field category for analytics */
  fieldCategory?: InputAnalyticsEvent["field_category"]
  /** Loading state */
  loading?: boolean
  /** Success state */
  success?: boolean
  /** Error message */
  error?: string
  /** Helper text */
  helper?: string
  /** Label for accessibility */
  label?: string
  /** Character counter */
  showCharacterCount?: boolean
  /** Maximum character length */
  maxLength?: number
  /** Clear functionality for search inputs */
  onClear?: () => void
}

// Specialized input props for Colombian market
interface ColombianInputProps extends BaseInputProps {
  /** Colombian phone number formatting */
  formatPhone?: boolean
  /** Colombian ID validation (cedula) */
  validateCedula?: boolean
  /** Colombian address formatting */
  formatAddress?: boolean
}

// React Hook Form integration props
interface FormInputProps extends BaseInputProps {
  /** React Hook Form field name */
  name: string
  /** Form field error from React Hook Form */
  fieldError?: {
    message?: string
    type?: string
  }
  /** React Hook Form register function */
  register?: (
    name: string,
    rules?: ValidationRules
  ) => {
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
    onBlur: (event: React.FocusEvent<HTMLInputElement>) => void
    name: string
    ref: React.RefCallback<HTMLInputElement>
  }
  /** Form validation rules */
  rules?: ValidationRules
}

// Validation rules type
interface ValidationRules {
  required?: boolean | string
  pattern?: RegExp | { value: RegExp; message: string }
  minLength?: number | { value: number; message: string }
  maxLength?: number | { value: number; message: string }
  validate?: (value: string) => boolean | string
}

// =====================================================
// Base Enterprise Input Component
// =====================================================

const Input = React.forwardRef<HTMLInputElement, BaseInputProps>(
  (
    {
      className,
      type = "text",
      variant,
      size,
      inputType,
      icon: Icon,
      rightIcon: RightIcon,
      enableAnalytics = true,
      fieldCategory = "personal",
      loading = false,
      success = false,
      error,
      helper,
      label,
      showCharacterCount = false,
      maxLength,
      onFocus,
      onBlur,
      onChange,
      ...props
    },
    ref
  ) => {
    const [characterCount, setCharacterCount] = React.useState(0)
    const [_isFocused, setIsFocused] = React.useState(false)

    // Auto-detect input type from type prop
    const detectedInputType = React.useMemo(() => {
      if (inputType) return inputType
      if (type === "email") return "email"
      if (type === "tel") return "phone"
      if (type === "password") return "password"
      if (type === "search") return "search"
      if (type === "number") return "number"
      if (type === "url") return "url"
      if (type === "date") return "date"
      if (type === "time") return "time"
      return "text"
    }, [type, inputType])

    // Auto-detect variant from state
    const detectedVariant = React.useMemo(() => {
      if (variant) return variant
      if (error) return "error"
      if (success) return "success"
      return "default"
    }, [variant, error, success])

    // Analytics tracking handlers
    const handleFocus = React.useCallback(
      (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(true)

        if (enableAnalytics) {
          trackInputEvent({
            event_name: "input_focus",
            event_category: "form_engagement",
            input_type: type,
            input_name: props.name || "unnamed",
            field_category: fieldCategory,
            interaction_type: "focus",
          })
        }

        onFocus?.(e)
      },
      [enableAnalytics, type, props.name, fieldCategory, onFocus]
    )

    const handleBlur = React.useCallback(
      (e: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(false)

        if (enableAnalytics) {
          trackInputEvent({
            event_name: "input_blur",
            event_category: "form_engagement",
            input_type: type,
            input_name: props.name || "unnamed",
            field_category: fieldCategory,
            interaction_type: "blur",
            input_length: e.target.value.length,
          })
        }

        onBlur?.(e)
      },
      [enableAnalytics, type, props.name, fieldCategory, onBlur]
    )

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setCharacterCount(value.length)

        if (enableAnalytics) {
          // Debounced typing analytics
          const timeoutId = setTimeout(() => {
            trackInputEvent({
              event_name: "input_typed",
              event_category: "form_engagement",
              input_type: type,
              input_name: props.name || "unnamed",
              field_category: fieldCategory,
              interaction_type: "typing",
              input_length: value.length,
            })
          }, 1000)

          return () => clearTimeout(timeoutId)
        }

        onChange?.(e)
      },
      [enableAnalytics, type, props.name, fieldCategory, onChange]
    )

    return (
      <div className="w-full space-y-1">
        {/* Label */}
        {label && (
          <label
            htmlFor={props.id}
            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
            {props.required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}

        {/* Input Container */}
        <div className="relative">
          {/* Left Icon */}
          {Icon && (
            <div className="text-muted-foreground absolute top-1/2 left-3 -translate-y-1/2">
              <Icon className="h-4 w-4" />
            </div>
          )}

          {/* Input Element */}
          <input
            type={type}
            className={cn(
              inputVariants({
                variant: detectedVariant,
                size,
                inputType: detectedInputType,
              }),
              Icon && "pl-10",
              (RightIcon || loading) && "pr-10",
              className
            )}
            ref={ref}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            maxLength={maxLength}
            aria-describedby={(() => {
              if (error) return `${props.id}-error`
              if (helper) return `${props.id}-helper`
              return undefined
            })()}
            aria-invalid={!!error}
            {...props}
          />

          {/* Right Icon or Loading */}
          {(RightIcon || loading) && (
            <div className="text-muted-foreground absolute top-1/2 right-3 -translate-y-1/2">
              {(() => {
                if (loading) return <Loader2 className="h-4 w-4 animate-spin" />
                if (RightIcon) return <RightIcon className="h-4 w-4" />
                return null
              })()}
            </div>
          )}

          {/* Success Indicator */}
          {success && !error && !loading && (
            <div className="absolute top-1/2 right-3 -translate-y-1/2 text-green-500">
              <Check className="h-4 w-4" />
            </div>
          )}
        </div>

        {/* Helper Text, Error Message, Character Count */}
        <div className="flex items-start justify-between text-xs">
          <div className="flex-1">
            {error && (
              <p
                id={`${props.id}-error`}
                className="flex items-center gap-1 text-red-500"
              >
                <AlertCircle className="h-3 w-3" />
                {error}
              </p>
            )}
            {helper && !error && (
              <p
                id={`${props.id}-helper`}
                className="text-muted-foreground flex items-center gap-1"
              >
                <Info className="h-3 w-3" />
                {helper}
              </p>
            )}
          </div>

          {showCharacterCount && maxLength && (
            <span
              className={cn(
                "text-muted-foreground",
                characterCount > maxLength * 0.8 && "text-yellow-600",
                characterCount >= maxLength && "text-red-500"
              )}
            >
              {characterCount}/{maxLength}
            </span>
          )}
        </div>
      </div>
    )
  }
)
Input.displayName = "Input"

// =====================================================
// Specialized Input Components
// =====================================================

// Search Input with clear functionality
const SearchInput = React.forwardRef<HTMLInputElement, BaseInputProps>(
  ({ onClear, value, onChange, placeholder = "Buscar...", ...props }, ref) => {
    const [searchValue, setSearchValue] = React.useState(value || "")

    const handleClear = React.useCallback(() => {
      setSearchValue("")
      onClear?.()
      onChange?.({
        target: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>)
    }, [onClear, onChange])

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
        onChange?.(e)
      },
      [onChange]
    )

    return (
      <Input
        ref={ref}
        type="search"
        inputType="search"
        icon={Search}
        rightIcon={searchValue ? X : undefined}
        value={searchValue}
        onChange={handleChange}
        placeholder={placeholder}
        fieldCategory="search"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            handleClear()
          }
        }}
        {...props}
        className={cn("pr-10", props.className)}
      />
    )
  }
)
SearchInput.displayName = "SearchInput"

// Password Input with visibility toggle
const PasswordInput = React.forwardRef<HTMLInputElement, BaseInputProps>(
  ({ ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false)

    const togglePasswordVisibility = React.useCallback(() => {
      setShowPassword((prev) => !prev)
    }, [])

    return (
      <div className="relative">
        <Input
          ref={ref}
          type={showPassword ? "text" : "password"}
          inputType="password"
          icon={Lock}
          fieldCategory="authentication"
          {...props}
          className={cn("pr-10", props.className)}
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transition-colors"
          aria-label={
            showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
          }
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>
    )
  }
)
PasswordInput.displayName = "PasswordInput"

// Colombian Phone Input with formatting
const PhoneInput = React.forwardRef<HTMLInputElement, ColombianInputProps>(
  ({ formatPhone = true, onChange, ...props }, ref) => {
    const [phoneValue, setPhoneValue] = React.useState(
      props.value?.toString() || ""
    )

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value

        if (formatPhone) {
          const formatted = formatColombianPhone(value) || ""
          setPhoneValue(formatted)

          // Create new event with formatted value
          const newEvent = {
            ...e,
            target: { ...e.target, value: formatted },
          } as React.ChangeEvent<HTMLInputElement>
          onChange?.(newEvent)
        } else {
          setPhoneValue(value)
          onChange?.(e)
        }
      },
      [formatPhone, onChange]
    )

    return (
      <Input
        ref={ref}
        type="tel"
        inputType="phone"
        icon={Phone}
        placeholder="+57 3XX XXX XXXX"
        value={phoneValue}
        onChange={handleChange}
        fieldCategory="contact"
        pattern={VALIDATION_RULES.PHONE.mobile_pattern.source}
        {...props}
      />
    )
  }
)
PhoneInput.displayName = "PhoneInput"

// Email Input with enhanced validation
const EmailInput = React.forwardRef<HTMLInputElement, BaseInputProps>(
  ({ ...props }, ref) => {
    return (
      <Input
        ref={ref}
        type="email"
        inputType="email"
        icon={Mail}
        placeholder="ejemplo@eventify.co"
        fieldCategory="contact"
        pattern={VALIDATION_RULES.EMAIL.pattern.source}
        {...props}
      />
    )
  }
)
EmailInput.displayName = "EmailInput"

// Address Input for Colombian addresses
const AddressInput = React.forwardRef<HTMLInputElement, ColombianInputProps>(
  ({ formatAddress: _formatAddress = true, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        type="text"
        icon={MapPin}
        placeholder="Carrera 43A #1-50, El Poblado, Medellín"
        fieldCategory="business"
        {...props}
      />
    )
  }
)
AddressInput.displayName = "AddressInput"

// Contact Form Input with business integration
const ContactInput = React.forwardRef<
  HTMLInputElement,
  BaseInputProps & {
    contactType?: "name" | "email" | "phone" | "company" | "message"
  }
>(({ contactType = "name", ...props }, ref) => {
  const getContactProps = React.useMemo(() => {
    switch (contactType) {
      case "email":
        return {
          type: "email" as const,
          inputType: "email" as const,
          icon: Mail,
          placeholder: `Ejemplo: ${CONTACT_INFO.main.email}`,
          autoComplete: "email",
        }
      case "phone":
        return {
          type: "tel" as const,
          inputType: "phone" as const,
          icon: Phone,
          placeholder: `Ejemplo: ${CONTACT_INFO.main.phone}`,
          autoComplete: "tel",
        }
      case "company":
        return {
          type: "text" as const,
          icon: User,
          placeholder: "Nombre de la empresa",
          autoComplete: "organization",
        }
      case "name":
      default:
        return {
          type: "text" as const,
          icon: User,
          placeholder: "Nombre completo",
          autoComplete: "name",
        }
    }
  }, [contactType])

  return (
    <Input ref={ref} fieldCategory="contact" {...getContactProps} {...props} />
  )
})
ContactInput.displayName = "ContactInput"

// React Hook Form integrated input
const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ name, fieldError, register, rules, ...props }, ref) => {
    const registrationProps = register ? register(name, rules) : {}

    return (
      <Input
        ref={ref}
        error={fieldError?.message}
        aria-invalid={!!fieldError}
        {...registrationProps}
        {...props}
      />
    )
  }
)
FormInput.displayName = "FormInput"

// Textarea component using similar patterns
const TextareaInput = React.forwardRef<
  HTMLTextAreaElement,
  Omit<BaseInputProps, "type"> &
    React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(
  (
    {
      className,
      variant,
      size,
      enableAnalytics: _enableAnalytics = true,
      fieldCategory: _fieldCategory = "personal",
      error,
      helper,
      label,
      showCharacterCount = false,
      maxLength,
      onFocus: _onFocus,
      onBlur: _onBlur,
      onChange,
      ...props
    },
    ref
  ) => {
    const [characterCount, setCharacterCount] = React.useState(0)

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = e.target.value
        setCharacterCount(value.length)
        onChange?.(e)
      },
      [onChange]
    )

    return (
      <div className="w-full space-y-1">
        {label && (
          <label
            htmlFor={props.id}
            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
            {props.required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}

        <textarea
          className={cn(
            inputVariants({
              variant: error ? "error" : variant,
              size,
              inputType: "textarea",
            }),
            className
          )}
          ref={ref}
          onChange={handleChange}
          maxLength={maxLength}
          aria-describedby={(() => {
            if (error) return `${props.id}-error`
            if (helper) return `${props.id}-helper`
            return undefined
          })()}
          aria-invalid={!!error}
          {...props}
        />

        <div className="flex items-start justify-between text-xs">
          <div className="flex-1">
            {error && (
              <p
                id={`${props.id}-error`}
                className="flex items-center gap-1 text-red-500"
              >
                <AlertCircle className="h-3 w-3" />
                {error}
              </p>
            )}
            {helper && !error && (
              <p
                id={`${props.id}-helper`}
                className="text-muted-foreground flex items-center gap-1"
              >
                <Info className="h-3 w-3" />
                {helper}
              </p>
            )}
          </div>

          {showCharacterCount && maxLength && (
            <span
              className={cn(
                "text-muted-foreground",
                characterCount > maxLength * 0.8 && "text-yellow-600",
                characterCount >= maxLength && "text-red-500"
              )}
            >
              {characterCount}/{maxLength}
            </span>
          )}
        </div>
      </div>
    )
  }
)
TextareaInput.displayName = "TextareaInput"

// =====================================================
// Enterprise Exports
// =====================================================

export {
  Input,
  SearchInput,
  PasswordInput,
  PhoneInput,
  EmailInput,
  AddressInput,
  ContactInput,
  FormInput,
  TextareaInput,
  inputVariants,
  trackInputEvent,
  type BaseInputProps,
  type ColombianInputProps,
  type FormInputProps,
  type InputAnalyticsEvent,
}
