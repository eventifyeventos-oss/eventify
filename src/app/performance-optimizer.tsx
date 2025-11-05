"use client"

import { useEffect } from "react"
import ReactDOM from "react-dom"

// Web Vitals monitoring with enterprise analytics integration
interface WebVitalEntry extends PerformanceEntry {
	value: number
  id?: string
  delta?: number
  rating?: "good" | "needs-improvement" | "poor"
}

// Extensión del objeto Window para TypeScript
declare global {
  interface Window {
    gtag: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>
    ) => void
  }
}

/**
 * Componente enterprise para optimizaciones de performance client-side
 *
 * Características:
 * - ReactDOM resource hints para preloading
 * - DNS prefetch para social media
 * - Preconnect para Google Fonts y Analytics
 * - Web Vitals monitoring setup
 * - Intersection Observer para lazy loading
 *
 * @returns {null} Component sin render visual
 */
export function PerformanceOptimizer() {
  useEffect(() => {
    // Performance optimizations con ReactDOM
    try {
      // Preload critical resources
      ReactDOM.preload("/images/hero-bg.jpg", { as: "image" })
      ReactDOM.preload("/images/eventify-logo.png", { as: "image" })

      // Preconnect para Google Fonts (ya configurado en layout, pero reforzando)
      ReactDOM.preconnect("https://fonts.googleapis.com")
      ReactDOM.preconnect("https://fonts.gstatic.com", {
        crossOrigin: "anonymous",
      })

      // Preconnect para Google Analytics
      ReactDOM.preconnect("https://www.google-analytics.com")
      ReactDOM.preconnect("https://www.googletagmanager.com")

      // DNS Prefetch para social media platforms
      ReactDOM.prefetchDNS("https://instagram.com")
      ReactDOM.prefetchDNS("https://facebook.com")
      ReactDOM.prefetchDNS("https://wa.me")

      // DNS Prefetch para CDNs potenciales
      ReactDOM.prefetchDNS("https://cdn.jsdelivr.net")
      ReactDOM.prefetchDNS("https://unpkg.com")
    } catch (error) {
      // Silently fail para mantener robustez
      console.warn("Performance optimization failed:", error)
    }

    // Web Vitals monitoring setup
    if ("performance" in window && "PerformanceObserver" in window) {
      try {
        // Core Web Vitals monitoring
        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            const webVital = entry as WebVitalEntry
            // Enviar métricas a analytics service
            if (process.env.NODE_ENV === "development") {
              console.log(`Web Vital ${webVital.name}:`, webVital.value)
            }

            // En producción, enviar a analytics
            if (process.env.NODE_ENV === "production" && window.gtag) {
              window.gtag("event", webVital.name, {
                event_category: "Web Vitals",
                value: Math.round(
                  webVital.name === "CLS"
                    ? webVital.value * 1000
                    : webVital.value
                ),
                event_label: webVital.id || "unknown",
                non_interaction: true,
              })
            }
          })
        })

        // Observar diferentes tipos de métricas
        observer.observe({
          entryTypes: [
            "largest-contentful-paint",
            "first-input",
            "layout-shift",
          ],
        })

        // Cleanup observer
        return () => {
          observer.disconnect()
        }
      } catch (error) {
        console.warn("Web Vitals monitoring setup failed:", error)
      }
    }

    // Intersection Observer para lazy loading de secciones
    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Track section visibility para analytics
              const sectionName =
                entry.target.getAttribute("aria-label") || "unknown"

              if (process.env.NODE_ENV === "development") {
                console.log(`Section visible: ${sectionName}`)
              }

              // Analytics tracking en producción
              if (process.env.NODE_ENV === "production" && window.gtag) {
                window.gtag("event", "section_view", {
                  event_category: "User Engagement",
                  event_label: sectionName,
                  non_interaction: true,
                })
              }
            }
          })
        },
        {
          rootMargin: "50px",
          threshold: 0.1,
        }
      )

      // Observar todas las secciones
      const sections = document.querySelectorAll("section[aria-label]")
      sections.forEach((section) => sectionObserver.observe(section))

      // Cleanup
      return () => {
        sectionObserver.disconnect()
      }
    }
  }, [])

  // Scroll depth tracking
  useEffect(() => {
    let maxScrollDepth = 0

    const trackScrollDepth = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight

      const scrollDepth = Math.round(
        ((scrollTop + windowHeight) / documentHeight) * 100
      )

      if (scrollDepth > maxScrollDepth) {
        maxScrollDepth = scrollDepth

        // Track significant scroll milestones
        const milestones = [25, 50, 75, 90, 100]
        const milestone = milestones.find(
          (m) =>
            scrollDepth >= m && maxScrollDepth - scrollDepth + scrollDepth >= m
        )

        if (milestone && process.env.NODE_ENV === "production" && window.gtag) {
          window.gtag("event", "scroll_depth", {
            event_category: "User Engagement",
            event_label: `${milestone}%`,
            value: milestone,
            non_interaction: true,
          })
        }
      }
    }

    // Throttled scroll tracking
    let scrollTimeout: NodeJS.Timeout
    const handleScroll = () => {
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(trackScrollDepth, 250)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [])

  // Service Worker registration para PWA capabilities
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      window.addEventListener("load", async () => {
        try {
          const registration = await navigator.serviceWorker.register("/sw.js")
          console.log("Service Worker registered successfully:", registration)
        } catch (error) {
          console.warn("Service Worker registration failed:", error)
        }
      })
    }
  }, [])

  return null
}
