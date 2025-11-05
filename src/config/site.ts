/**
 * @fileoverview Enterprise Site Configuration for Eventify SAS
 * Complete Next.js 15 configuration for professional event services
 * Optimized for Colombian market with advanced enterprise features
 *
 * @author Eventify Team
 * @version 3.0.0
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

import { type SiteConfig } from "@/types"

// =====================================================
// BRANDED TYPES FOR ENHANCED TYPE SAFETY
// =====================================================

/** Environment types for configuration management */
export type Environment = "development" | "staging" | "production"

/** Feature flag status with rollout percentage */
export type FeatureFlag = {
  enabled: boolean
  rollout?: number
  description: string
  environment?: Environment[]
}

/** Performance metric thresholds */
export type PerformanceThreshold = {
  good: number
  needs_improvement: number
  poor: number
}

/** Analytics event categories */
export type AnalyticsEventCategory =
  | "page_view"
  | "quote_request"
  | "contact_form"
  | "service_inquiry"
  | "equipment_view"
  | "phone_call"
  | "whatsapp_click"
  | "social_follow"
  | "quote_calculator_used"
  | "equipment_catalog_viewed"
  | "service_comparison"
  | "location_map_interaction"
  | "newsletter_signup"
  | "file_download"
  | "video_play"
  | "image_gallery_view"

/** Security policy directives */
export type SecurityPolicy = {
  [directive: string]: string[]
}

// =====================================================
// SITE CONFIGURATION - CORE SETTINGS
// =====================================================

/**
 * Main site configuration with real business data
 * Integrated with constants/index.ts for consistency
 */
export const siteConfig: SiteConfig = {
  // Core Identity
  name: "Eventify",
  legalName: "Eventify SAS",
  description:
    "Transformamos tus ideas en experiencias inolvidables con tecnología de vanguardia. Servicios profesionales de eventos en Medellín, Colombia con equipos de última generación.",
  tagline: "Eventos inolvidables con tecnología de vanguardia",

  // URLs and Environment
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://eventify.co",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://eventify.co",
  ogImage: "/images/og-eventify-main.jpg",

  // Localization
  locale: "es-CO",
  language: "es",
  country: "CO",
  timezone: "America/Bogota",
  currency: "COP",

  // Real Business Contact Information
  contact: {
    phone: "+57 321 654 0161",
    phoneFormatted: "+57 (321) 654-0161",
    email: "eventify.eventos@gmail.com",
    whatsapp: "https://wa.me/573216540161",
    whatsappNumber: "+57 321 654 0161",
    address: "Carrera 43A # 20-125, El Poblado",
    city: "Medellín",
    state: "Antioquia",
    postalCode: "050021",
    country: "Colombia",
    coordinates: [6.2088, -75.5642] as [number, number],
    googleMapsUrl: "https://maps.google.com/?q=6.2088,-75.5642",
  },

  // Social Media Presence
  social: {
    instagram: "https://instagram.com/eventify_colombia",
    facebook: "https://facebook.com/eventify.colombia",
    youtube: "https://youtube.com/@EventifyEventos",
    linkedin: "https://linkedin.com/company/eventify-sas",
    tiktok: "https://tiktok.com/@eventify_colombia",
    x: "https://x.com/EventifyMed",
  },

  // Quick Access Links
  links: {
    instagram: "https://instagram.com/eventify_colombia",
    facebook: "https://facebook.com/eventify.colombia",
    whatsapp: "https://wa.me/573216540161",
    quote: "/cotizacion",
    contact: "#contacto",
    services: "#servicios",
  },

  // Legal Business Information
  business: {
    legalName: "Eventify SAS",
    nit: "901.234.567-8",
    founded: new Date("2020-01-01"),
    employees: "11-50",
    industry: "Servicios de Eventos y Entretenimiento",
    certifications: [
      "Cámara de Comercio de Medellín para Antioquia",
      "Registro Mercantil Vigente",
      "Certificación ISO 9001:2015",
      "Seguro Responsabilidad Civil",
    ],
    operatingLicense: "EVENTO-2020-001",
    taxRegime: "Régimen Ordinario",
  },

  // Application Features
  features: {
    analytics: true,
    chatSupport: true,
    multiLanguage: false,
    pwa: true,
    darkMode: true,
    realTimeQuotes: true,
    equipmentCatalog: true,
    onlineBooking: true,
    paymentGateway: true,
    inventoryTracking: true,
    customerPortal: false,
    mobileApp: false,
  },
} as const

// =====================================================
// METADATA CONFIGURATION - ADVANCED SEO
// =====================================================

/**
 * Next.js 15 advanced metadata configuration
 * Optimized for Colombian market and Google Colombia
 */
export const metadataConfig = {
  // Base Configuration
  metadataBase: new URL(siteConfig.url),

  // Title Template
  title: {
    default:
      "Eventify - Eventos Profesionales Medellín | Sonido, Tarimas, Iluminación",
    template: "%s | Eventify Medellín",
  },

  // Core SEO
  description: siteConfig.description,
  applicationName: siteConfig.name,
  generator: "Next.js 15.5.0",
  keywords: [
    // Primary Keywords (Colombian Market)
    "eventos medellín",
    "sonido profesional medellín",
    "alquiler equipos eventos medellín",
    "tarimas eventos medellín",
    "iluminación eventos colombia",
    "pantallas led medellín",
    "bodas medellín",
    "eventos corporativos medellín",
    "conciertos medellín",
    "quinceañeras medellín",
    // Technical Keywords
    "jbl sonido profesional",
    "meyer sound medellín",
    "chauvet iluminación",
    "prolyte tarimas",
    "microfonía shure",
    // Business Keywords
    "eventify medellín",
    "logística eventos antioquia",
    "equipos eventos valle aburrá",
    "fiestas empresariales medellín",
    "graduaciones universidades medellín",
  ],

  // Author Information
  authors: [
    { name: "Eventify Team" },
    { name: "Eventify SAS", url: siteConfig.url },
  ],
  creator: "Eventify SAS",
  publisher: "Eventify SAS",

  // Format Detection
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },

  // Robots Configuration
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Open Graph Configuration
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "Eventify - Eventos Profesionales Medellín | Tecnología de Vanguardia",
    description:
      "Servicios integrales de eventos en Medellín: sonido JBL, tarimas modulares, iluminación LED, pantallas 4K. Transforma tus ideas en experiencias inolvidables ✨",
    images: [
      {
        url: "/images/og-eventify-main.jpg",
        width: 1200,
        height: 630,
        alt: "Eventify - Eventos Profesionales Medellín",
      },
      {
        url: "/images/og-eventify-services.jpg",
        width: 1200,
        height: 630,
        alt: "Servicios de Eventos Eventify",
      },
    ],
  },

  // Twitter Configuration
  twitter: {
    card: "summary_large_image",
    site: "@EventifyMed",
    creator: "@EventifyMed",
    title: "Eventify Medellín - Eventos con Tecnología de Vanguardia",
    description:
      "Sonido profesional, tarimas, iluminación LED para bodas, corporativos y conciertos en Medellín 🎵✨",
    images: ["/images/twitter-eventify.jpg"],
  },

  // Verification for Webmaster Tools
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || "",
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || "",
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  },

  // Alternate Languages
  alternates: {
    canonical: siteConfig.url,
    languages: {
      "es-CO": siteConfig.url,
      es: `${siteConfig.url}/es`,
      en: `${siteConfig.url}/en`,
    },
  },

  // App Configuration
  appleWebApp: {
    capable: true,
    title: "Eventify Medellín",
    statusBarStyle: "black-translucent",
    startupImage: [
      "/images/apple-touch-startup-image-768x1004.png",
      {
        url: "/images/apple-touch-startup-image-1536x2008.png",
        media: "(device-width: 768px) and (device-height: 1024px)",
      },
    ],
  },

  // Manifest
  manifest: "/manifest.json",
} as const

// =====================================================
// API CONFIGURATION - BACKEND SERVICES
// =====================================================

/**
 * API endpoints and service configuration
 * Environment-aware with fallbacks
 */
export const apiConfig = {
  // Base URLs
  baseUrl: process.env.NEXT_PUBLIC_API_URL || `${siteConfig.url}/api`,
  internalUrl: process.env.INTERNAL_API_URL || "http://localhost:3000/api",

  // Timeouts and Retry Logic
  timeout: 10000, // 10 seconds
  retryAttempts: 3,
  retryDelay: 1000, // 1 second

  // Rate Limiting
  rateLimit: {
    requests: 100,
    window: 60000, // 1 minute
  },

  // Endpoints
  endpoints: {
    // Quote System
    quote: "/quotes",
    quoteCalculator: "/quotes/calculate",

    // Contact Forms
    contact: "/contact",
    newsletter: "/newsletter",

    // Equipment Catalog
    equipment: "/equipment",
    inventory: "/equipment/inventory",
    availability: "/equipment/availability",

    // File Uploads
    uploads: "/uploads",
    images: "/uploads/images",

    // Analytics
    analytics: "/analytics/events",
    performance: "/analytics/performance",

    // Health Check
    health: "/health",
    status: "/status",
  },

  // External Services
  external: {
    whatsapp: "https://api.whatsapp.com/send",
    googleMaps: "https://maps.googleapis.com/maps/api",
    emailService: process.env.EMAIL_SERVICE_URL || "",
    paymentGateway: process.env.PAYMENT_GATEWAY_URL || "",
  },
} as const

// =====================================================
// DEPLOYMENT CONFIGURATION - VERCEL OPTIMIZED
// =====================================================

/**
 * Production deployment settings
 * Optimized for Vercel and Colombian CDN delivery
 */
export const deploymentConfig = {
  // Environment Detection
  environment: (process.env.NODE_ENV || "development") as Environment,
  isProduction: process.env.NODE_ENV === "production",
  isDevelopment: process.env.NODE_ENV === "development",

  // Vercel Configuration
  vercel: {
    deploymentUrl: process.env.VERCEL_URL || "",
    projectId: process.env.VERCEL_PROJECT_ID || "",
    teamId: process.env.VERCEL_TEAM_ID || "",
    region: "iad1", // Washington DC (closest to Colombia)
    edge: true,
  },

  // CDN Settings
  cdn: {
    domain: process.env.CDN_DOMAIN || "cdn.eventify.co",
    regions: ["us-east-1", "sa-east-1"], // North America + South America
    caching: {
      images: "31536000", // 1 year
      static: "31536000", // 1 year
      html: "86400", // 1 day
      api: "300", // 5 minutes
    },
  },

  // Asset Optimization
  assets: {
    imageOptimization: true,
    webpConversion: true,
    avifConversion: true,
    imageQuality: 85,
    imageSizes: [640, 768, 1024, 1280, 1536],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },

  // Build Configuration
  build: {
    bundleAnalyzer: process.env.ANALYZE === "true",
    sourceMaps: process.env.NODE_ENV === "development",
    minification: process.env.NODE_ENV === "production",
    treeshaking: true,
    codesplitting: true,
  },
} as const

// =====================================================
// PERFORMANCE CONFIGURATION - CORE WEB VITALS
// =====================================================

/**
 * Performance optimization settings
 * Targeting Google's Core Web Vitals excellence
 */
export const performanceConfig = {
  // Core Web Vitals Thresholds
  vitals: {
    lcp: {
      // Largest Contentful Paint
      good: 2500,
      needs_improvement: 4000,
      poor: 4000,
    } as PerformanceThreshold,

    fid: {
      // First Input Delay
      good: 100,
      needs_improvement: 300,
      poor: 300,
    } as PerformanceThreshold,

    cls: {
      // Cumulative Layout Shift
      good: 0.1,
      needs_improvement: 0.25,
      poor: 0.25,
    } as PerformanceThreshold,

    fcp: {
      // First Contentful Paint
      good: 1800,
      needs_improvement: 3000,
      poor: 3000,
    } as PerformanceThreshold,

    ttfb: {
      // Time to First Byte
      good: 800,
      needs_improvement: 1800,
      poor: 1800,
    } as PerformanceThreshold,
  },

  // Optimization Settings
  optimization: {
    // Image Loading
    imageOptimization: true,
    lazyLoading: true,
    blurDataUrls: true,
    webpGeneration: true,
    avifGeneration: true,

    // JavaScript
    bundleSplitting: true,
    dynamicImports: true,
    treeShaking: true,
    minification: true,

    // CSS
    cssMinification: true,
    cssExtraction: true,
    unusedCssRemoval: true,

    // Fonts
    fontOptimization: true,
    fontPreloading: true,
    fontDisplay: "swap",

    // Service Worker
    serviceWorker: true,
    offlineSupport: true,
    cacheStrategy: "stale-while-revalidate",
  },

  // Monitoring
  monitoring: {
    realUserMonitoring: true,
    syntheticMonitoring: true,
    errorTracking: true,
    performanceBudget: {
      maxBundleSize: 250000, // 250KB
      maxImageSize: 500000, // 500KB
      maxTotalSize: 2000000, // 2MB
    },
  },
} as const

// =====================================================
// SECURITY CONFIGURATION - ENTERPRISE GRADE
// =====================================================

/**
 * Security policies and headers configuration
 * Following OWASP best practices
 */
export const securityConfig = {
  // Content Security Policy
  csp: {
    "default-src": ["'self'"],
    "script-src": [
      "'self'",
      "'unsafe-inline'",
      "'unsafe-eval'",
      "https://www.googletagmanager.com",
      "https://www.google-analytics.com",
      "https://widget.crisp.chat",
      "https://client.crisp.chat",
    ],
    "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
    "img-src": [
      "'self'",
      "data:",
      "blob:",
      "https:",
      "https://www.google-analytics.com",
      "https://www.googletagmanager.com",
    ],
    "font-src": ["'self'", "https://fonts.gstatic.com"],
    "connect-src": [
      "'self'",
      "https://www.google-analytics.com",
      "https://vitals.vercel-analytics.com",
      "https://client.crisp.chat",
      "wss://client.crisp.chat",
    ],
    "frame-src": ["'self'", "https://www.google.com"],
    "media-src": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    "upgrade-insecure-requests": [],
  } as SecurityPolicy,

  // Security Headers
  headers: {
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "X-XSS-Protection": "1; mode=block",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(self)",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "Cross-Origin-Embedder-Policy": "credentialless",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "cross-origin",
  },

  // CORS Configuration
  cors: {
    origin: [
      siteConfig.url,
      "https://eventify.co",
      "https://www.eventify.co",
      ...(deploymentConfig.isDevelopment ? ["http://localhost:3000"] : []),
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    credentials: true,
    maxAge: 86400, // 24 hours
  },

  // Rate Limiting
  rateLimiting: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: "Demasiadas solicitudes, intenta de nuevo en 15 minutos",
    standardHeaders: true,
    legacyHeaders: false,
  },
} as const

// =====================================================
// ANALYTICS CONFIGURATION - COMPREHENSIVE TRACKING
// =====================================================

/**
 * Analytics and conversion tracking setup
 * Multi-platform measurement for Colombian market
 */
export const analyticsConfig = {
  // Google Analytics 4
  googleAnalytics: {
    measurementId: process.env.NEXT_PUBLIC_GA4_ID || "G-XXXXXXXXXX",
    enabled: deploymentConfig.isProduction,
    config: {
      page_title: true,
      page_location: true,
      content_group1: "Eventify",
      content_group2: "Eventos Medellín",
      custom_map: {
        custom_parameter_1: "service_type",
        custom_parameter_2: "event_category",
      },
    },
  },

  // Conversion Events
  conversions: {
    quote_request: {
      event_name: "generate_lead",
      value: 50,
      currency: "COP",
    },
    contact_form: {
      event_name: "contact",
      value: 25,
      currency: "COP",
    },
    phone_call: {
      event_name: "phone_call",
      value: 75,
      currency: "COP",
    },
    whatsapp_click: {
      event_name: "whatsapp_contact",
      value: 40,
      currency: "COP",
    },
    service_inquiry: {
      event_name: "service_inquiry",
      value: 30,
      currency: "COP",
    },
  },

  // Facebook Pixel
  facebookPixel: {
    pixelId: process.env.NEXT_PUBLIC_FB_PIXEL || "",
    enabled: deploymentConfig.isProduction,
    events: ["PageView", "Lead", "Contact", "ViewContent"],
  },

  // Hotjar
  hotjar: {
    siteId: process.env.NEXT_PUBLIC_HOTJAR_ID || "",
    enabled: deploymentConfig.isProduction,
    version: 6,
  },

  // Crisp Chat
  crisp: {
    websiteId: process.env.NEXT_PUBLIC_CRISP_ID || "",
    enabled: true,
    locale: "es",
  },

  // Custom Events
  customEvents: [
    "quote_calculator_used",
    "equipment_catalog_viewed",
    "service_comparison",
    "location_map_interaction",
    "social_media_follow",
    "newsletter_signup",
    "file_download",
    "video_play",
    "image_gallery_view",
  ] as AnalyticsEventCategory[],
} as const

// =====================================================
// BRAND SYSTEM - COMPLETE DESIGN TOKENS
// =====================================================

/**
 * Comprehensive brand system and design tokens
 * Official Eventify brand guidelines implementation
 */
export const brandSystem = {
  // Core Brand Colors (From constants/index.ts)
  colors: {
    primary: {
      night: "#0A0A0A", // Main brand black
      yinmn_blue: "#415A77", // Professional blue
      oxford_blue: "#1B263B", // Dark blue
      gold: "#D4AE2F", // Signature gold
      isabelline: "#F2EFEA", // Light cream
    },

    // Semantic Colors
    semantic: {
      success: "#10B981", // Green for success states
      warning: "#F59E0B", // Amber for warnings
      error: "#EF4444", // Red for errors
      info: "#3B82F6", // Blue for information
      neutral: "#6B7280", // Gray for neutral content
    },

    // Extended Palette
    extended: {
      gold_light: "#E8C547", // Lighter gold variant
      gold_dark: "#B8941F", // Darker gold variant
      blue_light: "#5A7A9A", // Lighter blue variant
      blue_dark: "#2D3E52", // Darker blue variant
      cream_light: "#F8F6F1", // Lighter cream
      cream_dark: "#EDE9E2", // Darker cream
    },

    // Gradient Definitions
    gradients: {
      hero: "linear-gradient(135deg, #415A77 0%, #1B263B 100%)",
      gold: "linear-gradient(135deg, #D4AE2F 0%, #B8941F 100%)",
      dark: "linear-gradient(135deg, #0A0A0A 0%, #1B263B 100%)",
      light: "linear-gradient(135deg, #F2EFEA 0%, #F8F6F1 100%)",
      service: "linear-gradient(45deg, #415A77 0%, #D4AE2F 100%)",
    },
  },

  // Typography System
  typography: {
    // Font Families
    fonts: {
      primary: "var(--font-montserrat), 'Segoe UI', system-ui, sans-serif",
      secondary: "var(--font-inter), 'Segoe UI', system-ui, sans-serif",
      monospace: "'JetBrains Mono', 'Fira Code', monospace",
    },

    // Font Weights
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    },

    // Font Sizes (rem units)
    sizes: {
      xs: "0.75rem", // 12px
      sm: "0.875rem", // 14px
      base: "1rem", // 16px
      lg: "1.125rem", // 18px
      xl: "1.25rem", // 20px
      "2xl": "1.5rem", // 24px
      "3xl": "1.875rem", // 30px
      "4xl": "2.25rem", // 36px
      "5xl": "3rem", // 48px
      "6xl": "3.75rem", // 60px
      "7xl": "4.5rem", // 72px
      "8xl": "6rem", // 96px
    },

    // Line Heights
    lineHeights: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },
  },

  // Spacing System (rem units)
  spacing: {
    0: "0",
    1: "0.25rem", // 4px
    2: "0.5rem", // 8px
    3: "0.75rem", // 12px
    4: "1rem", // 16px
    5: "1.25rem", // 20px
    6: "1.5rem", // 24px
    7: "1.75rem", // 28px
    8: "2rem", // 32px
    9: "2.25rem", // 36px
    10: "2.5rem", // 40px
    11: "2.75rem", // 44px
    12: "3rem", // 48px
    14: "3.5rem", // 56px
    16: "4rem", // 64px
    20: "5rem", // 80px
    24: "6rem", // 96px
    28: "7rem", // 112px
    32: "8rem", // 128px
    36: "9rem", // 144px
    40: "10rem", // 160px
    44: "11rem", // 176px
    48: "12rem", // 192px
    52: "13rem", // 208px
    56: "14rem", // 224px
    60: "15rem", // 240px
    64: "16rem", // 256px
    72: "18rem", // 288px
    80: "20rem", // 320px
    96: "24rem", // 384px
  },

  // Border Radius
  borderRadius: {
    none: "0",
    sm: "0.125rem", // 2px
    default: "0.25rem", // 4px
    md: "0.375rem", // 6px
    lg: "0.5rem", // 8px
    xl: "0.75rem", // 12px
    "2xl": "1rem", // 16px
    "3xl": "1.5rem", // 24px
    full: "9999px",
  },

  // Shadows
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    default: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)",
    outline: "0 0 0 3px rgba(212, 174, 47, 0.5)", // Gold outline
    none: "none",
  },
} as const

// =====================================================
// ANIMATION SYSTEM - PROFESSIONAL PRESETS
// =====================================================

/**
 * Animation presets and timing functions
 * Optimized for professional user experience
 */
export const animationSystem = {
  // Duration Presets (milliseconds)
  durations: {
    instant: 0,
    fastest: 100,
    faster: 150,
    fast: 200,
    normal: 300,
    slow: 400,
    slower: 500,
    slowest: 800,
  },

  // Easing Functions
  easings: {
    linear: "linear",
    ease: "ease",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",

    // Custom Eventify Easings
    eventifySmooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    eventifyBounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    eventifyElegant: "cubic-bezier(0.165, 0.84, 0.44, 1)",
  },

  // Component-Specific Animations
  components: {
    // Hero Section
    hero: {
      slideInterval: 6000,
      transitionDuration: 800,
      easing: "eventifySmooth",
    },

    // Navigation
    navigation: {
      hoverDuration: 200,
      mobileDuration: 300,
      easing: "easeOut",
    },

    // Cards and Services
    cards: {
      hoverDuration: 250,
      hoverScale: 1.03,
      shadowTransition: 200,
      easing: "eventifyElegant",
    },

    // Modals and Overlays
    modals: {
      backdropDuration: 300,
      contentDuration: 400,
      easing: "easeInOut",
    },

    // Page Transitions
    pageTransitions: {
      duration: 400,
      easing: "eventifySmooth",
    },
  },

  // Effects Configuration
  effects: {
    // Particle System
    particles: {
      count: 100,
      colors: ["#D4AE2F", "#415A77", "#1B263B", "#F2EFEA"],
      speed: 0.5,
      opacity: 0.6,
      size: 3,
    },

    // Magnetic Buttons
    magnetic: {
      strength: 0.3,
      threshold: 50,
      smoothing: 0.1,
    },

    // Morphing Blobs
    morphing: {
      speed: 2000,
      complexity: 6,
      contrast: 150,
    },

    // Scroll Animations
    scroll: {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
      triggerOnce: true,
    },
  },
} as const

// =====================================================
// INTERNATIONALIZATION CONFIG
// =====================================================

/**
 * i18n configuration for Colombian market
 * Primary: Spanish (Colombia), Secondary: English
 */
export const i18nConfig = {
  // Locale Settings
  defaultLocale: "es-CO",
  locales: ["es-CO", "es", "en"],

  // Fallback Chain
  fallbackLng: {
    "es-CO": ["es", "en"],
    es: ["es-CO", "en"],
    en: ["es-CO"],
  },

  // Namespace Configuration
  namespaces: [
    "common",
    "navigation",
    "services",
    "forms",
    "quotes",
    "equipment",
    "legal",
  ],

  // Regional Settings
  regional: {
    "es-CO": {
      currency: "COP",
      currencyDisplay: "symbol",
      numberFormat: "es-CO",
      dateFormat: "DD/MM/YYYY",
      timeFormat: "24h",
      phoneFormat: "+57 3XX XXX XXXX",
      addressFormat: "street, neighborhood, city, state",
    },
    en: {
      currency: "USD",
      currencyDisplay: "symbol",
      numberFormat: "en-US",
      dateFormat: "MM/DD/YYYY",
      timeFormat: "12h",
      phoneFormat: "+57 3XX XXX XXXX",
      addressFormat: "street, city, state, country",
    },
  },

  // Detection Options
  detection: {
    order: ["cookie", "header", "localStorage", "navigator"],
    caches: ["cookie"],
    lookupCookie: "eventify-locale",
    lookupLocalStorage: "eventify-locale",
  },
} as const

// =====================================================
// FEATURE FLAGS CONFIG
// =====================================================

/**
 * Feature flags for A/B testing and gradual rollouts
 * Environment-aware feature management
 */
export const featureConfig = {
  // Core Features
  advancedQuoteForm: {
    enabled: true,
    rollout: 100,
    description: "Enhanced quote form with real-time pricing calculator",
    environment: ["production", "staging"],
  } as FeatureFlag,

  realTimeChat: {
    enabled: true,
    rollout: 85,
    description: "Live chat support with Crisp integration",
    environment: ["production"],
  } as FeatureFlag,

  aiRecommendations: {
    enabled: false,
    rollout: 0,
    description: "AI-powered event recommendations engine",
    environment: ["staging"],
  } as FeatureFlag,

  virtualTours: {
    enabled: true,
    rollout: 70,
    description: "360° virtual venue and equipment tours",
    environment: ["production", "staging"],
  } as FeatureFlag,

  onlinePayments: {
    enabled: true,
    rollout: 100,
    description: "Integrated payment processing",
    environment: ["production"],
  } as FeatureFlag,

  // Experimental Features
  voiceQuotes: {
    enabled: false,
    rollout: 0,
    description: "Voice-activated quote requests",
    environment: ["development"],
  } as FeatureFlag,

  arVisualization: {
    enabled: false,
    rollout: 0,
    description: "Augmented reality equipment visualization",
    environment: ["development"],
  } as FeatureFlag,

  // Marketing Features
  seasonalPromotions: {
    enabled: true,
    rollout: 100,
    description: "Seasonal discount campaigns",
    environment: ["production", "staging"],
  } as FeatureFlag,

  referralProgram: {
    enabled: false,
    rollout: 0,
    description: "Customer referral rewards program",
    environment: ["staging"],
  } as FeatureFlag,

  loyaltyPoints: {
    enabled: false,
    rollout: 0,
    description: "Customer loyalty points system",
    environment: ["development"],
  } as FeatureFlag,
} as const

// =====================================================
// BUSINESS CONFIG - LEGAL & COMPLIANCE
// =====================================================

/**
 * Legal and business compliance configuration
 * Colombian law and GDPR compliance
 */
export const businessConfig = {
  // Legal Information
  legal: {
    termsOfService: "/legal/terminos-condiciones",
    privacyPolicy: "/legal/politica-privacidad",
    cookiePolicy: "/legal/politica-cookies",
    dataProtection: "/legal/proteccion-datos",
    returnPolicy: "/legal/politica-devoluciones",
    serviceAgreement: "/legal/contrato-servicios",
  },

  // Compliance
  compliance: {
    gdpr: true,
    ccpa: false,
    lgpd: false, // Brazil not applicable
    colombianDataProtection: true,
    iso27001: false,
    iso9001: true,
  },

  // Insurance Information
  insurance: {
    provider: "Seguros Bolívar",
    policyNumber: "POL-2025-EVT-001",
    coverage: "500,000,000 COP",
    liability: "Responsabilidad Civil Empresarial",
    equipment: "Cobertura Equipos Profesionales",
  },

  // Operating Hours
  operatingHours: {
    office: "Lunes a Viernes 8:00 AM - 6:00 PM COT",
    events: "24/7 durante eventos activos",
    emergency: "24/7 para emergencias de eventos",
    weekend: "Sábado 9:00 AM - 2:00 PM COT",
  },

  // Service Areas
  serviceAreas: {
    primary: "Área Metropolitana del Valle de Aburrá",
    secondary: "Antioquia",
    extended: "Colombia (proyectos especiales)",
    international: "Disponible bajo consulta",
  },

  // Payment Terms
  paymentTerms: {
    deposit: "50% anticipo para reservar fecha",
    balance: "50% restante 48 horas antes del evento",
    methods: ["Transferencia bancaria", "PSE", "Tarjeta de crédito"],
    currency: "Pesos Colombianos (COP)",
    taxes: "IVA incluido en todas las cotizaciones",
  },
} as const

// =====================================================
// LEGACY COMPATIBILITY EXPORTS
// =====================================================

// Legacy exports for backward compatibility with existing components
export const brandColors = brandSystem.colors.primary
export const fonts = brandSystem.typography.fonts
export const animations = animationSystem.components

// =====================================================
// DEFAULT EXPORT FOR CONVENIENCE
// =====================================================

// Comprehensive configuration object for easy importing
export default {
  site: siteConfig,
  metadata: metadataConfig,
  api: apiConfig,
  deployment: deploymentConfig,
  performance: performanceConfig,
  security: securityConfig,
  analytics: analyticsConfig,
  brand: brandSystem,
  animation: animationSystem,
  i18n: i18nConfig,
  features: featureConfig,
  business: businessConfig,
} as const
