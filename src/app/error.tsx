"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { MorphingBlob } from "@/components/effects/morphing-blob"
import { ParticleSystem } from "@/components/effects/particle-system"
import {
  AlertTriangle,
  Home,
  RefreshCw,
  Mail,
  Wifi,
  Server,
  Code,
  Shield,
  Clock,
  Zap,
} from "lucide-react"

interface ErrorInfo {
  category: "network" | "client" | "server" | "unknown"
  severity: "low" | "medium" | "high" | "critical"
  userMessage: string
  technicalMessage: string
  suggestions: string[]
  icon: React.ComponentType<{ className?: string }>
  color: string
}

function categorizeError(error: Error & { digest?: string }): ErrorInfo {
  const message = error.message.toLowerCase()
  const digest = error.digest || ""

  // Network-related errors
  if (
    message.includes("fetch") ||
    message.includes("network") ||
    message.includes("connection")
  ) {
    return {
      category: "network",
      severity: "medium",
      userMessage: "Parece que hay un problema de conexión.",
      technicalMessage: "Error de conectividad de red detectado",
      suggestions: [
        "Verifica tu conexión a internet",
        "Intenta recargar la página",
        "Espera unos momentos y vuelve a intentar",
      ],
      icon: Wifi,
      color: "text-blue-500",
    }
  }

  // Client-side errors
  if (
    message.includes("chunk") ||
    message.includes("module") ||
    digest.includes("CLIENT")
  ) {
    return {
      category: "client",
      severity: "medium",
      userMessage: "Error en la carga de la aplicación.",
      technicalMessage: "Error de cliente detectado",
      suggestions: [
        "Refresca la página (Ctrl+F5)",
        "Limpia la caché del navegador",
        "Intenta en modo incógnito",
      ],
      icon: Code,
      color: "text-orange-500",
    }
  }

  // Server-side errors
  if (
    digest.includes("SERVER") ||
    message.includes("500") ||
    message.includes("server")
  ) {
    return {
      category: "server",
      severity: "high",
      userMessage: "Error interno del servidor.",
      technicalMessage: "Error de servidor detectado",
      suggestions: [
        "Espera unos minutos y vuelve a intentar",
        "Contacta nuestro soporte",
        "Verifica el estado del servicio",
      ],
      icon: Server,
      color: "text-red-500",
    }
  }

  // Fallback for unknown errors
  return {
    category: "unknown",
    severity: "medium",
    userMessage: "Ocurrió un error inesperado en la aplicación.",
    technicalMessage: "Error no categorizado detectado",
    suggestions: [
      "Intenta recargar la página",
      "Regresa a la página principal",
      "Contáctanos si el problema continúa",
    ],
    icon: AlertTriangle,
    color: "text-yellow-500",
  }
}

function logErrorToService(
  error: Error & { digest?: string },
  errorInfo: ErrorInfo
) {
  const errorData = {
    timestamp: new Date().toISOString(),
    error: {
      message: error.message,
      stack: error.stack,
      digest: error.digest,
      name: error.name,
    },
    categorization: errorInfo,
    userAgent:
      typeof window !== "undefined" ? window.navigator.userAgent : "unknown",
    url: typeof window !== "undefined" ? window.location.href : "unknown",
    referrer: typeof document !== "undefined" ? document.referrer : "unknown",
    timestamp_local: new Date().toLocaleString("es-CO", {
      timeZone: "America/Bogota",
    }),
  }

  // In production, this would send to your error monitoring service
  if (process.env.NODE_ENV === "production") {
    // Example: Send to error monitoring
    // fetch('/api/errors', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(errorData)
    // }).catch(() => {})
  }

  console.error("Error boundary triggered:", errorData)
}

export default function ErrorPage({
  error,
  reset,
}: {
  readonly error: Error & { digest?: string }
  readonly reset: () => void
}) {
  const [errorInfo] = useState<ErrorInfo>(() => categorizeError(error))
  const [isRetrying, setIsRetrying] = useState(false)

  useEffect(() => {
    logErrorToService(error, errorInfo)
  }, [error, errorInfo])

  const handleRetry = async () => {
    setIsRetrying(true)
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Brief delay for UX
    try {
      reset()
    } catch (resetError) {
      console.error("Reset failed:", resetError)
      // If reset fails, try reloading the page
      if (typeof window !== "undefined") {
        window.location.reload()
      }
    } finally {
      setIsRetrying(false)
    }
  }

  const handleGoHome = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/"
    }
  }

  const handleContactSupport = () => {
    const subject = encodeURIComponent(
      "Error en Eventify - Solicitud de Soporte"
    )
    const body = encodeURIComponent(
      `Hola equipo de soporte de Eventify,\n\n` +
        `He experimentado un error en la aplicación:\n\n` +
        `Hora del error: ${new Date().toLocaleString("es-CO")}\n` +
        `Tipo: ${errorInfo.category}\n` +
        `Mensaje: ${error.message}\n` +
        `ID del error: ${error.digest || "No disponible"}\n` +
        `Navegador: ${typeof navigator !== "undefined" ? navigator.userAgent : "Desconocido"}\n` +
        `Página: ${typeof window !== "undefined" ? window.location.href : "Desconocida"}\n\n` +
        `Por favor ayúdenme a resolver este problema.\n\n` +
        `Gracias.`
    )

    if (typeof window !== "undefined") {
      window.open(`mailto:soporte@eventify.com?subject=${subject}&body=${body}`)
    }
  }

  const IconComponent = errorInfo.icon

  return (
    <div
      className="from-background via-background/95 to-background/90 relative min-h-screen bg-gradient-to-br"
      style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, hsl(var(--primary) / 0.1) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, hsl(var(--accent) / 0.1) 0%, transparent 50%)
        `,
      }}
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
        <div className="mx-auto max-w-4xl">
          {/* Brand Header con logo y símbolo de error */}
          <div className="mb-12 text-center">
            <div className="mb-8 flex items-center justify-center gap-8">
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
              </div>

              {/* Símbolo de error con color dinámico */}
              <div className={`relative h-16 w-16 ${errorInfo.color}`}>
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 shadow-lg">
                  <div className="flex h-full w-full items-center justify-center">
                    <IconComponent className="h-8 w-8 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            <h1 className="font-playful text-foreground mb-6 text-4xl leading-tight font-bold md:text-6xl">
              ¡Algo salió mal!
            </h1>
            <p className="text-muted-foreground mx-auto max-w text-lg leading-relaxed md:text-xl">
              {errorInfo.userMessage}
            </p>
          </div>

          {/* Error Details Card */}
          <div className="bg-card/60 border-border mb-12 rounded-2xl border p-8 backdrop-blur-sm">
            <div className="mb-6 flex items-center gap-3">
              <Shield className="text-primary h-6 w-6" />
              <h2 className="text-foreground text-xl font-semibold">
                Detalles del Error
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-muted-foreground text-sm font-medium">
                  Categoría:
                </span>
                <span className={`ml-2 text-sm font-medium ${errorInfo.color}`}>
                  {errorInfo.category.toUpperCase()}
                </span>
              </div>

              <div>
                <span className="text-muted-foreground text-sm font-medium">
                  Severidad:
                </span>
                <span className="text-foreground ml-2 text-sm font-medium">
                  {errorInfo.severity.toUpperCase()}
                </span>
              </div>

              {error.digest && (
                <div>
                  <span className="text-muted-foreground text-sm font-medium">
                    ID:
                  </span>
                  <code className="bg-muted text-foreground ml-2 rounded px-2 py-1 font-mono text-xs">
                    {error.digest}
                  </code>
                </div>
              )}
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-card/60 border-border mb-12 rounded-2xl border p-8 backdrop-blur-sm">
            <div className="mb-6 flex items-center gap-3">
              <Clock className="text-accent h-6 w-6" />
              <h2 className="text-foreground text-xl font-semibold">
                Soluciones Sugeridas
              </h2>
            </div>

            <ul className="space-y-3">
              {errorInfo.suggestions.map((suggestion) => (
                <li key={suggestion} className="flex items-start gap-3">
                  <div className="bg-primary/20 mt-1 h-2 w-2 rounded-full" />
                  <span className="text-muted-foreground text-sm">
                    {suggestion}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              onClick={handleRetry}
              disabled={isRetrying}
              size="lg"
              className="from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 w-full bg-gradient-to-r text-white shadow-lg transition-all duration-300 hover:shadow-xl sm:w-auto"
            >
              <RefreshCw
                className={`mr-2 h-5 w-5 ${isRetrying ? "animate-spin" : ""}`}
              />
              {isRetrying ? "Reintentando..." : "Reintentar"}
            </Button>

            <Button
              onClick={handleGoHome}
              variant="outline"
              size="lg"
              className="border-border hover:bg-accent/10 w-full transition-all duration-300 sm:w-auto"
            >
              <Home className="mr-2 h-5 w-5" />
              Ir al Inicio
            </Button>

            <Button
              onClick={handleContactSupport}
              variant="ghost"
              size="lg"
              className="text-muted-foreground hover:text-foreground w-full transition-all duration-300 sm:w-auto"
            >
              <Mail className="mr-2 h-5 w-5" />
              Contactar Soporte
            </Button>
          </div>

          {/* Footer with Eventify branding */}
          <div className="mt-16 text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <Zap className="text-primary h-5 w-5" />
              <span className="font-playful text-foreground text-lg font-semibold">
                Eventify
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Servicios profesionales de eventos en Medellín
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
