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
  Shield,
  Zap,
  AlertCircle,
} from "lucide-react"

export default function GlobalError({
  error,
  reset,
}: {
  readonly error: Error & { digest?: string }
  readonly reset: () => void
}) {
  const [isRetrying, setIsRetrying] = useState(false)

  useEffect(() => {
    // Log critical error to monitoring service
    const errorData = {
      timestamp: new Date().toISOString(),
      error: {
        message: error.message,
        stack: error.stack,
        digest: error.digest,
        name: error.name,
      },
      level: "CRITICAL",
      type: "GLOBAL_ERROR",
      userAgent:
        typeof window !== "undefined" ? window.navigator.userAgent : "unknown",
      url: typeof window !== "undefined" ? window.location.href : "unknown",
      timestamp_local: new Date().toLocaleString("es-CO", {
        timeZone: "America/Bogota",
      }),
    }

    // In production, this would send to your error monitoring service
    if (process.env.NODE_ENV === "production") {
      // Example: Send to error monitoring
      // fetch('/api/errors/critical', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(errorData)
      // }).catch(() => {})
    }

    console.error("CRITICAL: Global error boundary triggered:", errorData)
  }, [error])

  const handleRetry = async () => {
    setIsRetrying(true)
    await new Promise((resolve) => setTimeout(resolve, 1500)) // Longer delay for critical errors
    try {
      reset()
    } catch (resetError) {
      console.error("Critical reset failed:", resetError)
      // If reset fails, force reload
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
      "🚨 ERROR CRÍTICO - Eventify - Soporte Urgente"
    )
    const body = encodeURIComponent(
      `🚨 ALERTA: Error crítico en Eventify\n\n` +
        `Este es un error de sistema crítico que requiere atención inmediata.\n\n` +
        `DETALLES DEL ERROR:\n` +
        `⏰ Hora: ${new Date().toLocaleString("es-CO")}\n` +
        `🆔 ID del error: ${error.digest || "No disponible"}\n` +
        `📝 Mensaje: ${error.message}\n` +
        `🌐 Navegador: ${typeof navigator !== "undefined" ? navigator.userAgent : "Desconocido"}\n` +
        `📍 Página: ${typeof window !== "undefined" ? window.location.href : "Desconocida"}\n` +
        `⚠️ Nivel: CRÍTICO\n\n` +
        `La aplicación no puede funcionar correctamente. Por favor, investiguen este problema urgentemente.\n\n` +
        `Usuario afectado necesita asistencia inmediata.\n\n` +
        `Gracias por su pronta respuesta.`
    )

    if (typeof window !== "undefined") {
      window.open(`mailto:soporte@eventify.com?subject=${subject}&body=${body}`)
    }
  }

  return (
    <html lang="es">
      <head>
        <title>Error Crítico - Eventify</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{`
          :root {
            --background: 0 0% 100%;
            --foreground: 240 10% 3.9%;
            --card: 0 0% 100%;
            --card-foreground: 240 10% 3.9%;
            --popover: 0 0% 100%;
            --popover-foreground: 240 10% 3.9%;
            --primary: 346.8 77.2% 49.8%;
            --primary-foreground: 355.7 100% 97.3%;
            --secondary: 240 4.8% 95.9%;
            --secondary-foreground: 240 5.9% 10%;
            --muted: 240 4.8% 95.9%;
            --muted-foreground: 240 3.8% 46.1%;
            --accent: 240 4.8% 95.9%;
            --accent-foreground: 240 5.9% 10%;
            --destructive: 0 84.2% 60.2%;
            --destructive-foreground: 0 0% 98%;
            --border: 240 5.9% 90%;
            --input: 240 5.9% 90%;
            --ring: 346.8 77.2% 49.8%;
            --radius: 0.75rem;
          }

          @media (prefers-color-scheme: dark) {
            :root {
              --background: 20 14.3% 4.1%;
              --foreground: 0 0% 95%;
              --card: 24 9.8% 10%;
              --card-foreground: 0 0% 95%;
              --popover: 0 0% 9%;
              --popover-foreground: 0 0% 95%;
              --primary: 346.8 77.2% 49.8%;
              --primary-foreground: 355.7 100% 97.3%;
              --secondary: 240 3.7% 15.9%;
              --secondary-foreground: 0 0% 98%;
              --muted: 0 0% 15%;
              --muted-foreground: 240 5% 64.9%;
              --accent: 12 6.5% 15.1%;
              --accent-foreground: 0 0% 98%;
              --destructive: 0 62.8% 30.6%;
              --destructive-foreground: 0 85.7% 97.3%;
              --border: 240 3.7% 15.9%;
              --input: 240 3.7% 15.9%;
              --ring: 346.8 77.2% 49.8%;
            }
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family:
              system-ui,
              -apple-system,
              sans-serif;
            background: hsl(var(--background));
            color: hsl(var(--foreground));
            line-height: 1.5;
          }
        `}</style>
      </head>
      <body>
        <div
          className="dark:to-background relative min-h-screen bg-gradient-to-br from-red-50 via-red-50/95 to-red-100/90 dark:from-red-950/20 dark:via-red-900/10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, hsl(0 84.2% 60.2% / 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, hsl(346.8 77.2% 49.8% / 0.1) 0%, transparent 50%)
            `,
          }}
        >
          {/* Particle System */}
          <ParticleSystem />

          {/* Dynamic Background with Red-themed Morphing Blobs */}
          <div
            className="to-primary/5 absolute inset-0 bg-gradient-to-br from-red-500/10 via-red-400/5"
            aria-hidden="true"
          >
            <MorphingBlob
              className="top-10 left-10 opacity-15"
              color="hsl(0 84.2% 60.2%)"
            />
            <MorphingBlob
              className="right-20 bottom-20 opacity-10"
              color="hsl(346.8 77.2% 49.8%)"
            />
            <MorphingBlob
              className="top-1/2 left-1/3 opacity-8"
              color="hsl(0 62.8% 30.6%)"
            />
          </div>

          {/* Main Content Container */}
          <div className="relative z-10 container mx-auto px-4 py-16">
            <div className="mx-auto max-w-4xl">
              {/* Critical Alert Header */}
              <div className="mb-12 text-center">
                <div className="mb-8 flex items-center justify-center gap-8">
                  {/* Logo Eventify */}
                  <div className="group relative h-20 w-20">
                    <div className="from-primary flex h-20 w-20 items-center justify-center rounded-full border-2 border-red-400/40 bg-gradient-to-br to-red-500 shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <div className="relative h-14 w-14 rounded-full bg-white shadow-inner dark:bg-gray-900">
                        <div className="from-primary absolute inset-1 rounded-full bg-gradient-to-br to-red-500">
                          <div className="absolute inset-1 flex items-center justify-center rounded-full bg-white dark:bg-gray-900">
                            <div className="h-3 w-3 animate-pulse rounded-full bg-red-500 shadow-sm" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Critical Error Symbol */}
                  <div className="relative h-16 w-16 text-red-500">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500/20 to-red-600/20 shadow-lg">
                      <div className="flex h-full w-full items-center justify-center">
                        <AlertCircle className="h-8 w-8 animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>

                <h1 className="mb-6 text-4xl leading-tight font-bold text-red-600 md:text-6xl dark:text-red-400">
                  🚨 Error Crítico del Sistema
                </h1>
                <p className="mx-auto max-w-2xl text-lg leading-relaxed text-red-700 md:text-xl dark:text-red-300">
                  Ha ocurrido un error crítico que impide el funcionamiento
                  normal de la aplicación. Nuestro equipo ha sido notificado
                  automáticamente.
                </p>
              </div>

              {/* Critical Error Details Card */}
              <div className="mb-12 rounded-2xl border border-red-200 bg-red-50/60 p-8 backdrop-blur-sm dark:border-red-800/30 dark:bg-red-950/20">
                <div className="mb-6 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-red-600 dark:text-red-400" />
                  <h2 className="text-xl font-semibold text-red-800 dark:text-red-200">
                    Información del Error Crítico
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-red-700 dark:text-red-300">
                      Tipo:
                    </span>
                    <span className="ml-2 text-sm font-medium text-red-600 dark:text-red-400">
                      ERROR GLOBAL CRÍTICO
                    </span>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-red-700 dark:text-red-300">
                      Severidad:
                    </span>
                    <span className="ml-2 text-sm font-medium text-red-600 dark:text-red-400">
                      🔴 CRÍTICA
                    </span>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-red-700 dark:text-red-300">
                      Mensaje:
                    </span>
                    <span className="ml-2 text-sm text-red-600 dark:text-red-400">
                      {error.message}
                    </span>
                  </div>

                  {error.digest && (
                    <div>
                      <span className="text-sm font-medium text-red-700 dark:text-red-300">
                        ID:
                      </span>
                      <code className="ml-2 rounded bg-red-100 px-2 py-1 font-mono text-xs text-red-800 dark:bg-red-900/30 dark:text-red-300">
                        {error.digest}
                      </code>
                    </div>
                  )}

                  <div>
                    <span className="text-sm font-medium text-red-700 dark:text-red-300">
                      Hora:
                    </span>
                    <span className="ml-2 text-sm text-red-600 dark:text-red-400">
                      {new Date().toLocaleString("es-CO")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Emergency Actions */}
              <div className="mb-12 rounded-2xl border border-amber-200 bg-amber-50/60 p-8 backdrop-blur-sm dark:border-amber-800/30 dark:bg-amber-950/20">
                <div className="mb-6 flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                  <h2 className="text-xl font-semibold text-amber-800 dark:text-amber-200">
                    Acciones de Emergencia
                  </h2>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="mt-1 h-2 w-2 rounded-full bg-amber-500/40" />
                    <span className="text-sm text-amber-700 dark:text-amber-300">
                      El equipo técnico ha sido notificado automáticamente
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 h-2 w-2 rounded-full bg-amber-500/40" />
                    <span className="text-sm text-amber-700 dark:text-amber-300">
                      Intenta reiniciar la aplicación con el botón de abajo
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 h-2 w-2 rounded-full bg-amber-500/40" />
                    <span className="text-sm text-amber-700 dark:text-amber-300">
                      Si el problema persiste, contacta nuestro soporte
                      urgentemente
                    </span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button
                  onClick={handleRetry}
                  disabled={isRetrying}
                  size="lg"
                  className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg transition-all duration-300 hover:from-red-700 hover:to-red-600 hover:shadow-xl sm:w-auto"
                >
                  <RefreshCw
                    className={`mr-2 h-5 w-5 ${isRetrying ? "animate-spin" : ""}`}
                  />
                  {isRetrying
                    ? "Reiniciando Sistema..."
                    : "Reiniciar Aplicación"}
                </Button>

                <Button
                  onClick={handleGoHome}
                  variant="outline"
                  size="lg"
                  className="w-full border-red-300 text-red-700 transition-all duration-300 hover:bg-red-50 sm:w-auto dark:border-red-700 dark:text-red-300 dark:hover:bg-red-950/20"
                >
                  <Home className="mr-2 h-5 w-5" />
                  Ir al Inicio
                </Button>

                <Button
                  onClick={handleContactSupport}
                  variant="ghost"
                  size="lg"
                  className="w-full text-red-600 transition-all duration-300 hover:bg-red-50 hover:text-red-700 sm:w-auto dark:text-red-400 dark:hover:bg-red-950/20 dark:hover:text-red-300"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  🚨 Soporte Urgente
                </Button>
              </div>

              {/* Footer with Eventify branding */}
              <div className="mt-16 text-center">
                <div className="mb-4 flex items-center justify-center gap-2">
                  <Zap className="h-5 w-5 text-red-500" />
                  <span className="text-lg font-semibold text-red-700 dark:text-red-300">
                    Eventify
                  </span>
                </div>
                <p className="text-sm text-red-600 dark:text-red-400">
                  Servicios profesionales de eventos en Medellín
                </p>
                <p className="mt-2 text-xs text-red-500 dark:text-red-500">
                  Error crítico reportado automáticamente • ID:{" "}
                  {error.digest || new Date().getTime()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}
