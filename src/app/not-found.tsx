import Link from "next/link"
import { headers } from "next/headers"
import { Metadata } from "next"
import {
  Search,
  Home,
  Mail,
  Phone,
  MapPin,
  Zap,
  Music,
  Users,
  Headphones,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { BackButton } from "@/components/ui/back-button"
import { MorphingBlob } from "@/components/effects/morphing-blob"
import { ParticleSystem } from "@/components/effects/particle-system"

// Metadata SEO optimizada para página 404
export const metadata: Metadata = {
  title: "404 - Página No Encontrada | Eventify Medellín",
  description:
    "La página que buscas no existe. Descubre nuestros servicios profesionales de eventos en Medellín: audio, staging, logística y equipos especializados.",
  robots: "noindex, nofollow",
  openGraph: {
    title: "404 - Página No Encontrada | Eventify",
    description:
      "Explora nuestros servicios de eventos profesionales en Medellín",
    type: "website",
    locale: "es_CO",
  },
}

interface SuggestionItem {
  title: string
  href: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  category: "servicios" | "nosotros" | "contacto" | "equipos"
}

interface NotFoundAnalytics {
  timestamp: string
  pathname: string
  referrer: string
  userAgent: string
  suggestedPages: string[]
  market: string
  language: string
}

// Sistema de sugerencias inteligentes basado en URL
function analyzeUrlAndGenerateSuggestions(pathname: string): SuggestionItem[] {
  const suggestions: SuggestionItem[] = []
  const pathLower = pathname.toLowerCase()

  // Servicios de Audio
  if (
    pathLower.includes("audio") ||
    pathLower.includes("sonido") ||
    pathLower.includes("sound")
  ) {
    suggestions.push({
      title: "Servicios de Audio Profesional",
      href: "/#servicios",
      description: "Sistemas de sonido de alta calidad para eventos",
      icon: Headphones,
      category: "servicios",
    })
  }

  // Staging y Escenarios
  if (
    pathLower.includes("staging") ||
    pathLower.includes("escenario") ||
    pathLower.includes("stage")
  ) {
    suggestions.push({
      title: "Staging y Escenarios",
      href: "/#servicios",
      description: "Montaje profesional de escenarios y estructuras",
      icon: Zap,
      category: "servicios",
    })
  }

  // Logística y Coordinación
  if (
    pathLower.includes("logistic") ||
    pathLower.includes("coordinacion") ||
    pathLower.includes("planeacion")
  ) {
    suggestions.push({
      title: "Logística de Eventos",
      href: "/#servicios",
      description: "Coordinación completa de eventos profesionales",
      icon: Users,
      category: "servicios",
    })
  }

  // Equipos y Microfonía
  if (
    pathLower.includes("equipo") ||
    pathLower.includes("microfon") ||
    pathLower.includes("equipment")
  ) {
    suggestions.push({
      title: "Equipos Especializados",
      href: "/#equipos",
      description: "Microfonía y equipos de última tecnología",
      icon: Music,
      category: "equipos",
    })
  }

  // Páginas institucionales comunes con errores
  const institutionalMatches = {
    nosotros: {
      title: "Sobre Eventify",
      href: "/#nosotros",
      description: "Conoce nuestra trayectoria y valores",
      icon: Users,
      category: "nosotros" as const,
    },
    acerca: {
      title: "Sobre Eventify",
      href: "/#nosotros",
      description: "Conoce nuestra trayectoria y valores",
      icon: Users,
      category: "nosotros" as const,
    },
    about: {
      title: "Sobre Eventify",
      href: "/#nosotros",
      description: "Conoce nuestra trayectoria y valores",
      icon: Users,
      category: "nosotros" as const,
    },
    contacto: {
      title: "Contactar Eventify",
      href: "/#contacto",
      description: "Cotiza tu evento en Medellín",
      icon: Mail,
      category: "contacto" as const,
    },
    contact: {
      title: "Contactar Eventify",
      href: "/#contacto",
      description: "Cotiza tu evento en Medellín",
      icon: Mail,
      category: "contacto" as const,
    },
    servicio: {
      title: "Nuestros Servicios",
      href: "/#servicios",
      description: "Audio, staging, logística profesional",
      icon: Zap,
      category: "servicios" as const,
    },
    services: {
      title: "Nuestros Servicios",
      href: "/#servicios",
      description: "Audio, staging, logística profesional",
      icon: Zap,
      category: "servicios" as const,
    },
  }

  Object.entries(institutionalMatches).forEach(([key, suggestion]) => {
    if (pathLower.includes(key)) {
      suggestions.push(suggestion)
    }
  })

  // Si no hay sugerencias específicas, agregar navegación principal
  if (suggestions.length === 0) {
    suggestions.push(
      {
        title: "Servicios Profesionales",
        href: "/#servicios",
        description: "Audio, staging y logística para eventos",
        icon: Zap,
        category: "servicios",
      },
      {
        title: "Equipos Especializados",
        href: "/#equipos",
        description: "Tecnología de vanguardia para eventos",
        icon: Music,
        category: "equipos",
      },
      {
        title: "Sobre Eventify",
        href: "/#nosotros",
        description: "Empresa líder en eventos en Medellín",
        icon: Users,
        category: "nosotros",
      }
    )
  }

  return suggestions.slice(0, 4) // Máximo 4 sugerencias
}

// Sistema de telemetría para análisis de patrones 404
function logNotFoundEvent(_analyticsData: NotFoundAnalytics): void {
  // En producción, esto se enviaría a un servicio de analytics
  if (process.env.NODE_ENV === "production") {
    // fetch('/api/analytics/404', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(analyticsData)
    // }).catch(() => {}) // Silent fail para analytics
  }

  // console.log("404 Analytics Event:", _analyticsData) // Disabled in production
}

export default async function NotFound() {
  // Obtener información de headers para análisis
  const headersList = await headers()
  const pathname = headersList.get("x-pathname") || "/unknown"
  const referrer = headersList.get("referer") || "direct"
  const userAgent = headersList.get("user-agent") || "unknown"

  // Generar sugerencias inteligentes
  const suggestions = analyzeUrlAndGenerateSuggestions(pathname)

  // Registrar evento para analytics
  const analyticsData: NotFoundAnalytics = {
    timestamp: new Date().toISOString(),
    pathname,
    referrer,
    userAgent: userAgent.slice(0, 200), // Truncar para privacidad
    suggestedPages: suggestions.map((s) => s.href),
    market: "medellin-colombia",
    language: "es-CO",
  }

  // Ejecutar logging de forma asíncrona
  logNotFoundEvent(analyticsData)

  return (
    <section
      className="from-background via-background/95 to-background/90 relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br"
      aria-label="404 - Página no encontrada - Eventify Medellín"
    >
      {/* Particle System */}
      <ParticleSystem />

      {/* Dynamic Background with Morphing Blobs */}
      <div
        className="from-accent/20 via-accent/10 to-primary/10 absolute inset-0 bg-gradient-to-br"
        aria-hidden="true"
      >
        <MorphingBlob
          className="top-10 left-10 opacity-20"
          color="hsl(var(--primary))"
        />
        <MorphingBlob
          className="right-20 bottom-20 opacity-15"
          color="hsl(var(--accent))"
        />
        <MorphingBlob
          className="top-1/2 left-1/3 opacity-10"
          color="hsl(var(--muted))"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-4 py-24">
        <div className="mx-auto max-w-6xl">
          {/* Brand Header con logo y símbolo de error en la misma fila */}
          <div className="mb-12 text-center">
            {/* Logo y símbolo de error alineados horizontalmente */}
            <div className="mb-8 flex items-center justify-center gap-50">
              {/* Logo Eventify */}
              <div className="group relative h-20 w-20">
                <div className="from-primary to-accent border-primary/40 flex h-20 w-20 items-center justify-center rounded-full border-2 bg-gradient-to-br shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <div className="bg-background relative h-14 w-14 rounded-full shadow-inner">
                    <div className="from-primary to-accent absolute inset-1 rounded-full bg-gradient-to-br">
                      <div className="bg-background absolute inset-1 flex items-center justify-center rounded-full">
                        <div className="bg-primary h-3 w-3 animate-pulse rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Light rays effect */}
                <div className="absolute -inset-3 opacity-30 transition-opacity duration-300 group-hover:opacity-60">
                  <div className="from-primary absolute top-0 left-1/2 h-6 w-0.5 -translate-x-1/2 -translate-y-full transform bg-gradient-to-t to-transparent" />
                  <div className="from-primary absolute bottom-0 left-1/2 h-6 w-0.5 -translate-x-1/2 translate-y-full transform bg-gradient-to-b to-transparent" />
                  <div className="from-primary absolute top-1/2 left-0 h-0.5 w-6 -translate-x-full -translate-y-1/2 transform bg-gradient-to-l to-transparent" />
                  <div className="from-primary absolute top-1/2 right-0 h-0.5 w-6 translate-x-full -translate-y-1/2 transform bg-gradient-to-r to-transparent" />
                </div>
              </div>

              {/* Símbolo de error */}
              <div className="from-destructive/20 to-destructive/10 border-destructive/30 flex h-20 w-20 items-center justify-center rounded-full border-2 bg-gradient-to-br shadow-lg">
                <AlertTriangle className="text-destructive h-10 w-10 animate-pulse" />
              </div>
            </div>

            {/* Número 404 estilizado */}
            <div className="mb-8">
              <h1 className="text-20 font-montserrat text-7xl font-bold select-none md:text-8xl lg:text-9xl">
                404
              </h1>
            </div>
          </div>
          {/* Mensaje principal */}
          {/* Mensaje principal */}
          <div className="mb-12 text-center">
            <h2 className="text-foreground font-montserrat mb-6 text-3xl font-bold md:text-4xl lg:text-5xl">
              ¡Vaya! Esta página se perdió en el camino
            </h2>
            <p className="text-muted-foreground mb-4 text-lg leading-relaxed md:text-xl">
              La página que buscas no existe o ha sido movida, pero no te
              preocupes.
            </p>
            <p className="text-muted-foreground/80 text-base">
              Nuestro equipo de Eventify en Medellín está aquí para ayudarte a
              encontrar exactamente lo que necesitas para tu próximo evento
              inolvidable.
            </p>
          </div>

          {/* Sugerencias inteligentes */}
          {suggestions.length > 0 && (
            <div className="mb-12">
              <h3 className="text-foreground font-montserrat mb-8 flex items-center justify-center text-xl font-semibold">
                <Search className="text-primary mr-3 h-6 w-6" />
                Te recomendamos explorar:
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {suggestions.map((suggestion) => {
                  const IconComponent = suggestion.icon
                  return (
                    <Link
                      key={`${suggestion.href}-${suggestion.title}`}
                      href={suggestion.href}
                      className="group from-card to-card/50 border-border hover:border-primary/30 hover:from-primary/5 hover:to-primary/10 hover:shadow-primary/10 rounded-xl border bg-gradient-to-br p-6 text-left transition-all duration-300 hover:shadow-lg"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="from-primary/20 to-primary/10 group-hover:from-primary/30 group-hover:to-primary/20 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br shadow-sm transition-all duration-300">
                          <IconComponent className="text-primary h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-foreground group-hover:text-primary text-lg font-semibold transition-colors duration-300">
                            {suggestion.title}
                          </h4>
                          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                            {suggestion.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}

          {/* Botones de acción principales */}
          <div className="mb-12">
            <div className="mb-8 flex flex-col justify-center gap-4 sm:flex-row sm:gap-6">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg font-semibold shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <Link href="/">
                  <Home className="mr-3 h-5 w-5" />
                  Ir al Inicio
                </Link>
              </Button>
              <BackButton
                variant="outline"
                size="lg"
                className="border-border text-foreground hover:bg-accent hover:border-accent h-14 px-8 text-lg transition-all duration-300"
                fallbackHref="/"
              />
            </div>

            {/* Enlaces rápidos mejorados */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Link
                href="/#servicios"
                className="from-accent/10 to-accent/5 hover:from-accent/20 hover:to-accent/10 border-accent/20 hover:border-accent/40 group rounded-xl border bg-gradient-to-br p-4 text-center transition-all duration-300"
              >
                <Zap className="text-accent mx-auto mb-2 h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-accent block text-base font-medium">
                  Servicios
                </span>
                <span className="text-muted-foreground mt-1 block text-xs">
                  Audio, staging, logística
                </span>
              </Link>
              <Link
                href="/#equipos"
                className="from-secondary/20 to-secondary/10 hover:from-secondary/30 hover:to-secondary/20 border-secondary/30 hover:border-secondary/50 group rounded-xl border bg-gradient-to-br p-4 text-center transition-all duration-300"
              >
                <Music className="text-secondary-foreground mx-auto mb-2 h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-secondary-foreground block text-base font-medium">
                  Equipos
                </span>
                <span className="text-muted-foreground mt-1 block text-xs">
                  Tecnología de vanguardia
                </span>
              </Link>
              <Link
                href="/#contacto"
                className="from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10 border-primary/20 hover:border-primary/40 group rounded-xl border bg-gradient-to-br p-4 text-center transition-all duration-300"
              >
                <Mail className="text-primary mx-auto mb-2 h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-primary block text-base font-medium">
                  Contacto
                </span>
                <span className="text-muted-foreground mt-1 block text-xs">
                  Cotiza tu evento
                </span>
              </Link>
            </div>
          </div>

          {/* NUEVA SECCIÓN 3: Ayuda Rápida y Navegación */}
          <div className="border-border mb-16 border-t pt-12">
            <h3 className="text-foreground font-montserrat mb-8 text-center text-2xl font-bold">
              Navegación Rápida
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Inicio */}
              <Link
                href="/"
                className="from-background to-card hover:from-card hover:to-background border-border hover:border-primary/30 group rounded-xl border bg-gradient-to-br p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <Home className="text-primary mx-auto mb-3 h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                <h4 className="text-foreground mb-2 text-lg font-semibold">
                  Inicio
                </h4>
                <p className="text-muted-foreground text-sm">
                  Volver a la página principal
                </p>
              </Link>

              {/* Servicios */}
              <Link
                href="/#servicios"
                className="from-background to-card hover:from-card hover:to-background border-border hover:border-accent/30 group rounded-xl border bg-gradient-to-br p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <Zap className="text-accent mx-auto mb-3 h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                <h4 className="text-foreground mb-2 text-lg font-semibold">
                  Servicios
                </h4>
                <p className="text-muted-foreground text-sm">
                  Audio, staging y logística
                </p>
              </Link>

              {/* Equipos */}
              <Link
                href="/#equipos"
                className="from-background to-card hover:from-card hover:to-background border-border hover:border-secondary/30 group rounded-xl border bg-gradient-to-br p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <Headphones className="text-secondary-foreground mx-auto mb-3 h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                <h4 className="text-foreground mb-2 text-lg font-semibold">
                  Equipos
                </h4>
                <p className="text-muted-foreground text-sm">
                  Tecnología profesional
                </p>
              </Link>

              {/* Nosotros */}
              <Link
                href="/#nosotros"
                className="from-background to-card hover:from-card hover:to-background border-border hover:border-muted/30 group rounded-xl border bg-gradient-to-br p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <Users className="text-muted-foreground mx-auto mb-3 h-8 w-8 transition-transform duration-300 group-hover:scale-110" />
                <h4 className="text-foreground mb-2 text-lg font-semibold">
                  Nosotros
                </h4>
                <p className="text-muted-foreground text-sm">
                  Conoce nuestro equipo
                </p>
              </Link>
            </div>
          </div>

          {/* SECCIÓN 4: Información de contacto mejorada */}
          <div className="border-border border-t pt-8">
            <div className="space-y-6">
              <h4 className="text-foreground font-montserrat mb-6 text-center text-xl font-semibold">
                ¿Necesitas ayuda inmediata?
              </h4>

              {/* Información de contacto organizada */}
              <div className="grid grid-cols-1 gap-4 text-base md:grid-cols-3">
                <div className="text-muted-foreground bg-card/50 hover:bg-card/70 flex items-center justify-center space-x-3 rounded-lg p-4 transition-colors duration-300">
                  <Phone className="text-primary h-5 w-5" />
                  <span className="font-medium">+57 (4) 123-4567</span>
                </div>
                <div className="text-muted-foreground bg-card/50 hover:bg-card/70 flex items-center justify-center space-x-3 rounded-lg p-4 transition-colors duration-300">
                  <Mail className="text-primary h-5 w-5" />
                  <span className="font-medium">info@eventify.com.co</span>
                </div>
                <div className="text-muted-foreground bg-card/50 hover:bg-card/70 flex items-center justify-center space-x-3 rounded-lg p-4 transition-colors duration-300">
                  <MapPin className="text-primary h-5 w-5" />
                  <span className="font-medium">Medellín, Colombia</span>
                </div>
              </div>

              {/* Texto del footer organizado */}
              <div className="border-border mt-8 border-t pt-6">
                <div className="mx-auto max-w-4xl text-center">
                  <h5 className="text-foreground font-montserrat mb-3 text-lg font-semibold">
                    Eventify - Eventos Memorables en Medellín
                  </h5>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    Transformamos tus ideas en experiencias inolvidables con
                    tecnología de vanguardia y el compromiso profesional que nos
                    caracteriza en Colombia.
                  </p>
                  <p className="text-muted-foreground/60 text-xs">
                    Líderes en servicios de audio, staging y logística para
                    eventos en Antioquia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
