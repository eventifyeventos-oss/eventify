/**
 * @fileoverview Enterprise Constants Configuration for Eventify SAS
 * Professional event services for Medellín, Colombia
 * Comprehensive business configuration for Colombian market
 *
 * @author Eventify Team
 * @version 2.0.0
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

// =====================================================
// BRANDED TYPES FOR TYPE SAFETY
// =====================================================

/** Colombian phone number with country code */
export type ColombianPhoneNumber = `+57${string}`

/** Eventify email address */
export type EventifyEmail = `${string}@eventify.co`

/** Colombian NIT number */
export type NITNumber = `${string}-${string}`

/** Event category with business validation */
export type EventCategory =
  | "wedding"
  | "corporate"
  | "concert"
  | "quinceañera"
  | "graduation"
  | "festival"
  | "birthday"
  | "anniversary"
  | "product-launch"
  | "cultural"

/** Price tier for event packages */
export type PriceTier = "basic" | "premium" | "luxury" | "enterprise"

/** Service coverage areas in Colombia */
export type ServiceArea =
  | "medellin-center"
  | "medellin-metro"
  | "antioquia-valley"
  | "antioquia-extended"
  | "national"

/** Professional equipment brands */
export type EquipmentBrand =
  | "JBL"
  | "Meyer-Sound"
  | "Chauvet"
  | "Martin"
  | "Shure"
  | "Sennheiser"
  | "Prolyte"
  | "Global-Truss"

/** Social media platforms */
export type SocialPlatform =
  | "instagram"
  | "facebook"
  | "whatsapp"
  | "linkedin"
  | "youtube"
  | "tiktok"
  | "x"

/** Notification types for system alerts */
export type NotificationType =
  | "booking"
  | "payment"
  | "equipment"
  | "weather"
  | "emergency"
  | "maintenance"
  | "marketing"

/** Colombian timezone */
export type ColombianTimeZone = "America/Bogota"

// =====================================================
// COMPANY INFORMATION
// =====================================================

/**
 * Complete legal and business information for Eventify SAS
 * Registered company in Medellín, Colombia
 */
export const COMPANY_INFO = {
  // Legal Information
  legalName: "Eventify SAS",
  commercialName: "Eventify",
  nit: "901.742.856-3" as NITNumber,
  chamberOfCommerce: "Cámara de Comercio de Medellín para Antioquia",
  businessRegistry: "00-394728-06",

  // Business Details
  foundedYear: 2018,
  industry: "Servicios de Eventos y Entretenimiento",
  businessType: "Sociedad por Acciones Simplificada",

  // Branding
  tagline:
    "Transformamos tus ideas en experiencias inolvidables con tecnología de vanguardia y pasión por la excelencia",
  mission:
    "Crear eventos memorables que superen las expectativas de nuestros clientes, combinando innovación tecnológica, creatividad y servicio excepcional en cada celebración",
  vision:
    "Ser la empresa líder en servicios integrales de eventos en Colombia, reconocida por nuestra excelencia, innovación y compromiso con la satisfacción del cliente",

  // Location & Address
  headquarters: {
    street: "Carrera 43A # 16-58, Oficina 402",
    neighborhood: "El Poblado",
    city: "Medellín",
    state: "Antioquia",
    country: "Colombia",
    postalCode: "050021",
    coordinates: {
      latitude: 6.2088,
      longitude: -75.5642,
    },
  },

  // Operating License
  operatingLicense: "EVENTO-2018-284",
  taxRegime: "Régimen Ordinario",
  economicActivity: "9329 - Otras actividades de esparcimiento y recreación",
} as const

// =====================================================
// CONTACT INFORMATION
// =====================================================

/**
 * Multi-channel contact information for customer communication
 * Available 24/7 for events and emergency support
 */
export const CONTACT_INFO = {
  // Primary Contact
  main: {
    phone: "+57 321 654 0161" as ColombianPhoneNumber,
    email: "eventify.eventos@gmail.com" as EventifyEmail,
    whatsapp: "+57 321 654 0161" as ColombianPhoneNumber,
  },

  // Department-Specific Contacts
  sales: {
    phone: "+57 321 654 0161" as ColombianPhoneNumber,
    email: "eventify.eventos@gmail.com" as EventifyEmail,
    whatsapp: "+57 321 654 0161" as ColombianPhoneNumber,
  },

  support: {
    phone: "+57 321 654 0161" as ColombianPhoneNumber,
    email: "eventify.eventos@gmail.com" as EventifyEmail,
    whatsapp: "+57 321 654 0161" as ColombianPhoneNumber,
  },

  technical: {
    phone: "+57 321 654 0161" as ColombianPhoneNumber,
    email: "eventify.eventos@gmail.com" as EventifyEmail,
    whatsapp: "+57 321 654 0161" as ColombianPhoneNumber,
  },

  // Business Hours
  availability: {
    customer_service: "Lunes a Viernes 8:00 AM - 6:00 PM",
    event_support: "24/7 durante eventos activos",
    emergency: "24/7 para emergencias de eventos",
  },
} as const

// =====================================================
// SOCIAL MEDIA STRATEGY
// =====================================================

/**
 * Complete social media presence and messaging strategy
 * Optimized for Colombian market engagement
 */
export const SOCIAL_MEDIA = {
  instagram: {
    handle: "@eventify_colombia",
    url: "https://instagram.com/eventify_colombia",
    followers_target: 50000,
    content_strategy: "Visual storytelling de eventos premium",
  },

  facebook: {
    handle: "@eventify.colombia",
    url: "https://facebook.com/eventify.colombia",
    followers_target: 30000,
    content_strategy: "Comunidad y testimonios de clientes",
  },

  whatsapp: {
    business: "+57 321 654 0161" as ColombianPhoneNumber,
    catalog_url: "https://wa.me/c/573216540161",
    auto_response:
      "¡Hola! 👋 Gracias por contactar Eventify. Te atenderemos en breve para hacer tu evento inolvidable ✨",
    business_hours: "Lun-Vie 8AM-6PM, Sáb 9AM-2PM",
  },

  youtube: {
    channel: "@EventifyEventos",
    url: "https://youtube.com/@EventifyEventos",
    subscribers_target: 15000,
    content_strategy: "Showreels y behind-the-scenes",
  },

  linkedin: {
    company: "Eventify SAS",
    url: "https://linkedin.com/company/eventify-sas",
    followers_target: 5000,
    content_strategy: "Eventos corporativos y networking",
  },

  tiktok: {
    handle: "@eventify_colombia",
    url: "https://tiktok.com/@eventify_colombia",
    followers_target: 25000,
    content_strategy: "Tendencias y momentos virales de eventos",
  },
} as const

// =====================================================
// SERVICES CATALOG
// =====================================================

/**
 * Complete catalog of professional event services
 * With technical specifications and pricing in COP
 */
export const SERVICES = {
  AUDIO: {
    name: "Sonido Profesional",
    description:
      "Sistemas de audio de alta calidad para eventos de cualquier tamaño",
    equipment: {
      speakers: [
        "JBL SRX Series",
        "Meyer Sound MILO",
        "d&b audiotechnik Y-Series",
      ],
      mixers: [
        "Allen & Heath dLive",
        "Yamaha CL Series",
        "Soundcraft Vi Series",
      ],
      microphones: [
        "Shure SM58/SM57",
        "Sennheiser e935",
        "Audio-Technica 4000 Series",
      ],
    },
    pricing: {
      basic: { from: 800000, description: "Hasta 100 personas" },
      premium: { from: 1500000, description: "100-300 personas" },
      luxury: { from: 3000000, description: "300-1000 personas" },
      enterprise: { from: 5000000, description: "1000+ personas" },
    },
    coverage_range: "50m - 2km",
    setup_time: "2-4 horas",
  },

  STAGING: {
    name: "Tarimas y Escenarios",
    description:
      "Estructuras modulares profesionales para presentaciones y espectáculos",
    equipment: {
      stages: ["Prolyte StageDex", "Global Truss F34", "Eurotruss HD30"],
      roofing: ["Ground Support", "Motor Hoists", "Truss Towers"],
      accessories: ["Skirting", "Steps", "Railings", "LED Panels"],
    },
    pricing: {
      basic: { from: 1200000, description: "Tarima 6x4m" },
      premium: { from: 2500000, description: "Escenario 12x8m con techo" },
      luxury: { from: 5000000, description: "Escenario complejo 20x12m" },
      enterprise: { from: 10000000, description: "Montaje festival" },
    },
    load_capacity: "750kg/m²",
    weather_resistance: "IP65",
  },

  LIGHTING: {
    name: "Iluminación Profesional",
    description: "Sistemas de iluminación LED y efectos especiales",
    equipment: {
      led_lights: [
        "Chauvet DJ COLORado",
        "Martin MAC Encore",
        "Clay Paky Arkaos",
      ],
      moving_heads: ["Robe Robin", "Ayrton Mistral", "GLP impression X4"],
      effects: ["Hazer", "Fog Machine", "Strobe", "Laser Systems"],
    },
    pricing: {
      basic: { from: 600000, description: "Iluminación ambiente básica" },
      premium: { from: 1200000, description: "Show de luces coordinado" },
      luxury: { from: 2500000, description: "Espectáculo lumínico completo" },
      enterprise: { from: 5000000, description: "Producción nivel concierto" },
    },
    control_protocol: "DMX512",
    color_temperature: "2700K-6500K",
  },

  LED_SCREENS: {
    name: "Pantallas LED",
    description: "Pantallas LED 4K/8K para transmisiones y contenido visual",
    equipment: {
      indoor: ["P2.5", "P3", "P4 Indoor Panels"],
      outdoor: ["P5", "P6", "P8 Outdoor Panels"],
      curved: ["Flexible LED Modules", "Cylinder Displays"],
    },
    pricing: {
      basic: { from: 1500000, description: "Pantalla 3x2m P4" },
      premium: { from: 3000000, description: "Pantalla 6x3m P3" },
      luxury: { from: 6000000, description: "Video Wall 12x6m P2.5" },
      enterprise: { from: 12000000, description: "Instalación 360° P2" },
    },
    resolution: "4K/8K",
    brightness: "1000-5000 nits",
  },

  LOGISTICS: {
    name: "Logística Integral",
    description: "Coordinación completa de montaje, operación y desmontaje",
    services: [
      "Planificación y diseño",
      "Transporte especializado",
      "Montaje profesional",
      "Operación durante evento",
      "Desmontaje y limpieza",
      "Seguros y permisos",
    ],
    pricing: {
      basic: { from: 500000, description: "Coordinación básica" },
      premium: { from: 1000000, description: "Gestión completa" },
      luxury: { from: 2000000, description: "Producción ejecutiva" },
      enterprise: { from: 4000000, description: "Director de producción 24/7" },
    },
    team_size: "2-20 técnicos",
    response_time: "< 15 minutos",
  },

  MICROPHONES: {
    name: "Microfonía Avanzada",
    description: "Sistemas inalámbricos y cableados para cualquier aplicación",
    equipment: {
      wireless: [
        "Shure ULXD4",
        "Sennheiser EW 100 G4",
        "Audio-Technica 3000 Series",
      ],
      lavalier: ["DPA d:screet", "Countryman B3", "Sanken COS-11D"],
      headsets: ["Shure SM35", "Audio-Technica PRO 8HEx", "DPA FIDB00"],
    },
    pricing: {
      basic: { from: 300000, description: "2-4 micrófonos inalámbricos" },
      premium: { from: 600000, description: "6-8 canales + monitoring" },
      luxury: { from: 1200000, description: "16+ canales + backup" },
      enterprise: {
        from: 2500000,
        description: "Sistema completo 32+ canales",
      },
    },
    frequency_range: "470-698 MHz",
    transmission_range: "100m línea vista",
  },
} as const

// =====================================================
// EVENT TYPES & SPECIALIZATIONS
// =====================================================

/**
 * Event categories optimized for Colombian market
 * Including cultural events and local celebrations
 */
export const EVENT_TYPES = {
  WEDDINGS: {
    name: "Bodas",
    spanish_name: "Bodas",
    description: "Celebraciones matrimoniales con servicios integrales",
    typical_duration: "8-12 horas",
    guest_range: "50-500 personas",
    peak_seasons: ["Diciembre", "Enero", "Julio"],
    popular_venues: [
      "Club El Campestre",
      "Casa San Carlos",
      "Hacienda Fizebad",
    ],
    average_budget: "15-80 millones COP",
    required_services: ["Audio", "Lighting", "Staging"],
    cultural_elements: ["Hora loca", "Serenata", "Baile tradicional"],
  },

  CORPORATE: {
    name: "Eventos Corporativos",
    spanish_name: "Eventos Corporativos",
    description: "Conferencias, lanzamientos y eventos empresariales",
    typical_duration: "4-8 horas",
    guest_range: "20-2000 personas",
    peak_seasons: ["Marzo", "Octubre", "Noviembre"],
    popular_venues: [
      "Plaza Mayor",
      "Hotel InterContinental",
      "Centro de Convenciones",
    ],
    average_budget: "10-100 millones COP",
    required_services: ["Audio", "LED_SCREENS", "Microphones"],
    business_focus: ["Networking", "Presentaciones", "Team Building"],
  },

  CONCERTS: {
    name: "Conciertos",
    spanish_name: "Conciertos",
    description: "Espectáculos musicales y artísticos",
    typical_duration: "3-6 horas",
    guest_range: "100-50000 personas",
    peak_seasons: ["Junio", "Diciembre"],
    popular_venues: [
      "Atanasio Girardot",
      "Teatro Metropolitano",
      "Parque de la Macarena",
    ],
    average_budget: "20-500 millones COP",
    required_services: ["Audio", "Staging", "Lighting"],
    technical_requirements: ["Power 400A", "Security", "Broadcast Ready"],
  },

  QUINCEAÑERAS: {
    name: "Quinceañeras",
    spanish_name: "Quinceañeras",
    description: "Celebración de los 15 años estilo tradicional colombiano",
    typical_duration: "6-10 horas",
    guest_range: "80-300 personas",
    peak_seasons: ["Todo el año"],
    popular_venues: ["Salones de eventos", "Fincas", "Clubes sociales"],
    average_budget: "8-40 millones COP",
    required_services: ["Audio", "Lighting", "Staging"],
    traditional_elements: ["Vals", "Cambio de zapatos", "Brindis", "Hora loca"],
  },

  FESTIVALS: {
    name: "Festivales",
    spanish_name: "Festivales",
    description: "Eventos culturales y festivales municipales",
    typical_duration: "1-7 días",
    guest_range: "500-100000 personas",
    peak_seasons: ["Agosto", "Diciembre"],
    popular_events: ["Feria de las Flores", "Festival de Tango", "Alumbrados"],
    average_budget: "50-2000 millones COP",
    required_services: ["Audio", "Staging", "Lighting", "LED_SCREENS"],
    special_requirements: ["Weatherproof", "Multi-stage", "Live Broadcast"],
  },

  GRADUATIONS: {
    name: "Graduaciones",
    spanish_name: "Graduaciones",
    description: "Ceremonias de grado universitarias y escolares",
    typical_duration: "3-5 horas",
    guest_range: "100-2000 personas",
    peak_seasons: ["Junio", "Noviembre"],
    popular_venues: ["Universidades", "Teatros", "Centros de convenciones"],
    average_budget: "5-30 millones COP",
    required_services: ["Audio", "LED_SCREENS", "Microphones"],
    ceremony_elements: ["Himno nacional", "Discursos", "Entrega diplomas"],
  },
} as const

// =====================================================
// PRICING STRUCTURE
// =====================================================

/**
 * Comprehensive pricing matrix in Colombian Pesos (COP)
 * Updated for 2025 market rates
 */
export const PRICING = {
  // Service Multipliers
  MULTIPLIERS: {
    weekend: 1.3, // 30% extra for weekends
    holiday: 1.5, // 50% extra for holidays
    peak_season: 1.4, // 40% extra for peak seasons
    same_day: 2.0, // 100% extra for same-day booking
    corporate: 1.2, // 20% extra for corporate events
    international: 1.6, // 60% extra for international clients
  },

  // Equipment Daily Rates (COP)
  EQUIPMENT_DAILY: {
    speakers_basic: 150000,
    speakers_premium: 300000,
    mixer_digital: 200000,
    microphone_wireless: 80000,
    stage_module_2x1: 120000,
    led_panel_p3: 180000,
    moving_head: 150000,
    truss_meter: 25000,
  },

  // Labor Costs (COP per hour)
  LABOR_HOURLY: {
    sound_engineer: 80000,
    lighting_technician: 70000,
    stage_manager: 90000,
    general_technician: 50000,
    project_coordinator: 120000,
    security_personnel: 35000,
  },

  // Transportation (COP)
  TRANSPORTATION: {
    medellin_metro: 50000, // Free within metro area
    antioquia_valley: 150000, // Valle de Aburrá
    antioquia_extended: 300000, // Rest of Antioquia
    national: 800000, // Outside Antioquia
  },

  // Package Deals (COP)
  PACKAGES: {
    wedding_basic: 8500000, // Basic wedding package
    wedding_premium: 18000000, // Premium wedding package
    wedding_luxury: 35000000, // Luxury wedding package
    corporate_half_day: 4500000, // Corporate half-day
    corporate_full_day: 8500000, // Corporate full-day
    concert_small: 12000000, // Small concert (< 1000 people)
    concert_medium: 25000000, // Medium concert (1000-5000 people)
    concert_large: 60000000, // Large concert (5000+ people)
  },
} as const

// =====================================================
// TECHNICAL CONFIGURATION
// =====================================================

/**
 * Technical settings for APIs, integrations, and performance
 */
export const TECHNICAL_CONFIG = {
  // API Configuration
  API: {
    base_url: process.env.NEXT_PUBLIC_API_URL || "https://api.eventify.co",
    version: "v2",
    timeout: 10000,
    retry_attempts: 3,
    rate_limit: 100, // requests per minute
    cache_duration: 300000, // 5 minutes in ms
  },

  // Performance Settings
  PERFORMANCE: {
    image_quality: 85,
    lazy_loading_threshold: 200,
    intersection_threshold: 0.1,
    debounce_delay: 300,
    animation_duration: 400,
    scroll_behavior: "smooth" as const,
  },

  // Form Validation
  VALIDATION: {
    min_password_length: 8,
    max_file_size: 10485760, // 10MB in bytes
    allowed_image_types: ["image/jpeg", "image/png", "image/webp"],
    phone_pattern: /^\+57\s?3\d{2}\s?\d{3}\s?\d{4}$/,
    email_pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    name_pattern: /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]{2,50}$/,
  },

  // Third-party Integrations
  INTEGRATIONS: {
    google_analytics: process.env.NEXT_PUBLIC_GA_ID || "GA-XXXXX",
    google_maps: process.env.NEXT_PUBLIC_MAPS_KEY || "",
    whatsapp_business: process.env.NEXT_PUBLIC_WHATSAPP_TOKEN || "",
    facebook_pixel: process.env.NEXT_PUBLIC_FB_PIXEL || "",
    hotjar: process.env.NEXT_PUBLIC_HOTJAR_ID || "",
    crisp_chat: process.env.NEXT_PUBLIC_CRISP_ID || "",
  },
} as const

// =====================================================
// UI/UX CONFIGURATION
// =====================================================

/**
 * Complete design system configuration
 * Aligned with Eventify brand guidelines
 */
export const UI_CONFIG = {
  // Color Palette (Eventify Brand Colors)
  COLORS: {
    primary: {
      night: "#0A0A0A", // Main brand black
      yinmn_blue: "#415A77", // Professional blue
      oxford_blue: "#1B263B", // Dark blue
      gold: "#D4AE2F", // Signature gold
      isabelline: "#F2EFEA", // Light cream
    },

    functional: {
      success: "#10B981",
      warning: "#F59E0B",
      error: "#EF4444",
      info: "#3B82F6",
    },

    gradients: {
      hero: "linear-gradient(135deg, #415A77 0%, #1B263B 100%)",
      gold: "linear-gradient(135deg, #D4AE2F 0%, #B8941F 100%)",
      dark: "linear-gradient(135deg, #0A0A0A 0%, #1B263B 100%)",
    },
  },

  // Typography Scale
  TYPOGRAPHY: {
    font_families: {
      primary: "var(--font-montserrat), 'Segoe UI', system-ui, sans-serif",
      secondary: "var(--font-inter), 'Segoe UI', system-ui, sans-serif",
    },

    font_sizes: {
      xs: "0.75rem", // 12px
      sm: "0.875rem", // 14px
      base: "1rem", // 16px
      lg: "1.125rem", // 18px
      xl: "1.25rem", // 20px
      "2xl": "1.5rem", // 24px
      "3xl": "1.875rem", // 30px
      "4xl": "2.25rem", // 36px
      "5xl": "3rem", // 48px
    },

    font_weights: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
  },

  // Spacing System (Tailwind compatible)
  SPACING: {
    0: "0",
    1: "0.25rem", // 4px
    2: "0.5rem", // 8px
    3: "0.75rem", // 12px
    4: "1rem", // 16px
    5: "1.25rem", // 20px
    6: "1.5rem", // 24px
    8: "2rem", // 32px
    10: "2.5rem", // 40px
    12: "3rem", // 48px
    16: "4rem", // 64px
    20: "5rem", // 80px
    24: "6rem", // 96px
    32: "8rem", // 128px
  },

  // Responsive Breakpoints
  BREAKPOINTS: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  // Z-Index Scale
  Z_INDEX: {
    modal: 1000,
    dropdown: 900,
    sticky: 800,
    tooltip: 700,
    header: 600,
    overlay: 500,
  },

  // Animation Presets
  ANIMATIONS: {
    transition_duration: {
      fast: "150ms",
      normal: "300ms",
      slow: "500ms",
    },

    easing: {
      linear: "linear",
      ease_in: "cubic-bezier(0.4, 0, 1, 1)",
      ease_out: "cubic-bezier(0, 0, 0.2, 1)",
      ease_in_out: "cubic-bezier(0.4, 0, 0.2, 1)",
    },
  },
} as const

// =====================================================
// VALIDATION RULES
// =====================================================

/**
 * Form validation rules specific to Colombian market
 * Including local number formats and business rules
 */
export const VALIDATION_RULES = {
  // Phone Numbers (Colombian format)
  PHONE: {
    mobile_pattern: /^\+57\s?3\d{2}\s?\d{3}\s?\d{4}$/,
    landline_pattern: /^\+57\s?[24]\d{6,7}$/,
    error_message: "Ingrese un número válido (+57 3XX XXX XXXX)",
  },

  // Email Validation
  EMAIL: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    error_message: "Ingrese un correo electrónico válido",
  },

  // Names (Spanish characters support)
  NAME: {
    pattern: /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]{2,50}$/,
    min_length: 2,
    max_length: 50,
    error_message: "Nombre debe tener entre 2 y 50 caracteres",
  },

  // Colombian ID (Cédula)
  CEDULA: {
    pattern: /^\d{6,10}$/,
    min_length: 6,
    max_length: 10,
    error_message: "Cédula debe tener entre 6 y 10 dígitos",
  },

  // Event Dates
  EVENT_DATE: {
    min_advance_days: 7, // Minimum 7 days in advance
    max_advance_days: 730, // Maximum 2 years in advance
    blackout_dates: ["2025-12-25", "2025-01-01"], // No events on these dates
    error_message: "Fecha debe ser entre 7 días y 2 años desde hoy",
  },

  // Budget Ranges (COP)
  BUDGET: {
    minimum: 2000000, // 2 million COP minimum
    maximum: 1000000000, // 1 billion COP maximum
    currency: "COP",
    error_message:
      "Presupuesto debe estar entre $2,000,000 y $1,000,000,000 COP",
  },
} as const

// =====================================================
// FEATURE FLAGS
// =====================================================

/**
 * Feature flags for A/B testing and gradual rollouts
 * Environment-aware feature management
 */
export const FEATURE_FLAGS = {
  // New Features
  ADVANCED_QUOTE_FORM: {
    enabled: true,
    rollout_percentage: 100,
    description: "Enhanced quote form with real-time pricing",
  },

  REAL_TIME_CHAT: {
    enabled: true,
    rollout_percentage: 80,
    description: "Live chat support integration",
  },

  AI_RECOMMENDATIONS: {
    enabled: false,
    rollout_percentage: 0,
    description: "AI-powered event recommendations",
  },

  VIRTUAL_TOURS: {
    enabled: true,
    rollout_percentage: 60,
    description: "360° virtual venue tours",
  },

  PAYMENT_GATEWAY: {
    enabled: true,
    rollout_percentage: 100,
    description: "Online payment processing",
  },

  INVENTORY_TRACKING: {
    enabled: true,
    rollout_percentage: 100,
    description: "Real-time equipment inventory",
  },

  SEASONAL_PROMOTIONS: {
    enabled: true,
    rollout_percentage: 100,
    description: "Seasonal discount campaigns",
  },

  MOBILE_APP_PROMO: {
    enabled: false,
    rollout_percentage: 0,
    description: "Mobile app download promotion",
  },
} as const

// =====================================================
// BUSINESS SCHEDULE
// =====================================================

/**
 * Operating hours and business calendar
 * Timezone: America/Bogota (Colombia Standard Time)
 */
export const BUSINESS_SCHEDULE = {
  // Regular Business Hours
  OFFICE_HOURS: {
    monday: {
      open: "08:00",
      close: "18:00",
      timezone: "America/Bogota" as ColombianTimeZone,
    },
    tuesday: {
      open: "08:00",
      close: "18:00",
      timezone: "America/Bogota" as ColombianTimeZone,
    },
    wednesday: {
      open: "08:00",
      close: "18:00",
      timezone: "America/Bogota" as ColombianTimeZone,
    },
    thursday: {
      open: "08:00",
      close: "18:00",
      timezone: "America/Bogota" as ColombianTimeZone,
    },
    friday: {
      open: "08:00",
      close: "18:00",
      timezone: "America/Bogota" as ColombianTimeZone,
    },
    saturday: {
      open: "09:00",
      close: "14:00",
      timezone: "America/Bogota" as ColombianTimeZone,
    },
    sunday: {
      open: "closed",
      close: "closed",
      timezone: "America/Bogota" as ColombianTimeZone,
    },
  },

  // Event Support (24/7 during active events)
  EVENT_SUPPORT: {
    availability: "24/7 durante eventos activos",
    emergency_contact: "+57 304 123 4570" as ColombianPhoneNumber,
    response_time: "< 15 minutos",
  },

  // Colombian Holidays 2025 (No events scheduled)
  HOLIDAYS_2025: [
    "2025-01-01", // Año Nuevo
    "2025-01-06", // Reyes Magos
    "2025-03-24", // San José
    "2025-04-17", // Jueves Santo
    "2025-04-18", // Viernes Santo
    "2025-05-01", // Día del Trabajo
    "2025-05-19", // Ascensión
    "2025-06-09", // Corpus Christi
    "2025-06-16", // Sagrado Corazón
    "2025-07-20", // Independencia
    "2025-08-07", // Batalla de Boyacá
    "2025-08-18", // Asunción
    "2025-10-13", // Día de la Raza
    "2025-11-03", // Todos los Santos
    "2025-11-17", // Independencia de Cartagena
    "2025-12-08", // Inmaculada Concepción
    "2025-12-25", // Navidad
  ],

  // Peak Seasons (Higher demand and pricing)
  PEAK_SEASONS: [
    {
      name: "Temporada Navideña",
      start: "2025-12-01",
      end: "2025-12-31",
      multiplier: 1.5,
    },
    {
      name: "Temporada Enero",
      start: "2025-01-15",
      end: "2025-01-31",
      multiplier: 1.3,
    },
    {
      name: "Feria de las Flores",
      start: "2025-08-01",
      end: "2025-08-15",
      multiplier: 1.4,
    },
    {
      name: "Temporada Graduaciones",
      start: "2025-06-01",
      end: "2025-06-30",
      multiplier: 1.2,
    },
    {
      name: "Temporada Graduaciones 2",
      start: "2025-11-01",
      end: "2025-11-30",
      multiplier: 1.2,
    },
  ],
} as const

// =====================================================
// SERVICE AREAS & COVERAGE
// =====================================================

/**
 * Geographic coverage areas for event services
 * Pricing varies by distance from Medellín headquarters
 */
export const SERVICE_AREAS = {
  // Free delivery zone
  MEDELLIN_METRO: {
    name: "Área Metropolitana",
    municipalities: [
      "Medellín",
      "Bello",
      "Itagüí",
      "Envigado",
      "Sabaneta",
      "La Estrella",
      "Caldas",
      "Copacabana",
      "Girardota",
      "Barbosa",
    ],
    delivery_fee: 0,
    setup_time: "2-4 horas",
    coverage_radius: "25 km",
  },

  // Standard delivery zone
  ANTIOQUIA_VALLEY: {
    name: "Valle de Aburrá Extendido",
    municipalities: [
      "Rionegro",
      "La Ceja",
      "El Retiro",
      "Guarne",
      "San Antonio de Prado",
      "San Cristóbal",
      "Belmira",
      "Entrerríos",
      "San Pedro",
      "San Vicente",
    ],
    delivery_fee: 150000,
    setup_time: "3-5 horas",
    coverage_radius: "60 km",
  },

  // Extended delivery zone
  ANTIOQUIA_EXTENDED: {
    name: "Antioquia",
    regions: [
      "Oriente Antioqueño",
      "Norte",
      "Occidente",
      "Suroeste",
      "Bajo Cauca",
      "Magdalena Medio",
      "Urabá",
    ],
    delivery_fee: 300000,
    minimum_event_value: 10000000, // 10M COP minimum
    setup_time: "4-8 horas",
    advance_booking: "15 días mínimo",
  },

  // National coverage (special projects)
  NATIONAL: {
    name: "Nacional",
    coverage: "Todo Colombia",
    delivery_fee: 800000,
    minimum_event_value: 50000000, // 50M COP minimum
    setup_time: "1-3 días",
    advance_booking: "30 días mínimo",
    requires_quote: true,
  },
} as const

// =====================================================
// EQUIPMENT CATALOG
// =====================================================

/**
 * Detailed technical specifications for rental equipment
 * Professional-grade audio, lighting, and staging gear
 */
export const EQUIPMENT_CATALOG = {
  AUDIO: {
    speakers: {
      "JBL SRX835P": {
        type: "Active 3-Way Speaker",
        power: "2000W",
        frequency_range: "40Hz - 20kHz",
        max_spl: "135dB",
        daily_rate: 280000,
        brand: "JBL" as EquipmentBrand,
      },
      "Meyer Sound MILO": {
        type: "Line Array Element",
        power: "1400W",
        frequency_range: "42Hz - 18kHz",
        max_spl: "142dB",
        daily_rate: 450000,
        brand: "Meyer-Sound" as EquipmentBrand,
      },
    },

    mixers: {
      "Allen Heath dLive S7000": {
        type: "Digital Mixing Surface",
        channels: "144 Input Channels",
        processing: "96kHz XCVI Processing",
        outputs: "36 Mix Outputs",
        daily_rate: 850000,
        brand: "Allen-Heath" as EquipmentBrand,
      },
    },
  },

  LIGHTING: {
    moving_heads: {
      "Martin MAC Encore Performance": {
        type: "LED Moving Head",
        led_engine: "440W LED",
        color_system: "CMY + CTO",
        zoom_range: "4° - 50°",
        daily_rate: 320000,
        brand: "Martin" as EquipmentBrand,
      },

      "Chauvet Rogue R3 Spot": {
        type: "Moving Head Spot",
        led_engine: "300W LED",
        beam_angle: "13° - 37°",
        color_wheel: "7 colors + white",
        daily_rate: 180000,
        brand: "Chauvet" as EquipmentBrand,
      },
    },
  },

  STAGING: {
    platforms: {
      "Prolyte StageDex 2x1m": {
        type: "Modular Stage Platform",
        dimensions: "2m x 1m x 0.4m",
        load_capacity: "750kg/m²",
        surface: "Anti-slip Phenolic",
        daily_rate: 120000,
        brand: "Prolyte" as EquipmentBrand,
      },
    },

    truss: {
      "Global Truss F34 Square": {
        type: "Aluminum Truss",
        dimensions: "290mm x 290mm",
        length: "3m sections",
        load_capacity: "750kg",
        daily_rate: 75000,
        brand: "Global-Truss" as EquipmentBrand,
      },
    },
  },
} as const

// =====================================================
// EMERGENCY CONTACTS
// =====================================================

/**
 * 24/7 Emergency contacts and crisis management
 * For event emergencies and technical support
 */
export const EMERGENCY_CONTACTS = {
  // Internal Emergency Team
  EVENTIFY_EMERGENCY: {
    coordinator_24_7: "+57 304 123 4570" as ColombianPhoneNumber,
    technical_support: "+57 304 123 4571" as ColombianPhoneNumber,
    management: "+57 304 123 4572" as ColombianPhoneNumber,
    email: "emergencia@eventify.co" as EventifyEmail,
  },

  // External Emergency Services
  EXTERNAL_SERVICES: {
    police: "123",
    fire_department: "119",
    medical_emergency: "125",
    civil_defense: "144",
    gas_emergency: "164",
  },

  // Insurance Information
  INSURANCE: {
    provider: "Seguros Bolívar",
    policy_number: "POL-2025-EVT-001",
    coverage_amount: "500,000,000 COP",
    contact: "+57 1 426 0000",
    emergency_claims: "018000 051 051",
  },

  // Weather Monitoring
  WEATHER: {
    ideam_alerts: "https://www.ideam.gov.co/alerta",
    emergency_plan: "Protocolo de contingencia climática disponible",
    backup_venues: [
      "Centro de Convenciones Plaza Mayor",
      "Hotel InterContinental",
    ],
  },
} as const

// =====================================================
// NAVIGATION STRUCTURE
// =====================================================

/**
 * Website navigation and URL structure
 */
export const NAVIGATION = {
  HOME: "/",
  SERVICES: "#servicios",
  ABOUT: "#nosotros",
  EQUIPMENT: "#equipos",
  TESTIMONIALS: "#testimonios",
  CONTACT: "#contacto",
  QUOTE: "/cotizacion",
  PORTFOLIO: "/portafolio",
  BLOG: "/blog",
} as const

// =====================================================
// SEO CONFIGURATION
// =====================================================

/**
 * Advanced SEO configuration for Colombian market
 * Optimized for Google Colombia and local search
 */
export const SEO = {
  // Basic SEO
  SITE_NAME: "Eventify - Eventos Medellín",
  SITE_DESCRIPTION:
    "Eventify es la empresa líder en planificación y ejecución de eventos en Medellín y Antioquia. Ofrecemos sonido profesional, tarimas, iluminación, pantallas LED, microfonía y logística integral para bodas, eventos corporativos, conciertos y más.",
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://eventify.co",
  THEME_COLOR: "#D4AE2F",

  // Keywords Strategy
  PRIMARY_KEYWORDS: [
    "eventos medellín",
    "sonido profesional medellín",
    "alquiler equipos eventos",
    "tarimas medellín",
    "iluminación eventos",
    "bodas medellín",
    "eventos corporativos",
  ],

  SECONDARY_KEYWORDS: [
    "pantallas led medellín",
    "microfonía eventos",
    "logística eventos",
    "conciertos medellín",
    "quinceañeras",
    "graduaciones",
    "fiestas empresariales",
  ],

  // Page-specific Meta Descriptions
  META_DESCRIPTIONS: {
    home: "Servicios profesionales de eventos en Medellín. Sonido, iluminación, tarimas y pantallas LED. Transformamos tus ideas en experiencias inolvidables ✨",
    services:
      "Catálogo completo de servicios para eventos: audio JBL, iluminación LED, tarimas modulares y pantallas 4K. Cotización gratuita en Medellín",
    contact:
      "Contacta Eventify Colombia. WhatsApp +57 321 654 0161. El Poblado, Medellín. Cotización gratuita para tu evento soñado",
    about:
      "Conoce Eventify: 3 años transformando eventos en Medellín. Equipo profesional, tecnología de vanguardia y servicio 24/7",
  },

  // Open Graph Configuration
  OPEN_GRAPH: {
    type: "website",
    locale: "es_CO",
    site_name: "Eventify",
    images: {
      default: "/images/og-default.jpg",
      home: "/images/og-home.jpg",
      services: "/images/og-services.jpg",
    },
  },

  // Structured Data (Schema.org)
  STRUCTURED_DATA: {
    organization: {
      "@context": "https://schema.org",
      "@type": "EventPlanner",
      name: "Eventify SAS",
      alternateName: "Eventify",
      url: "https://eventify.co",
      logo: "https://eventify.co/images/logo.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Carrera 43A # 20-125",
        addressLocality: "Medellín",
        addressRegion: "Antioquia",
        postalCode: "050021",
        addressCountry: "CO",
      },
      telephone: "+57-321-654-0161",
      email: "eventify.eventos@gmail.com",
      foundingDate: "2020",
      slogan: "Transformamos tus ideas en experiencias inolvidables",
    },
  },
} as const

// =====================================================
// EXPORTS
// =====================================================

// Default export with all constants for convenience
export default {
  COMPANY_INFO,
  CONTACT_INFO,
  SOCIAL_MEDIA,
  SERVICES,
  EVENT_TYPES,
  PRICING,
  TECHNICAL_CONFIG,
  UI_CONFIG,
  VALIDATION_RULES,
  FEATURE_FLAGS,
  BUSINESS_SCHEDULE,
  SERVICE_AREAS,
  EQUIPMENT_CATALOG,
  EMERGENCY_CONTACTS,
  NAVIGATION,
  SEO,
} as const
