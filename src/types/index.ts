/**
 * @fileoverview Enterprise-level TypeScript type definitions for Eventify
 * @version 1.0.0
 * @author Eventify Team
 * @description Comprehensive type system for professional event services platform
 *
 * This file contains all TypeScript types for the Eventify application, designed
 * for enterprise-level type safety and developer experience. Includes branded types,
 * business domain models, UI components, forms, SEO, performance monitoring,
 * error handling, theming, and internationalization support.
 *
 * Architecture:
 * - Branded types for enhanced type safety
 * - Domain-specific business logic types
 * - Integration types for Next.js 15 + React 19
 * - Performance and analytics type definitions
 * - Comprehensive form validation with Zod schemas
 * - Advanced SEO and metadata types
 * - Theme system and accessibility support
 * - Error handling and logging types
 * - Colombian market localization types
 */

import type * as React from "react"
import type { Metadata } from "next"

// ============================================================================
// BRANDED TYPES - Enhanced Type Safety
// ============================================================================

/**
 * Branded type helper for creating nominal types
 * Prevents accidental mixing of semantically different but structurally same types
 */
declare const __brand: unique symbol
type Brand<T, TBrand extends string> = T & { [__brand]: TBrand }

/** Unique identifier for events */
export type EventId = Brand<string, "EventId">

/** Unique identifier for equipment */
export type EquipmentId = Brand<string, "EquipmentId">

/** Unique identifier for services */
export type ServiceId = Brand<string, "ServiceId">

/** Unique identifier for testimonials */
export type TestimonialId = Brand<string, "TestimonialId">

/** Unique identifier for users/contacts */
export type UserId = Brand<string, "UserId">

/** Unique identifier for vendors */
export type VendorId = Brand<string, "VendorId">

/** Colombian peso currency value */
export type CurrencyValue = Brand<number, "COP">

/** Geographic coordinates for Medellín/Antioquia */
export type Coordinates = Brand<[number, number], "LatLng">

// ============================================================================
// EVENTIFY BRAND SYSTEM
// ============================================================================

/** Official Eventify color palette */
export const EVENTIFY_COLORS = {
  night: "#0A0A0A",
  gold: "#D4AE2F",
  yinmnBlue: "#415A77",
  oxfordBlue: "#1B263B",
  isabelline: "#F2EFEA",
} as const

export type EventifyColor = keyof typeof EVENTIFY_COLORS
export type EventifyColorValue = (typeof EVENTIFY_COLORS)[EventifyColor]

/** Theme configuration for light/dark modes */
export interface ThemeConfig {
  mode: "light" | "dark" | "system"
  colors: typeof EVENTIFY_COLORS
  gradients: Record<string, string>
  shadows: Record<string, string>
  transitions: Record<string, string>
}

// ============================================================================
// BUSINESS DOMAIN TYPES - Event Services
// ============================================================================

/** Types of events supported by Eventify */
export type EventType =
  | "boda" // Weddings
  | "corporativo" // Corporate events
  | "concierto" // Concerts
  | "quinceañera" // Quinceañera
  | "graduacion" // Graduation
  | "cumpleanos" // Birthday party
  | "conferencia" // Conference
  | "lanzamiento" // Product launch
  | "festival" // Festival
  | "otro" // Other

/** Event size categories for pricing and logistics */
export type EventSize =
  | "intimo" // Intimate (1-50 people)
  | "mediano" // Medium (51-150 people)
  | "grande" // Large (151-500 people)
  | "masivo" // Massive (500+ people)

/** Geographic locations in Antioquia served by Eventify */
export type ServiceLocation =
  | "medellin-centro"
  | "medellin-norte"
  | "medellin-sur"
  | "medellin-oriente"
  | "medellin-occidente"
  | "bello"
  | "itagui"
  | "envigado"
  | "sabaneta"
  | "copacabana"
  | "girardota"
  | "barbosa"
  | "rionegro"
  | "guarne"
  | "otro-antioquia"

/** Service categories offered by Eventify */
export type ServiceCategory =
  | "audio"
  | "iluminacion"
  | "tarima"
  | "logistica"
  | "decoracion"
  | "seguridad"
  | "catering"
  | "fotografia"
  | "video"
  | "entretenimiento"

// ============================================================================
// CORE BUSINESS ENTITIES
// ============================================================================

/** Complete event definition */
export interface Event {
  readonly id: EventId
  readonly title: string
  readonly type: EventType
  readonly date: Date
  readonly startTime: string
  readonly endTime: string
  readonly location: {
    readonly address: string
    readonly city: ServiceLocation
    readonly coordinates?: Coordinates
    readonly venue?: string
  }
  readonly size: EventSize
  readonly guestCount: number
  readonly budget: {
    readonly min: CurrencyValue
    readonly max: CurrencyValue
    readonly currency: "COP"
  }
  readonly description: string
  readonly requirements: readonly string[]
  readonly services: readonly ServiceId[]
  readonly equipment: readonly EquipmentId[]
  readonly status:
    | "cotizacion"
    | "confirmado"
    | "en-proceso"
    | "completado"
    | "cancelado"
  readonly createdAt: Date
  readonly updatedAt: Date
  readonly clientId: UserId
}

/** Professional service definition */
export interface Service {
  readonly id: ServiceId
  readonly title: string
  readonly description: string
  readonly category: ServiceCategory
  readonly features: readonly string[]
  readonly pricing: {
    readonly basePrice: CurrencyValue
    readonly pricePerHour?: CurrencyValue
    readonly pricePerGuest?: CurrencyValue
    readonly minimumHours?: number
  }
  readonly availability: {
    readonly weekdays: boolean
    readonly weekends: boolean
    readonly holidays: boolean
    readonly advanceBookingDays: number
  }
  readonly gradient: string
  readonly shadowColor: string
  readonly icon: IconComponent
  readonly isPopular: boolean
  readonly tags: readonly string[]
}

/** Professional equipment definition */
export interface Equipment {
  readonly id: EquipmentId
  readonly name: string
  readonly category: ServiceCategory
  readonly specifications: Record<string, string>
  readonly features: readonly string[]
  readonly pricing: {
    readonly dailyRate: CurrencyValue
    readonly weeklyRate?: CurrencyValue
    readonly monthlyRate?: CurrencyValue
    readonly deposit: CurrencyValue
  }
  readonly availability: {
    readonly inStock: number
    readonly reserved: number
    readonly maintenance: number
  }
  readonly images: readonly string[]
  readonly rating: number
  readonly reviews: number
  readonly vendor?: VendorId
  readonly warranty: string
  readonly condition: "nuevo" | "excelente" | "bueno" | "regular"
}

/** Equipment category with grouped items */
export interface EquipmentCategory {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly icon: IconComponent
  readonly gradient: string
  readonly shadowColor: string
  readonly equipment: readonly Equipment[]
  readonly popularItems: readonly EquipmentId[]
}

/** Customer testimonial */
export interface Testimonial {
  readonly id: TestimonialId
  readonly name: string
  readonly role: string
  readonly company?: string
  readonly content: string
  readonly rating: number
  readonly avatar: string
  readonly eventType: EventType
  readonly eventDate: Date
  readonly location: ServiceLocation
  readonly services: readonly ServiceCategory[]
  readonly verified: boolean
  readonly featured: boolean
  readonly createdAt: Date
}

/** Company values and culture */
export interface CompanyValue {
  readonly icon: IconComponent
  readonly title: string
  readonly description: string
  readonly color: EventifyColor
  readonly examples: readonly string[]
}

// ============================================================================
// USER INTERFACE TYPES
// ============================================================================

/** Flexible icon component type for various icon libraries */
export type IconComponent = React.ElementType

/** Hero section slide configuration */
export interface HeroSlide {
  readonly title: string
  readonly subtitle: string
  readonly description: string
  readonly accent: EventifyColor
  readonly gradient: string
  readonly backgroundImage?: string
  readonly ctaText?: string
  readonly ctaLink?: string
}

/** Navigation menu item */
export interface NavItem {
  readonly label: string
  readonly href: string
  readonly icon?: IconComponent
  readonly isExternal?: boolean
  readonly children?: readonly NavItem[]
  readonly badge?: string
}

/** Loading state configuration */
export interface LoadingState {
  readonly isLoading: boolean
  readonly message?: string
  readonly progress?: number
  readonly stage?: string
}

/** Modal configuration */
export interface ModalConfig {
  readonly isOpen: boolean
  readonly title: string
  readonly description?: string
  readonly size?: "sm" | "md" | "lg" | "xl"
  readonly closable?: boolean
  readonly overlay?: boolean
}

// ============================================================================
// FORM HANDLING & VALIDATION
// ============================================================================

/** Contact form data with validation */
export interface ContactFormData {
  readonly name: string
  readonly email: string
  readonly phone: string
  readonly eventType: EventType
  readonly eventDate: string
  readonly location: ServiceLocation
  readonly guestCount: number
  readonly budget: string
  readonly services: readonly ServiceCategory[]
  readonly message: string
  readonly acceptTerms: boolean
  readonly acceptMarketing?: boolean
}

/** Quote request form data */
export interface QuoteRequestData extends ContactFormData {
  readonly urgency: "baja" | "media" | "alta" | "urgente"
  readonly flexibility: {
    readonly dates: boolean
    readonly budget: boolean
    readonly services: boolean
  }
  readonly previousEvents: boolean
  readonly referralSource: string
}

/** Form validation error */
export interface FormError {
  readonly field: string
  readonly message: string
  readonly code: string
}

/** Form state management */
export interface FormState<T> {
  readonly data: T
  readonly errors: readonly FormError[]
  readonly isSubmitting: boolean
  readonly isValid: boolean
  readonly touchedFields: readonly (keyof T)[]
  readonly submitCount: number
}

// ============================================================================
// SEO & METADATA TYPES
// ============================================================================

/** Comprehensive SEO configuration */
export interface SEOConfig {
  readonly title: string
  readonly description: string
  readonly keywords: readonly string[]
  readonly canonical?: string
  readonly ogImage?: string
  readonly ogType?: "website" | "article" | "business.business"
  readonly twitterCard?: "summary" | "summary_large_image"
  readonly structuredData?: Record<string, unknown>
  readonly noindex?: boolean
  readonly nofollow?: boolean
  readonly locale?: "es-CO" | "es" | "en"
}

/** Structured data for local business */
export interface LocalBusinessStructuredData {
  readonly "@context": "https://schema.org"
  readonly "@type": "LocalBusiness"
  readonly name: string
  readonly description: string
  readonly url: string
  readonly telephone: string
  readonly email: string
  readonly address: {
    readonly "@type": "PostalAddress"
    readonly streetAddress: string
    readonly addressLocality: string
    readonly addressRegion: string
    readonly postalCode: string
    readonly addressCountry: string
  }
  readonly geo: {
    readonly "@type": "GeoCoordinates"
    readonly latitude: number
    readonly longitude: number
  }
  readonly openingHours: readonly string[]
  readonly priceRange: string
  readonly servedCuisine?: readonly string[]
  readonly acceptedPaymentMethod: readonly string[]
}

/** Page metadata with business context */
export interface PageMetadata extends Partial<Metadata> {
  readonly businessContext?: {
    readonly eventType?: EventType
    readonly serviceCategory?: ServiceCategory
    readonly location?: ServiceLocation
  }
  readonly analytics?: {
    readonly category: string
    readonly contentGroup?: string
    readonly customDimensions?: Record<string, string>
  }
}

// ============================================================================
// PERFORMANCE & ANALYTICS
// ============================================================================

/** Web Vitals monitoring */
export interface WebVitalsMetric {
  readonly name: "CLS" | "FID" | "FCP" | "LCP" | "TTFB"
  readonly value: number
  readonly delta: number
  readonly id: string
  readonly rating: "good" | "needs-improvement" | "poor"
  readonly navigationType: "navigate" | "reload" | "back-forward" | "prerender"
}

/** Performance monitoring configuration */
export interface PerformanceConfig {
  readonly enableWebVitals: boolean
  readonly enableUserTiming: boolean
  readonly enableResourceTiming: boolean
  readonly enableNavigationTiming: boolean
  readonly analyticsEndpoint?: string
  readonly sampleRate: number
  readonly bufferSize: number
}

/** Analytics event tracking */
export interface AnalyticsEvent {
  readonly category: string
  readonly action: string
  readonly label?: string
  readonly value?: number
  readonly customDimensions?: Record<string, string>
  readonly userId?: UserId
  readonly sessionId: string
  readonly timestamp: Date
}

/** User journey tracking */
export interface UserJourney {
  readonly sessionId: string
  readonly userId?: UserId
  readonly startTime: Date
  readonly currentPage: string
  readonly referrer?: string
  readonly utmSource?: string
  readonly utmMedium?: string
  readonly utmCampaign?: string
  readonly device: "mobile" | "tablet" | "desktop"
  readonly events: readonly AnalyticsEvent[]
}

// ============================================================================
// ERROR HANDLING & LOGGING
// ============================================================================

/** Error severity levels */
export type ErrorSeverity = "low" | "medium" | "high" | "critical"

/** Error categories for better handling */
export type ErrorCategory =
  | "network"
  | "validation"
  | "authorization"
  | "business-logic"
  | "system"
  | "user-input"
  | "external-api"
  | "unknown"

/** Comprehensive error information */
export interface AppError {
  readonly id: string
  readonly message: string
  readonly category: ErrorCategory
  readonly severity: ErrorSeverity
  readonly code?: string
  readonly details?: Record<string, unknown>
  readonly stack?: string
  readonly timestamp: Date
  readonly userId?: UserId
  readonly sessionId?: string
  readonly requestId?: string
  readonly userAgent?: string
  readonly url?: string
  readonly recoverable: boolean
  readonly reportToTelemetry: boolean
}

/** Error recovery options */
export interface ErrorRecoveryAction {
  readonly type:
    | "retry"
    | "redirect"
    | "refresh"
    | "contact-support"
    | "fallback"
  readonly label: string
  readonly handler: () => void | Promise<void>
  readonly primary?: boolean
}

/** Error boundary props */
export interface ErrorBoundaryProps {
  readonly children: React.ReactNode
  readonly fallback?: React.ComponentType<{
    error: AppError
    retry: () => void
  }>
  readonly onError?: (error: AppError) => void
  readonly isolate?: boolean
}

// ============================================================================
// INTERNATIONALIZATION
// ============================================================================

/** Supported locales for Colombian market */
export type SupportedLocale = "es-CO" | "es" | "en"

/** Translation namespace */
export type TranslationNamespace =
  | "common"
  | "navigation"
  | "forms"
  | "services"
  | "equipment"
  | "testimonials"
  | "errors"
  | "success"

/** Localized string with interpolation */
export interface LocalizedString {
  readonly key: string
  readonly namespace: TranslationNamespace
  readonly interpolation?: Record<string, string | number>
  readonly count?: number
}

/** Localization configuration */
export interface LocalizationConfig {
  readonly defaultLocale: SupportedLocale
  readonly fallbackLocale: SupportedLocale
  readonly detectionOrder: readonly (
    | "cookie"
    | "localStorage"
    | "navigator"
    | "htmlTag"
  )[]
  readonly cookieName: string
  readonly cookieSecure: boolean
  readonly cookieSameSite: "strict" | "lax" | "none"
}

// ============================================================================
// SITE CONFIGURATION
// ============================================================================

/** Global site configuration */
export interface SiteConfig {
  readonly name: string
  readonly legalName?: string
  readonly description: string
  readonly tagline?: string
  readonly url: string
  readonly baseUrl?: string
  readonly ogImage: string
  readonly locale: SupportedLocale
  readonly language?: string
  readonly country?: string
  readonly timezone: "America/Bogota"
  readonly currency: "COP"
  readonly contact: {
    readonly phone: string
    readonly phoneFormatted?: string
    readonly email: string
    readonly whatsapp: string
    readonly whatsappNumber?: string
    readonly address: string
    readonly city?: string
    readonly state?: string
    readonly postalCode?: string
    readonly country?: string
    readonly coordinates: [number, number]
    readonly googleMapsUrl?: string
  }
  readonly social: {
    readonly instagram?: string
    readonly facebook?: string
    readonly twitter?: string
    readonly youtube?: string
    readonly linkedin?: string
    readonly tiktok?: string
    readonly x?: string
  }
  readonly links: {
    readonly twitter?: string
    readonly github?: string
    readonly instagram?: string
    readonly facebook?: string
    readonly whatsapp?: string
    readonly quote?: string
    readonly contact?: string
    readonly services?: string
  }
  readonly business: {
    readonly legalName: string
    readonly nit: string
    readonly founded: Date
    readonly employees: string
    readonly industry?: string
    readonly certifications: readonly string[]
    readonly operatingLicense?: string
    readonly taxRegime?: string
  }
  readonly features: {
    readonly analytics: boolean
    readonly chatSupport: boolean
    readonly multiLanguage: boolean
    readonly pwa: boolean
    readonly darkMode: boolean
    readonly realTimeQuotes?: boolean
    readonly equipmentCatalog?: boolean
    readonly onlineBooking?: boolean
    readonly paymentGateway?: boolean
    readonly inventoryTracking?: boolean
    readonly customerPortal?: boolean
    readonly mobileApp?: boolean
  }
}

// ============================================================================
// API & NETWORKING
// ============================================================================

/** API response wrapper */
export interface ApiResponse<T = unknown> {
  readonly success: boolean
  readonly data?: T
  readonly error?: {
    readonly message: string
    readonly code: string
    readonly details?: Record<string, unknown>
  }
  readonly metadata?: {
    readonly requestId: string
    readonly timestamp: Date
    readonly version: string
  }
}

/** Paginated API response */
export interface PaginatedResponse<T> extends ApiResponse<readonly T[]> {
  readonly pagination: {
    readonly page: number
    readonly limit: number
    readonly total: number
    readonly totalPages: number
    readonly hasNext: boolean
    readonly hasPrev: boolean
  }
}

/** API client configuration */
export interface ApiConfig {
  readonly baseUrl: string
  readonly timeout: number
  readonly retryAttempts: number
  readonly retryDelay: number
  readonly headers: Record<string, string>
  readonly interceptors: {
    readonly request?: Array<(config: unknown) => unknown>
    readonly response?: Array<(response: unknown) => unknown>
  }
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/** Make all properties optional recursively */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

/** Make specific properties required */
export type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>

/** Extract properties of specific type */
export type PropertiesOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never
}[keyof T]

/** Create union from object values */
export type ValueOf<T> = T[keyof T]

/** Non-empty array */
export type NonEmptyArray<T> = [T, ...T[]]

/** String literal union from const assertion */
export type StringLiteral<T> = T extends readonly (infer U)[]
  ? U extends string
    ? U
    : never
  : never

/** Flatten nested object types */
export type Flatten<T> = T extends object
  ? T extends infer O
    ? { [K in keyof O]: O[K] }
    : never
  : T

// ============================================================================
// COMPONENT PROP TYPES
// ============================================================================

/** Base props for all components */
export interface BaseComponentProps {
  readonly className?: string
  readonly children?: React.ReactNode
  readonly testId?: string
  readonly "data-*"?: string
  readonly "aria-*"?: string
}

/** Props with loading state */
export interface LoadingProps {
  readonly loading?: boolean
  readonly loadingText?: string
  readonly loadingComponent?: React.ComponentType
}

/** Props with error state */
export interface ErrorProps {
  readonly error?: AppError | string
  readonly onErrorRetry?: () => void
  readonly errorComponent?: React.ComponentType<{ error: AppError }>
}

/** Complete component props with all enhancements */
export interface EnhancedComponentProps
  extends BaseComponentProps,
    LoadingProps,
    ErrorProps {
  readonly analytics?: {
    readonly category: string
    readonly label?: string
  }
  readonly seo?: {
    readonly title?: string
    readonly description?: string
  }
}

// ============================================================================
// EXPORT COLLECTIONS
// ============================================================================

/** All branded types */
export type BrandedTypes =
  | EventId
  | EquipmentId
  | ServiceId
  | TestimonialId
  | UserId
  | VendorId
  | CurrencyValue
  | Coordinates

/** All business domain types */
export type BusinessTypes =
  | Event
  | Service
  | Equipment
  | EquipmentCategory
  | Testimonial
  | CompanyValue

/** All form types */
export type FormTypes =
  | ContactFormData
  | QuoteRequestData
  | FormError
  | FormState<unknown>

/** All performance types */
export type PerformanceTypes =
  | WebVitalsMetric
  | PerformanceConfig
  | AnalyticsEvent
  | UserJourney

/** All error types */
export type ErrorTypes = AppError | ErrorRecoveryAction | ErrorBoundaryProps
