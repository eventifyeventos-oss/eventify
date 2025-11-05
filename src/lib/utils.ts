/**
 * @fileoverview Enterprise-Level Utility Library for Eventify
 * Professional event services for Medellín, Colombia
 * Optimized for Colombian market with comprehensive business logic
 *
 * @author Eventify Team
 * @version 1.0.0
 * @since 2025
 */

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

// =====================================================
// DEVELOPMENT LOGGER
// =====================================================

/**
 * Conditional logger that only logs in development
 * Prevents console.log statements in production
 */
export const logger = {
  log: (...args: unknown[]) => {
    if (process.env.NODE_ENV === "development") {
      console.log(...args)
    }
  },
  error: (...args: unknown[]) => {
    if (process.env.NODE_ENV === "development") {
      console.error(...args)
    }
  },
  warn: (...args: unknown[]) => {
    if (process.env.NODE_ENV === "development") {
      console.warn(...args)
    }
  },
  info: (...args: unknown[]) => {
    if (process.env.NODE_ENV === "development") {
      console.info(...args)
    }
  },
}

// =====================================================
// TYPE DEFINITIONS
// =====================================================

/** Colombian phone number format */
export type ColombianPhone = `+57${string}`

/** Equipment availability status */
export type EquipmentStatus =
  | "available"
  | "reserved"
  | "maintenance"
  | "unavailable"

/** Event types supported by Eventify */
export type EventType =
  | "wedding"
  | "corporate"
  | "concert"
  | "birthday"
  | "graduation"
  | "other"

/** Accessibility preferences */
export interface AccessibilityPreferences {
  reduceMotion: boolean
  highContrast: boolean
  largeText: boolean
  screenReader: boolean
}

/** Business hours configuration */
export interface BusinessHours {
  start: string // HH:mm format
  end: string // HH:mm format
  timezone: string
}

/** Event pricing calculation */
export interface EventPricing {
  basePrice: number
  hourlyRate: number
  equipmentCost: number
  transportCost: number
  total: number
}

/** Performance metrics */
export interface PerformanceMetrics {
  loadTime: number
  renderTime: number
  interactionDelay: number
}

// =====================================================
// CORE UTILITIES
// =====================================================

/**
 * Enhanced className merger with Tailwind CSS optimization
 * Combines clsx and tailwind-merge for optimal class handling
 *
 * @param inputs - Class values to merge
 * @returns Optimized className string
 *
 * @example
 * ```ts
 * cn('px-4 py-2', isActive && 'bg-primary', 'text-white')
 * // Returns: "px-4 py-2 bg-primary text-white"
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Type-safe clamp function for numeric values
 * @param value - Value to clamp
 * @param min - Minimum allowed value
 * @param max - Maximum allowed value
 * @returns Clamped value within bounds
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Deep merge utility for objects
 * @param target - Target object
 * @param sources - Source objects to merge
 * @returns Deeply merged object
 */
export function deepMerge<T extends Record<string, unknown>>(
  target: T,
  ...sources: Partial<T>[]
): T {
  if (!sources.length) return target
  const source = sources.shift()

  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!target[key]) Object.assign(target, { [key]: {} })
        deepMerge(target[key] as T, source[key] as Partial<T>)
      } else {
        Object.assign(target, { [key]: source[key] })
      }
    }
  }

  return deepMerge(target, ...sources)
}

/**
 * Type guard for object checking
 * @param item - Item to check
 * @returns True if item is object
 */
function isObject(item: unknown): item is Record<string, unknown> {
  return item !== null && typeof item === "object" && !Array.isArray(item)
}

// =====================================================
// BUSINESS LOGIC UTILITIES
// =====================================================

/**
 * Calculate event pricing for Eventify services
 * @param duration - Event duration in hours
 * @param equipmentCount - Number of equipment pieces
 * @param eventType - Type of event
 * @param location - Event location (affects transport)
 * @returns Complete pricing breakdown
 */
export function calculateEventPricing(
  duration: number,
  equipmentCount: number,
  eventType: EventType,
  location: string = "Medellín"
): EventPricing {
  const baseRates = {
    wedding: 500000, // COP base rate for weddings
    corporate: 750000, // Higher rate for corporate events
    concert: 1000000, // Premium rate for concerts
    birthday: 300000, // Standard rate for birthdays
    graduation: 400000, // Graduation celebrations
    other: 350000, // General events
  }

  const basePrice = baseRates[eventType] || baseRates.other
  const hourlyRate = basePrice * 0.3 * Math.max(1, duration - 4) // Free first 4 hours
  const equipmentCost = equipmentCount * 50000 // 50k COP per equipment

  // Transport cost calculation (outside Medellín increases cost)
  const isOutsideMedellin =
    !location.toLowerCase().includes("medellín") &&
    !location.toLowerCase().includes("medellin")
  const transportCost = isOutsideMedellin ? 200000 : 50000

  const total = basePrice + hourlyRate + equipmentCost + transportCost

  return {
    basePrice,
    hourlyRate,
    equipmentCost,
    transportCost,
    total,
  }
}

/**
 * Calculate optimal equipment setup for event size
 * @param guestCount - Number of expected guests
 * @param eventType - Type of event
 * @param venueSize - Venue size in square meters
 * @returns Recommended equipment configuration
 */
export function calculateEquipmentNeeds(
  guestCount: number,
  eventType: EventType,
  venueSize: number
): {
  speakers: number
  microphones: number
  lighting: number
  staging: number
} {
  const speakersPerGuest = eventType === "concert" ? 0.1 : 0.05
  const microphonesBase = eventType === "corporate" ? 4 : 2

  return {
    speakers: Math.ceil(guestCount * speakersPerGuest),
    microphones: microphonesBase + Math.floor(guestCount / 50),
    lighting: Math.ceil(venueSize / 100), // 1 lighting unit per 100 m²
    staging: venueSize > 200 ? 2 : 1,
  }
}

/**
 * Check equipment availability for specific date
 * @param equipmentId - Equipment identifier
 * @param date - Requested date
 * @param _duration - Event duration in hours (unused in simulation)
 * @returns Availability status
 */
export function checkEquipmentAvailability(
  equipmentId: string,
  date: Date,
  _duration: number
): EquipmentStatus {
  // Simulated availability check (in real app, this would query database)
  const dayOfWeek = date.getDay()
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

  // Higher demand on weekends
  if (isWeekend && Math.random() > 0.7) {
    return "reserved"
  }

  // Random maintenance check (2% chance)
  if (Math.random() < 0.02) {
    return "maintenance"
  }

  // Simulate equipment-specific availability
  if (equipmentId.includes("premium") && Math.random() > 0.8) {
    return "reserved"
  }

  return "available"
}

/**
 * Generate quote reference number
 * @param eventType - Type of event
 * @param date - Event date
 * @returns Unique quote reference
 */
export function generateQuoteReference(
  eventType: EventType,
  date: Date
): string {
  const typeCode = eventType.substring(0, 3).toUpperCase()
  const year = date.getFullYear().toString().slice(-2)
  const month = (date.getMonth() + 1).toString().padStart(2, "0")
  const day = date.getDate().toString().padStart(2, "0")
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")

  return `EV${typeCode}${year}${month}${day}${random}`
}

// =====================================================
// COLOMBIAN LOCALIZATION UTILITIES
// =====================================================

/**
 * Format Colombian peso currency
 * @param amount - Amount in COP
 * @param includeCurrency - Include currency symbol
 * @returns Formatted currency string
 */
export function formatCOP(
  amount: number,
  includeCurrency: boolean = true
): string {
  const formatted = new Intl.NumberFormat("es-CO", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

  return includeCurrency ? `$${formatted} COP` : formatted
}

/**
 * Format Colombian phone number
 * @param phone - Phone number string
 * @returns Formatted Colombian phone number
 */
export function formatColombianPhone(phone: string): string | null {
  // Remove all non-numeric characters
  const digits = phone.replace(/\D/g, "")

  // Handle different input formats
  if (digits.length === 10 && digits.startsWith("3")) {
    return `+57${digits}`
  }

  if (digits.length === 12 && digits.startsWith("57")) {
    return `+${digits}`
  }

  if (digits.length === 13 && digits.startsWith("573")) {
    return `+${digits}`
  }

  return null
}

/**
 * Validate Colombian cedula number
 * @param cedula - Cedula number
 * @returns True if valid cedula format
 */
export function validateCedula(cedula: string): boolean {
  const digits = cedula.replace(/\D/g, "")

  // Colombian cedula is typically 6-10 digits
  if (digits.length < 6 || digits.length > 10) {
    return false
  }

  // Basic format check (not actual algorithm validation)
  return /^\d{6,10}$/.test(digits)
}

/**
 * Format date for Colombian locale
 * @param date - Date to format
 * @param includeTime - Include time in format
 * @returns Formatted date string
 */
export function formatColombianDate(
  date: Date,
  includeTime: boolean = false
): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Bogota",
  }

  if (includeTime) {
    options.hour = "2-digit"
    options.minute = "2-digit"
  }

  return new Intl.DateTimeFormat("es-CO", options).format(date)
}

/**
 * Parse Colombian address format
 * @param address - Address string
 * @returns Parsed address components
 */
export function parseColombianAddress(address: string): {
  street?: string
  neighborhood?: string
  city?: string
  department?: string
} {
  // Basic Colombian address parsing
  const parts = address.split(",").map((part) => part.trim())

  return {
    street: parts[0] || undefined,
    neighborhood: parts[1] || undefined,
    city: parts[2] || "Medellín",
    department: parts[3] || "Antioquia",
  }
}

// =====================================================
// PERFORMANCE UTILITIES
// =====================================================

/**
 * Debounce function execution
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }

    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle function execution
 * @param func - Function to throttle
 * @param limit - Time limit in milliseconds
 * @returns Throttled function
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Memoization utility for expensive calculations
 * @param fn - Function to memoize
 * @returns Memoized function
 */
export function memoize<T extends (...args: unknown[]) => unknown>(fn: T): T {
  const cache = new Map()

  return ((...args: unknown[]) => {
    const key = JSON.stringify(args)

    if (cache.has(key)) {
      return cache.get(key)
    }

    const result = fn(...args)
    cache.set(key, result)
    return result
  }) as T
}

/**
 * Lazy loading utility for components
 * @param importFn - Dynamic import function
 * @returns Lazy loaded component
 */
export function lazyLoad<T>(importFn: () => Promise<T>): () => Promise<T> {
  let promise: Promise<T> | null = null

  return () => {
    promise ??= importFn()
    return promise
  }
}

/**
 * Performance measurement utility
 * @param name - Performance mark name
 * @returns Performance measurement functions
 */
export function createPerformanceMeasure(name: string) {
  const startMark = `${name}-start`
  const endMark = `${name}-end`

  return {
    start: () => {
      if (typeof performance !== "undefined") {
        performance.mark(startMark)
      }
    },
    end: () => {
      if (typeof performance !== "undefined") {
        performance.mark(endMark)
        performance.measure(name, startMark, endMark)
        return performance.getEntriesByName(name)[0]?.duration || 0
      }
      return 0
    },
    clear: () => {
      if (typeof performance !== "undefined") {
        performance.clearMarks(startMark)
        performance.clearMarks(endMark)
        performance.clearMeasures(name)
      }
    },
  }
}

// =====================================================
// ACCESSIBILITY UTILITIES
// =====================================================

/**
 * Generate unique ID for accessibility
 * @param prefix - ID prefix
 * @returns Unique ID string
 */
export function generateA11yId(prefix: string = "eventify"): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 11)}`
}

/**
 * Trap focus within element
 * @param element - Container element
 * @returns Focus trap cleanup function
 */
export function trapFocus(element: HTMLElement): () => void {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )

  const firstElement = focusableElements[0] as HTMLElement
  const lastElement = focusableElements[
    focusableElements.length - 1
  ] as HTMLElement

  const handleTabKey = (e: KeyboardEvent) => {
    if (e.key !== "Tab") return

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus()
        e.preventDefault()
      }
    } else if (document.activeElement === lastElement) {
      firstElement.focus()
      e.preventDefault()
    }
  }

  element.addEventListener("keydown", handleTabKey)
  firstElement?.focus()

  return () => {
    element.removeEventListener("keydown", handleTabKey)
  }
}

/**
 * Announce to screen readers
 * @param message - Message to announce
 * @param priority - Announcement priority
 */
export function announceToScreenReader(
  message: string,
  priority: "polite" | "assertive" = "polite"
): void {
  const announcer = document.createElement("div")
  announcer.setAttribute("aria-live", priority)
  announcer.setAttribute("aria-atomic", "true")
  announcer.className = "sr-only"
  announcer.textContent = message

  document.body.appendChild(announcer)

  setTimeout(() => {
    document.body.removeChild(announcer)
  }, 1000)
}

/**
 * Check if user prefers reduced motion
 * @returns True if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * Get accessibility preferences
 * @returns Current accessibility preferences
 */
export function getAccessibilityPreferences(): AccessibilityPreferences {
  if (typeof window === "undefined") {
    return {
      reduceMotion: false,
      highContrast: false,
      largeText: false,
      screenReader: false,
    }
  }

  return {
    reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    highContrast: window.matchMedia("(prefers-contrast: high)").matches,
    largeText: window.matchMedia("(min-resolution: 2dppx)").matches,
    screenReader:
      window.navigator.userAgent.includes("NVDA") ||
      window.navigator.userAgent.includes("JAWS"),
  }
}

// =====================================================
// VALIDATION UTILITIES
// =====================================================

/**
 * Email validation with Colombian domain support
 * @param email - Email address to validate
 * @returns True if valid email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Colombian phone number validation
 * @param phone - Phone number to validate
 * @returns True if valid Colombian phone
 */
export function isValidColombianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "")

  // Colombian mobile numbers start with 3 and are 10 digits
  if (digits.length === 10 && digits.startsWith("3")) {
    return true
  }

  // With country code
  if (digits.length === 12 && digits.startsWith("573")) {
    return true
  }

  return false
}

/**
 * Sanitize user input
 * @param input - User input string
 * @returns Sanitized string
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove potential HTML
    .replace(/javascript:/gi, "") // Remove javascript: protocol
    .trim()
}

/**
 * Password strength validation
 * @param password - Password to validate
 * @returns Strength score (0-100)
 */
export function getPasswordStrength(password: string): {
  score: number
  feedback: string[]
} {
  let score = 0
  const feedback: string[] = []

  if (password.length >= 8) {
    score += 25
  } else {
    feedback.push("Use at least 8 characters")
  }

  if (/[a-z]/.test(password)) score += 15
  if (/[A-Z]/.test(password)) score += 15
  if (/\d/.test(password)) score += 15
  if (/[^A-Za-z\d]/.test(password)) score += 30

  if (score < 50) {
    feedback.push("Add uppercase letters, numbers, and symbols")
  }

  return { score, feedback }
}

/**
 * Validate business hours format
 * @param hours - Business hours string (HH:mm-HH:mm)
 * @returns True if valid format
 */
export function isValidBusinessHours(hours: string): boolean {
  const hoursRegex = /^([0-1]?\d|2[0-3]):[0-5]\d-([0-1]?\d|2[0-3]):[0-5]\d$/
  return hoursRegex.test(hours)
}

// =====================================================
// SEO UTILITIES
// =====================================================

/**
 * Generate SEO-friendly slug
 * @param text - Text to convert to slug
 * @returns URL-friendly slug
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[áàäâ]/g, "a")
    .replace(/[éèëê]/g, "e")
    .replace(/[íìïî]/g, "i")
    .replace(/[óòöô]/g, "o")
    .replace(/[úùüû]/g, "u")
    .replace(/ñ/g, "n")
    .replace(/ç/g, "c")
    .replace(/[^a-z\d\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim()
    .replace(/(?:^-|-$)/g, "")
}

/**
 * Generate structured data for events
 * @param eventData - Event information
 * @returns JSON-LD structured data
 */
export function generateEventStructuredData(eventData: {
  name: string
  description: string
  startDate: Date
  endDate: Date
  location: string
  organizer: string
  price?: number
}): string {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: eventData.name,
    description: eventData.description,
    startDate: eventData.startDate.toISOString(),
    endDate: eventData.endDate.toISOString(),
    location: {
      "@type": "Place",
      name: eventData.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Medellín",
        addressRegion: "Antioquia",
        addressCountry: "CO",
      },
    },
    organizer: {
      "@type": "Organization",
      name: eventData.organizer,
      url: "https://eventify.com.co",
    },
    offers: eventData.price
      ? {
          "@type": "Offer",
          price: eventData.price,
          priceCurrency: "COP",
          availability: "https://schema.org/InStock",
        }
      : undefined,
  }

  return JSON.stringify(structuredData)
}

/**
 * Generate Open Graph meta tags
 * @param data - Page data for OG tags
 * @returns Open Graph meta tags object
 */
export function generateOpenGraphTags(data: {
  title: string
  description: string
  image?: string
  url?: string
  type?: string
}): Record<string, string> {
  return {
    "og:title": data.title,
    "og:description": data.description,
    "og:type": data.type || "website",
    "og:url": data.url || "",
    "og:image": data.image || "/images/eventify-og.jpg",
    "og:site_name": "Eventify - Eventos Medellín",
    "og:locale": "es_CO",
  }
}

/**
 * Calculate SEO score for content
 * @param content - Content to analyze
 * @param targetKeywords - Target keywords
 * @returns SEO score and recommendations
 */
export function calculateSEOScore(
  content: string,
  targetKeywords: string[]
): {
  score: number
  recommendations: string[]
} {
  let score = 0
  const recommendations: string[] = []

  // Check content length
  if (content.length >= 300) {
    score += 20
  } else {
    recommendations.push("Add more content (minimum 300 characters)")
  }

  // Check keyword usage
  const keywordUsage = targetKeywords.filter((keyword) =>
    content.toLowerCase().includes(keyword.toLowerCase())
  )

  score += (keywordUsage.length / targetKeywords.length) * 30

  if (keywordUsage.length < targetKeywords.length) {
    recommendations.push("Include more target keywords naturally")
  }

  // Check for Colombian localization
  const localKeywords = ["medellín", "antioquia", "colombia", "bogotá"]
  const hasLocalContent = localKeywords.some((keyword) =>
    content.toLowerCase().includes(keyword)
  )

  if (hasLocalContent) {
    score += 25
  } else {
    recommendations.push("Add Colombian location references")
  }

  // Check for business terms
  const businessTerms = [
    "evento",
    "celebración",
    "fiesta",
    "boda",
    "corporativo",
  ]
  const hasBusinessTerms = businessTerms.some((term) =>
    content.toLowerCase().includes(term)
  )

  if (hasBusinessTerms) {
    score += 25
  } else {
    recommendations.push("Include relevant business terminology")
  }

  return { score, recommendations }
}

// =====================================================
// DEVELOPMENT UTILITIES
// =====================================================

/**
 * Type-safe environment variable getter
 * @param key - Environment variable key
 * @param defaultValue - Default value if not found
 * @returns Environment variable value
 */
export function getEnvVar(key: string, defaultValue?: string): string {
  if (typeof process === "undefined") {
    return defaultValue || ""
  }

  return process.env[key] || defaultValue || ""
}

/**
 * Development logger with levels
 * @param level - Log level
 * @param message - Log message
 * @param data - Additional data
 */
export function devLog(
  level: "info" | "warn" | "error" | "debug",
  message: string,
  data?: unknown
): void {
  if (process.env.NODE_ENV === "production") return

  const timestamp = new Date().toISOString()
  const prefix = `[Eventify ${level.toUpperCase()}] ${timestamp}:`

  switch (level) {
    case "info":
      console.info(prefix, message, data)
      break
    case "warn":
      console.warn(prefix, message, data)
      break
    case "error":
      console.error(prefix, message, data)
      break
    case "debug":
      console.debug(prefix, message, data)
      break
  }
}

/**
 * Feature flag checker
 * @param flagName - Feature flag name
 * @returns True if feature is enabled
 */
export function isFeatureEnabled(flagName: string): boolean {
  const flags = {
    "new-equipment-catalog": true,
    "ai-recommendations": false,
    "virtual-events": true,
    "advanced-analytics": false,
  }

  return flags[flagName as keyof typeof flags] || false
}

/**
 * API response wrapper
 * @param data - Response data
 * @param message - Response message
 * @param success - Success status
 * @returns Standardized API response
 */
export function createApiResponse<T>(
  data: T,
  message: string = "Success",
  success: boolean = true
): {
  success: boolean
  message: string
  data: T
  timestamp: string
} {
  return {
    success,
    message,
    data,
    timestamp: new Date().toISOString(),
  }
}

/**
 * Error boundary helper
 * @param error - Error object
 * @param errorInfo - Additional error information
 */
export function handleError(error: Error, errorInfo?: unknown): void {
  devLog("error", "Application error occurred", {
    message: error.message,
    stack: error.stack,
    errorInfo,
  })

  // In production, send to error tracking service
  if (process.env.NODE_ENV === "production") {
    // Error tracking implementation would go here
    // Example: Sentry.captureException(error, { extra: errorInfo });
  }
}

// =====================================================
// NAVIGATION & INTERACTION UTILITIES
// =====================================================

/**
 * Smooth scroll to section with offset for fixed header
 * @param sectionId - Target section ID
 * @param offset - Offset from top (default: 80px for header)
 */
export function scrollToSection(sectionId: string, offset: number = 80): void {
  const element = document.getElementById(sectionId)
  if (!element) {
    devLog("warn", `Section with ID "${sectionId}" not found`)
    return
  }

  const elementPosition = element.getBoundingClientRect().top
  const offsetPosition = elementPosition + window.pageYOffset - offset

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  })

  // Announce to screen readers
  announceToScreenReader(`Navegando a la sección ${sectionId}`)
}

/**
 * Open WhatsApp Business chat with pre-filled message
 * @param phone - WhatsApp Business number
 * @param message - Pre-filled message
 */
export function openWhatsApp(
  phone: string,
  message: string = "¡Hola! Me interesa conocer más sobre sus servicios de eventos."
): void {
  const cleanPhone = phone.replace(/\D/g, "")
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`

  window.open(whatsappUrl, "_blank", "noopener,noreferrer")

  // Track interaction
  trackButtonClick("whatsapp", "contact", phone)
}

/**
 * Initiate phone call (mobile-friendly)
 * @param phone - Phone number to call
 */
export function makePhoneCall(phone: string): void {
  const cleanPhone = phone.replace(/\s/g, "")

  // Use tel: protocol for mobile/desktop compatibility
  window.location.href = `tel:${cleanPhone}`

  // Track interaction
  trackButtonClick("phone", "contact", phone)
}

/**
 * Track button click interactions for analytics
 * @param buttonType - Type of button clicked
 * @param category - Analytics category
 * @param label - Analytics label
 */
export function trackButtonClick(
  buttonType: string,
  category: string,
  label?: string
): void {
  // Google Analytics 4 event tracking
  if (
    typeof window !== "undefined" &&
    "gtag" in window &&
    typeof (window as unknown as { gtag?: unknown }).gtag === "function"
  ) {
    ;(
      window as unknown as {
        gtag: (
          command: string,
          eventName: string,
          config?: Record<string, unknown>
        ) => void
      }
    ).gtag("event", `button_click_${buttonType}`, {
      event_category: category,
      event_label: label,
      button_type: buttonType,
    })
  }

  // Development logging
  devLog("info", "Button click tracked", {
    buttonType,
    category,
    label,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Open contact modal or scroll to contact section
 * @param fallbackSectionId - Section to scroll to if modal not available
 */
export function openContactModal(fallbackSectionId: string = "contacto"): void {
  // Try to trigger modal if it exists
  const modalTrigger = document.querySelector("[data-contact-modal]")

  if (modalTrigger && modalTrigger instanceof HTMLElement) {
    modalTrigger.click()
    trackButtonClick("modal", "contact", "contact_modal")
  } else {
    // Fallback to scrolling to contact section
    scrollToSection(fallbackSectionId)
    trackButtonClick("scroll", "contact", fallbackSectionId)
  }
}

/**
 * Copy text to clipboard with user feedback
 * @param text - Text to copy
 * @param successMessage - Success message for user
 */
export function copyToClipboard(
  text: string,
  successMessage: string = "Copiado al portapapeles"
): Promise<boolean> {
  return navigator.clipboard
    .writeText(text)
    .then(() => {
      announceToScreenReader(successMessage)
      trackButtonClick("copy", "interaction", text)
      return true
    })
    .catch((err) => {
      devLog("error", "Failed to copy to clipboard", err)

      // Try ClipboardItem API if available
      if (
        typeof window !== "undefined" &&
        "clipboard" in navigator &&
        "write" in navigator.clipboard &&
        "ClipboardItem" in window
      ) {
        const blob = new Blob([text], { type: "text/plain" })
        const ClipboardItemCtor = (
          window as unknown as {
            ClipboardItem: new (items: Record<string, Blob>) => unknown
          }
        ).ClipboardItem
        const item = new ClipboardItemCtor({ "text/plain": blob })

        return (
          navigator.clipboard as unknown as {
            write: (items: unknown[]) => Promise<void>
          }
        )
          .write([item])
          .then(() => {
            announceToScreenReader(successMessage)
            trackButtonClick("copy", "interaction", text)
            return true
          })
          .catch((fallbackErr) => {
            devLog("error", "Clipboard write API failed", fallbackErr)
            // Manual fallback
            window.prompt(
              "Copia el texto usando Ctrl/Cmd + C y presiona Enter",
              text
            )
            return false
          })
      }

      // Manual fallback for very old/insecure contexts
      window.prompt("Copia el texto usando Ctrl/Cmd + C y presiona Enter", text)
      return false
    })
}

/**
 * Open email client with pre-filled information
 * @param email - Email address
 * @param subject - Email subject
 * @param body - Email body
 */
export function sendEmail(
  email: string,
  subject: string = "Consulta sobre servicios de eventos",
  body: string = "Hola,\n\nMe interesa conocer más información sobre sus servicios.\n\nGracias."
): void {
  const encodedSubject = encodeURIComponent(subject)
  const encodedBody = encodeURIComponent(body)
  const mailtoUrl = `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`

  window.location.href = mailtoUrl
  trackButtonClick("email", "contact", email)
}

/**
 * Share content using Web Share API with fallback
 * @param data - Share data
 */
export function shareContent(data: {
  title: string
  text?: string
  url?: string
}): Promise<boolean> {
  if (navigator.share) {
    return navigator
      .share(data)
      .then(() => {
        trackButtonClick("share", "social", data.title)
        return true
      })
      .catch((err) => {
        devLog("error", "Web Share API failed", err)
        return false
      })
  } else {
    // Fallback: copy URL to clipboard
    const textPart = data.text ? ` - ${data.text}` : ""
    const urlPart = data.url ? ` ${data.url}` : ""
    const shareText = `${data.title}${textPart}${urlPart}`

    return copyToClipboard(shareText, "Enlace copiado para compartir")
  }
}

/**
 * Download file with proper handling
 * @param url - File URL
 * @param filename - Suggested filename
 */
export function downloadFile(url: string, filename?: string): void {
  const link = document.createElement("a")
  link.href = url

  if (filename) {
    link.download = filename
  }

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  trackButtonClick("download", "resource", filename || url)
}

// =====================================================
// EXPORTS
// =====================================================

// Default export for convenience
export default {
  // Core
  cn,
  clamp,
  deepMerge,

  // Business
  calculateEventPricing,
  calculateEquipmentNeeds,
  checkEquipmentAvailability,
  generateQuoteReference,

  // Localization
  formatCOP,
  formatColombianPhone,
  validateCedula,
  formatColombianDate,
  parseColombianAddress,

  // Performance
  debounce,
  throttle,
  memoize,
  lazyLoad,
  createPerformanceMeasure,

  // Accessibility
  generateA11yId,
  trapFocus,
  announceToScreenReader,
  prefersReducedMotion,
  getAccessibilityPreferences,

  // Validation
  isValidEmail,
  isValidColombianPhone,
  sanitizeInput,
  getPasswordStrength,
  isValidBusinessHours,

  // SEO
  generateSlug,
  generateEventStructuredData,
  generateOpenGraphTags,
  calculateSEOScore,

  // Development
  getEnvVar,
  devLog,
  isFeatureEnabled,
  createApiResponse,
  handleError,

  // Navigation & Interaction
  scrollToSection,
  openWhatsApp,
  makePhoneCall,
  trackButtonClick,
  openContactModal,
  copyToClipboard,
  sendEmail,
  shareContent,
  downloadFile,
}
