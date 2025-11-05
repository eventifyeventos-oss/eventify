import { MetadataRoute } from "next"
import { siteConfig } from "@/config/site"

/**
 * Tipos para configuración enterprise del sitemap
 */
interface SitemapEntry {
  url: string
  lastModified: Date
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never"
  priority: number
  alternates?: {
    languages: Record<string, string>
  }
}

interface ContentMetadata {
  path: string
  priority: number
  changeFrequency: SitemapEntry["changeFrequency"]
  lastModified?: Date
  hasInternationalization?: boolean
  businessCritical?: boolean
  description?: string
}

/**
 * Configuración enterprise de contenido del sitio
 * Prioridades basadas en business logic y estrategia SEO
 */
const CONTENT_CONFIG: Record<string, ContentMetadata> = {
  // Página principal - máxima prioridad para landing
  home: {
    path: "",
    priority: 1.0,
    changeFrequency: "yearly",
    businessCritical: true,
    hasInternationalization: true,
    description: "Página principal - máxima visibilidad SEO",
  },

  // Servicios - alta prioridad para conversión
  servicios: {
    path: "servicios",
    priority: 0.9,
    changeFrequency: "monthly",
    businessCritical: true,
    hasInternationalization: true,
    description: "Servicios profesionales - alta conversión",
  },

  // Contacto - muy alta prioridad para lead generation
  contacto: {
    path: "contacto",
    priority: 0.95,
    changeFrequency: "weekly",
    businessCritical: true,
    hasInternationalization: true,
    description: "Contacto - lead generation crítico",
  },

  // Equipos - alta prioridad para showcase
  equipos: {
    path: "equipos",
    priority: 0.8,
    changeFrequency: "monthly",
    businessCritical: true,
    hasInternationalization: true,
    description: "Equipos especializados - showcase tecnológico",
  },

  // Eventos - media-alta prioridad para portfolio
  eventos: {
    path: "eventos",
    priority: 0.75,
    changeFrequency: "weekly",
    hasInternationalization: true,
    description: "Portfolio de eventos - actualización frecuente",
  },

  // Testimonios - media prioridad para credibilidad
  testimonios: {
    path: "testimonios",
    priority: 0.6,
    changeFrequency: "monthly",
    hasInternationalization: true,
    description: "Testimonios - credibilidad y confianza",
  },
} as const

/**
 * Configuración de secciones ancla dentro de la página principal
 * Para mejor indexación de contenido específico
 */
const ANCHOR_SECTIONS: Record<string, ContentMetadata> = {
  servicios_anchor: {
    path: "#servicios",
    priority: 0.7,
    changeFrequency: "monthly",
    description: "Sección servicios en home",
  },
  equipos_anchor: {
    path: "#equipos",
    priority: 0.7,
    changeFrequency: "monthly",
    description: "Sección equipos en home",
  },
  nosotros_anchor: {
    path: "#nosotros",
    priority: 0.65,
    changeFrequency: "monthly",
    description: "Sección sobre nosotros",
  },
  testimonios_anchor: {
    path: "#testimonios",
    priority: 0.6,
    changeFrequency: "monthly",
    description: "Sección testimonios en home",
  },
  contacto_anchor: {
    path: "#contacto",
    priority: 0.8,
    changeFrequency: "weekly",
    description: "Sección contacto en home",
  },
} as const

/**
 * Genera fecha de última modificación inteligente
 * Basada en deployment date con fallbacks apropiados
 */
function generateSmartLastModified(contentType: string, baseDate?: Date): Date {
  const now = new Date()
  const deploymentDate = process.env.VERCEL_DEPLOYMENT_DATE
    ? new Date(process.env.VERCEL_DEPLOYMENT_DATE)
    : baseDate || now

  // Lógica de última modificación basada en tipo de contenido
  switch (contentType) {
    case "home":
      // Home se modifica con deploys de features importantes
      return deploymentDate

    case "contacto":
    case "contacto_anchor":
      // Contacto se actualiza semanalmente (precios, disponibilidad)
      return new Date(
        Math.max(
          deploymentDate.getTime(),
          now.getTime() - 7 * 24 * 60 * 60 * 1000
        )
      )

    case "servicios":
    case "equipos":
    case "servicios_anchor":
    case "equipos_anchor":
      // Servicios y equipos se actualizan mensualmente
      return new Date(
        Math.max(
          deploymentDate.getTime(),
          now.getTime() - 30 * 24 * 60 * 60 * 1000
        )
      )

    case "eventos":
      // Eventos se actualizan frecuentemente (portfolio)
      return new Date(
        Math.max(
          deploymentDate.getTime(),
          now.getTime() - 3 * 24 * 60 * 60 * 1000
        )
      )

    case "testimonios":
    case "testimonios_anchor":
    case "nosotros_anchor":
      // Testimonios y sobre nosotros menos frecuentes
      return new Date(
        Math.max(
          deploymentDate.getTime(),
          now.getTime() - 45 * 24 * 60 * 60 * 1000
        )
      )

    default:
      return deploymentDate
  }
}

/**
 * Genera URLs de internacionalización para el mercado objetivo
 * Español (Colombia) como primario, Inglés para turismo internacional
 */
function generateInternationalAlternates(path: string): Record<string, string> {
  const baseUrl = getBaseUrl()
  const cleanPath = path.startsWith("#")
    ? `/${path}`
    : `/${path}`.replace(/\/+/g, "/").replace(/\/$/, "") || ""

  return {
    "es-CO": `${baseUrl}${cleanPath}`,
    es: `${baseUrl}${cleanPath}`,
    en: `${baseUrl}/en${cleanPath}`,
    "x-default": `${baseUrl}${cleanPath}`, // Español como default para mercado primary
  }
}

/**
 * Obtiene la URL base según el environment
 * Desarrollo vs Producción con fallbacks inteligentes
 */
function getBaseUrl(): string {
  // Prioridad: Variable de entorno -> Config del sitio -> Fallback local
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }

  if (siteConfig.url) {
    return siteConfig.url
  }

  // Fallback para desarrollo
  return process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://eventify.co"
}

/**
 * Construye entrada de sitemap con todas las mejores prácticas enterprise
 */
function buildSitemapEntry(
  contentKey: string,
  config: ContentMetadata,
  baseUrl: string
): SitemapEntry {
  const fullPath = config.path.startsWith("#")
    ? `/${config.path}`
    : `/${config.path}`.replace(/\/+/g, "/").replace(/\/$/, "") || ""

  const entry: SitemapEntry = {
    url: `${baseUrl}${fullPath}`,
    lastModified: generateSmartLastModified(contentKey, config.lastModified),
    changeFrequency: config.changeFrequency,
    priority: config.priority,
  }

  // Agregar internacionalización solo si está habilitada
  if (config.hasInternationalization) {
    entry.alternates = {
      languages: generateInternationalAlternates(config.path),
    }
  }

  return entry
}

/**
 * Genera sitemap enterprise con optimización SEO completa
 *
 * Características enterprise:
 * - Integración con site config
 * - URLs dinámicas por environment
 * - Prioridades business-logic driven
 * - changeFrequency inteligente
 * - lastModified dinámico
 * - Internacionalización es-CO/en
 * - TypeScript strict + JSDoc
 * - Performance optimized
 *
 * @returns {MetadataRoute.Sitemap} Sitemap optimizado para SEO y performance
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl()

  // Development logging removed - sitemap generation is silent in production

  // Construir entradas principales del sitio
  const mainEntries = Object.entries(CONTENT_CONFIG).map(([key, config]) =>
    buildSitemapEntry(key, config, baseUrl)
  )

  // Construir entradas de secciones ancla
  const anchorEntries = Object.entries(ANCHOR_SECTIONS).map(([key, config]) =>
    buildSitemapEntry(key, config, baseUrl)
  )

  // Combinar todas las entradas con orden de prioridad
  const allEntries = [...mainEntries, ...anchorEntries].sort(
    (a, b) => b.priority - a.priority
  ) // Ordenar por prioridad desc

  // Development logging removed - use sitemap.xml directly to view entries

  return allEntries
}

/**
 * Configuración de exportación para optimización
 *
 * Esta función se ejecuta en build time y se cachea automáticamente
 * a menos que use Dynamic APIs o configuración dinámica
 */

// Exportar metadatos para análisis y debugging
export const sitemapMetadata = {
  totalUrls:
    Object.keys(CONTENT_CONFIG).length + Object.keys(ANCHOR_SECTIONS).length,
  lastGenerated: new Date().toISOString(),
  languages: ["es-CO", "es", "en"],
  businessCriticalUrls: Object.values(CONTENT_CONFIG).filter(
    (config) => config.businessCritical
  ).length,
  environment: process.env.NODE_ENV || "production",
  version: "2.0.0-enterprise",
} as const
