"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  AlertTriangle,
  Wifi,
  Code,
  Server,
  Zap,
  RefreshCw,
  Bug,
  AlertCircle,
} from "lucide-react"

export default function ErrorTestingPage() {
	const [errorCount, setErrorCount] = useState(0)
  const [lastError, setLastError] = useState<string>("")

  const logError = (errorType: string, message: string) => {
    setErrorCount((prev) => prev + 1)
    setLastError(`${errorType}: ${message}`)
    console.error(`🧪 TEST ERROR [${errorCount + 1}]:`, {
      errorType,
      message,
      timestamp: new Date().toISOString(),
    })
  }

  const triggerNetworkError = () => {
    logError("NETWORK", "Simulated network connection failure")
    throw new Error(
      "Failed to fetch data from server - network connection lost"
    )
  }

  const triggerClientError = () => {
    logError("CLIENT", "Simulated client-side chunk loading error")
    throw new Error("ChunkLoadError: Loading chunk 1 failed")
  }

  const triggerServerError = () => {
    logError("SERVER", "Simulated internal server error")
    const error = new Error(
      "Internal Server Error: Database connection failed"
    ) as Error & { digest?: string }
    // Simulate server error digest
    error.digest = `SERVER_ERROR_${Date.now()}`
    throw error
  }

  const triggerUnknownError = () => {
    logError("UNKNOWN", "Simulated unknown error type")
    throw new Error("Unexpected error occurred in application")
  }

  const triggerCriticalError = () => {
    logError("CRITICAL", "Simulated critical system error")
    // This would trigger the global-error.tsx boundary
    const error = new Error(
      "CRITICAL: System-wide failure detected"
    ) as Error & { digest?: string }
    error.digest = `CRITICAL_${Date.now()}`
    // Force a critical error that bypasses the regular error boundary
    setTimeout(() => {
      throw error
    }, 100)
  }

  const testAsyncError = async () => {
    logError("ASYNC", "Simulated async operation failure")
    await new Promise((resolve) => setTimeout(resolve, 1000))
    throw new Error("Async operation failed: Promise rejection")
  }

  const simulate404 = () => {
    logError("404", "Navigating to non-existent page")
    window.location.href = "/pagina-inexistente-para-testing"
  }

  const simulateNetworkOffline = () => {
    logError("OFFLINE", "Simulating offline network condition")
    // This will help test network error categorization
    throw new Error("fetch: Network request failed - ERR_INTERNET_DISCONNECTED")
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="mb-12 text-center">
        <div className="mb-6 flex items-center justify-center gap-3">
          <Bug className="text-primary h-8 w-8" />
          <h1 className="text-foreground text-4xl font-bold">
            🧪 Error Testing Lab
          </h1>
        </div>
        <p className="text-muted-foreground mb-6 text-xl">
          Prueba todas las páginas de error de Eventify
        </p>

        <div className="bg-card border-border mb-8 rounded-lg border p-4">
          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <AlertCircle className="text-primary h-4 w-4" />
              <span className="text-foreground">
                Errores Disparados: <strong>{errorCount}</strong>
              </span>
            </div>
            {lastError && (
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-500" />
                <span className="text-muted-foreground">
                  Último:{" "}
                  <code className="bg-muted rounded px-1 text-xs">
                    {lastError}
                  </code>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Network Errors */}
        <Card className="border-blue-200 p-6 dark:border-blue-800">
          <div className="mb-4 flex items-center gap-3">
            <Wifi className="h-6 w-6 text-blue-500" />
            <h3 className="text-foreground text-lg font-semibold">
              Errores de Red
            </h3>
          </div>
          <p className="text-muted-foreground mb-4 text-sm">
            Simula problemas de conectividad y errores de fetch
          </p>
          <div className="space-y-2">
            <Button
              onClick={triggerNetworkError}
              variant="outline"
              size="sm"
              className="w-full border-blue-300 text-blue-700 hover:bg-blue-50 dark:border-blue-700 dark:text-blue-300"
            >
              Error de Conexión
            </Button>
            <Button
              onClick={simulateNetworkOffline}
              variant="outline"
              size="sm"
              className="w-full border-blue-300 text-blue-700 hover:bg-blue-50 dark:border-blue-700 dark:text-blue-300"
            >
              Simular Sin Internet
            </Button>
          </div>
        </Card>

        {/* Client Errors */}
        <Card className="border-orange-200 p-6 dark:border-orange-800">
          <div className="mb-4 flex items-center gap-3">
            <Code className="h-6 w-6 text-orange-500" />
            <h3 className="text-foreground text-lg font-semibold">
              Errores de Cliente
            </h3>
          </div>
          <p className="text-muted-foreground mb-4 text-sm">
            Simula errores de JavaScript y carga de chunks
          </p>
          <div className="space-y-2">
            <Button
              onClick={triggerClientError}
              variant="outline"
              size="sm"
              className="w-full border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-700 dark:text-orange-300"
            >
              Error de Chunk
            </Button>
            <Button
              onClick={() => testAsyncError()}
              variant="outline"
              size="sm"
              className="w-full border-orange-300 text-orange-700 hover:bg-orange-50 dark:border-orange-700 dark:text-orange-300"
            >
              Error Async
            </Button>
          </div>
        </Card>

        {/* Server Errors */}
        <Card className="border-red-200 p-6 dark:border-red-800">
          <div className="mb-4 flex items-center gap-3">
            <Server className="h-6 w-6 text-red-500" />
            <h3 className="text-foreground text-lg font-semibold">
              Errores de Servidor
            </h3>
          </div>
          <p className="text-muted-foreground mb-4 text-sm">
            Simula errores internos del servidor y base de datos
          </p>
          <div className="space-y-2">
            <Button
              onClick={triggerServerError}
              variant="outline"
              size="sm"
              className="w-full border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300"
            >
              Error 500
            </Button>
            <Button
              onClick={triggerUnknownError}
              variant="outline"
              size="sm"
              className="w-full border-red-300 text-red-700 hover:bg-red-50 dark:border-red-700 dark:text-red-300"
            >
              Error Desconocido
            </Button>
          </div>
        </Card>

        {/* Critical Errors */}
        <Card className="border-purple-200 p-6 dark:border-purple-800">
          <div className="mb-4 flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-purple-500" />
            <h3 className="text-foreground text-lg font-semibold">
              Errores Críticos
            </h3>
          </div>
          <p className="text-muted-foreground mb-4 text-sm">
            Simula errores críticos del sistema (global-error.tsx)
          </p>
          <Button
            onClick={triggerCriticalError}
            variant="destructive"
            size="sm"
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            🚨 Error Crítico
          </Button>
        </Card>

        {/* 404 Errors */}
        <Card className="border-gray-200 p-6 dark:border-gray-800">
          <div className="mb-4 flex items-center gap-3">
            <RefreshCw className="h-6 w-6 text-gray-500" />
            <h3 className="text-foreground text-lg font-semibold">Error 404</h3>
          </div>
          <p className="text-muted-foreground mb-4 text-sm">
            Navega a páginas inexistentes (not-found.tsx)
          </p>
          <Button
            onClick={simulate404}
            variant="outline"
            size="sm"
            className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300"
          >
            Ir a Página 404
          </Button>
        </Card>

        {/* Development Tools */}
        <Card className="border-green-200 p-6 dark:border-green-800">
          <div className="mb-4 flex items-center gap-3">
            <Zap className="h-6 w-6 text-green-500" />
            <h3 className="text-foreground text-lg font-semibold">
              Herramientas
            </h3>
          </div>
          <p className="text-muted-foreground mb-4 text-sm">
            Utilidades para testing y debugging
          </p>
          <div className="space-y-2">
            <Button
              onClick={() => {
                setErrorCount(0)
                setLastError("")
                console.clear()
              }}
              variant="outline"
              size="sm"
              className="w-full border-green-300 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-300"
            >
              Limpiar Logs
            </Button>
            <Button
              onClick={() => (window.location.href = "/")}
              variant="outline"
              size="sm"
              className="w-full border-green-300 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-300"
            >
              Volver al Inicio
            </Button>
          </div>
        </Card>
      </div>

      {/* Instructions */}
      <Card className="border-amber-200 bg-amber-50/50 p-8 dark:border-amber-800 dark:bg-amber-950/20">
        <div className="flex items-start gap-4">
          <AlertTriangle className="mt-1 h-6 w-6 flex-shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <h3 className="mb-3 text-lg font-semibold text-amber-800 dark:text-amber-200">
              Instrucciones de Testing
            </h3>
            <div className="space-y-2 text-sm text-amber-700 dark:text-amber-300">
              <p>
                • <strong>Abre las DevTools (F12)</strong> para ver los logs
                detallados en la consola
              </p>
              <p>
                • <strong>Cada botón</strong> simulará un tipo específico de
                error con categorización automática
              </p>
              <p>
                • <strong>Los errores se registran</strong> con timestamps y
                información de debugging
              </p>
              <p>
                • <strong>Prueba la funcionalidad</strong> de los botones
                "Reintentar", "Ir al Inicio" y "Contactar Soporte"
              </p>
              <p>
                • <strong>Verifica que los temas</strong> claro/oscuro funcionen
                correctamente en las páginas de error
              </p>
              <p>
                • <strong>El error crítico</strong> activará la página
                global-error.tsx con HTML completo
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Console Output */}
      {errorCount > 0 && (
        <Card className="mt-6 border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900/50">
          <h3 className="text-foreground mb-4 text-lg font-semibold">
            🔍 Log de Testing (Ver consola para detalles completos)
          </h3>
          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">
              <strong>Total de errores simulados:</strong> {errorCount}
            </p>
            <p className="text-muted-foreground text-sm">
              <strong>Último error:</strong>{" "}
              <code className="bg-muted rounded px-2 py-1 text-xs">
                {lastError}
              </code>
            </p>
            <p className="text-muted-foreground mt-2 text-xs">
              💡 Abre la consola del navegador (F12) para ver logs detallados de
              cada error simulado
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
