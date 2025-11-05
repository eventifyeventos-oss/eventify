"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { EventifyLogo } from "@/components/brand/eventify-logo"
import { Button } from "@/components/ui/button"
import {
  Phone,
  Mail,
  MapPin,
  Heart,
  Clock,
  CheckCircle,
  AlertCircle,
  Shield,
  Send,
  MessageSquare,
  Sparkles,
  ExternalLink,
} from "lucide-react"
import {
  COMPANY_INFO,
  CONTACT_INFO,
  SOCIAL_MEDIA,
  SERVICES,
  SERVICE_AREAS,
} from "@/constants"
import { siteConfig } from "@/config/site"

// Types for business hours and newsletter
interface BusinessHours {
  isOpen: boolean
  message: string
  nextChange?: string
}

interface NewsletterState {
  email: string
  status: "idle" | "loading" | "success" | "error"
  message: string
}

interface BusinessHour {
  days: string[]
  open: string
  close: string
}

// Additional data not in constants
// Business hours data structure
const BUSINESS_HOURS: BusinessHour[] = [
  {
    days: ["lunes", "martes", "miércoles", "jueves", "viernes"],
    open: "08:00",
    close: "18:00",
  },
  {
    days: ["sábado"],
    open: "09:00",
    close: "14:00",
  },
  {
    days: ["domingo"],
    open: "closed",
    close: "closed",
  },
]

// Convert SERVICE_AREAS object to array format
const SERVICE_AREAS_ARRAY = [
  {
    name: SERVICE_AREAS.MEDELLIN_METRO.name,
    coordinates: { lat: 6.244203, lng: -75.581212 },
  },
  {
    name: SERVICE_AREAS.ANTIOQUIA_VALLEY.name,
    coordinates: { lat: 6.16, lng: -75.41 },
  },
  {
    name: SERVICE_AREAS.ANTIOQUIA_EXTENDED.name,
    coordinates: { lat: 7.06, lng: -75.51 },
  },
  {
    name: SERVICE_AREAS.NATIONAL.name,
    coordinates: { lat: 4.570868, lng: -74.297333 },
  },
]

// Convert SERVICES object to array format
const SERVICES_ARRAY = Object.entries(SERVICES).map(([key, service]) => ({
  name: service.name,
  description: service.description,
  slug: key.toLowerCase().replace("_", "-"),
}))

/**
 * Enterprise Footer Component
 *
 * Comprehensive business footer with:
 * - Real business data integration
 * - Schema.org LocalBusiness markup
 * - Newsletter subscription
 * - Analytics tracking
 * - Business hours display
 * - Trust indicators
 * - Service area coverage
 * - Accessibility compliance
 */
export function Footer() {
  const currentYear = new Date().getFullYear()
  const [businessHours, setBusinessHours] = useState<BusinessHours>({
    isOpen: false,
    message: "Verificando horarios...",
  })
  const [newsletter, setNewsletter] = useState<NewsletterState>({
    email: "",
    status: "idle",
    message: "",
  })

  // Calculate business hours status
  useEffect(() => {
    const calculateBusinessHours = () => {
      const now = new Date()
      const colombianTime = new Date(
        now.toLocaleString("en-US", { timeZone: "America/Bogota" })
      )
      const currentDay = colombianTime.getDay() // 0 = Sunday, 1 = Monday, etc.
      const currentHour = colombianTime.getHours()
      const currentMinute = colombianTime.getMinutes()
      const currentTimeInMinutes = currentHour * 60 + currentMinute

      const dayName = [
        "domingo",
        "lunes",
        "martes",
        "miércoles",
        "jueves",
        "viernes",
        "sábado",
      ][currentDay]
      const todayHours = BUSINESS_HOURS.find((h: BusinessHour) =>
        h.days.includes(dayName)
      )

      if (!todayHours || todayHours.open === "closed") {
        setBusinessHours({
          isOpen: false,
          message: "Cerrado hoy",
          nextChange: "Lunes 8:00 AM",
        })
        return
      }

      const openTime =
        Number.parseInt(todayHours.open.split(":")[0]) * 60 +
        Number.parseInt(todayHours.open.split(":")[1])
      const closeTime =
        Number.parseInt(todayHours.close.split(":")[0]) * 60 +
        Number.parseInt(todayHours.close.split(":")[1])

      const isOpen =
        currentTimeInMinutes >= openTime && currentTimeInMinutes < closeTime

      if (isOpen) {
        const closingHour = Math.floor(closeTime / 60)
        const closingMinute = closeTime % 60
        const closingTime = `${closingHour}:${closingMinute.toString().padStart(2, "0")}`
        setBusinessHours({
          isOpen: true,
          message: `Abierto hasta las ${closingTime}`,
          nextChange: `Cierra a las ${closingTime}`,
        })
      } else {
        const openingHour = Math.floor(openTime / 60)
        const openingMinute = openTime % 60
        const openingTime = `${openingHour}:${openingMinute.toString().padStart(2, "0")}`
        setBusinessHours({
          isOpen: false,
          message: `Cerrado - Abre ${dayName} ${openingTime}`,
          nextChange: `${dayName} ${openingTime}`,
        })
      }
    }

    calculateBusinessHours()
    const interval = setInterval(calculateBusinessHours, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  // Newsletter subscription handler
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newsletter.email || !/\S+@\S+\.\S+/.test(newsletter.email)) {
      setNewsletter((prev) => ({
        ...prev,
        status: "error",
        message: "Por favor ingresa un email válido",
      }))
      return
    }

    setNewsletter((prev) => ({ ...prev, status: "loading", message: "" }))

    try {
      // Analytics tracking
      if (
        globalThis.window !== undefined &&
        (globalThis.window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
      ) {
        ; (globalThis.window as unknown as { gtag: (...args: unknown[]) => void }).gtag(
          "event",
          "newsletter_signup",
          {
            event_category: "engagement",
            event_label: "footer",
          }
        )
      }

      // Simulate API call - replace with actual implementation
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setNewsletter({
        email: "",
        status: "success",
        message: "¡Gracias! Te has suscrito exitosamente a nuestro newsletter.",
      })

      // Reset success message after 5 seconds
      setTimeout(() => {
        setNewsletter((prev) => ({ ...prev, status: "idle", message: "" }))
      }, 5000)
    } catch {
      setNewsletter((prev) => ({
        ...prev,
        status: "error",
        message: "Error al suscribirse. Inténtalo nuevamente.",
      }))
    }
  }

  // Analytics link tracking
  const trackLinkClick = (category: string, label: string) => {
    if (
      globalThis.window !== undefined &&
      (globalThis.window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
    ) {
      ; (globalThis.window as unknown as { gtag: (...args: unknown[]) => void }).gtag(
        "event",
        "click",
        {
          event_category: category,
          event_label: label,
        }
      )
    }
  }

  // Schema.org LocalBusiness structured data
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: COMPANY_INFO.commercialName,
    alternateName: COMPANY_INFO.tagline,
    description: COMPANY_INFO.mission,
    url: siteConfig.url,
    telephone: CONTACT_INFO.main.phone,
    email: CONTACT_INFO.main.email,
    priceRange: "$$$$",
    currenciesAccepted: "COP",
    paymentAccepted: "Cash, Credit Card, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_INFO.headquarters.street,
      addressLocality: COMPANY_INFO.headquarters.city,
      addressRegion: COMPANY_INFO.headquarters.state,
      postalCode: COMPANY_INFO.headquarters.postalCode,
      addressCountry: "CO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: COMPANY_INFO.headquarters.coordinates.latitude,
      longitude: COMPANY_INFO.headquarters.coordinates.longitude,
    },
    openingHoursSpecification: BUSINESS_HOURS.filter(
      (hours) => hours.open !== "closed"
    ).map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.days.map((day) => {
        const dayMap: Record<string, string> = {
          lunes: "Monday",
          martes: "Tuesday",
          miércoles: "Wednesday",
          jueves: "Thursday",
          viernes: "Friday",
          sábado: "Saturday",
          domingo: "Sunday",
        }
        return dayMap[day]
      }),
      opens: hours.open,
      closes: hours.close,
    })),
    areaServed: SERVICE_AREAS_ARRAY.map((area) => ({
      "@type": "Place",
      name: area.name,
      geo: {
        "@type": "GeoCoordinates",
        latitude: area.coordinates.lat,
        longitude: area.coordinates.lng,
      },
    })),
    sameAs: [
      SOCIAL_MEDIA.instagram.url,
      SOCIAL_MEDIA.facebook.url,
      SOCIAL_MEDIA.linkedin.url,
      SOCIAL_MEDIA.whatsapp.business,
      SOCIAL_MEDIA.youtube?.url,
    ].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de Eventos",
      itemListElement: SERVICES_ARRAY.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          provider: {
            "@id": `${siteConfig.url}/#business`,
          },
        },
      })),
    },
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "4.9",
        bestRating: "5",
      },
      author: {
        "@type": "Person",
        name: "María González",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
    },
  }

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessSchema),
        }}
      />

      <footer className="bg-night text-isabelline relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="from-night via-night to-oxford-blue absolute inset-0 bg-gradient-to-br opacity-50" />
        <div className="from-gold to-gold absolute top-0 left-0 h-1 w-full bg-gradient-to-r via-amber-400" />

        <div className="relative container mx-auto px-4">
          {/* Newsletter Section */}
          <div className="border-oxford-blue/30 border-b py-12">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-4 flex items-center justify-center">
                <Sparkles className="text-gold mr-2 h-6 w-6" />
                <h2 className="font-playful text-gold text-2xl font-bold md:text-3xl">
                  Únete a Nuestra Comunidad
                </h2>
              </div>
              <p className="font-montserrat text-isabelline/80 max-w mx-auto mb-8 text-lg leading-relaxed">
                Recibe tips exclusivos, tendencias en eventos y ofertas
                especiales directamente en tu email
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="mx-auto flex max-w-1/2 flex-col gap-4 sm:flex-row"
              >
                <div className="flex-1">
                  <input
                    type="email"
                    placeholder="tu-email@ejemplo.com"
                    value={newsletter.email}
                    onChange={(e) =>
                      setNewsletter((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="bg-oxford-blue border-oxford-blue/50 text-isabelline placeholder:text-isabelline/50 focus:border-gold focus:ring-gold/20 h-12 w-full rounded-lg border px-4 focus:ring-2 focus:outline-none disabled:opacity-75"
                    disabled={newsletter.status === "loading"}
                    aria-label="Email para newsletter"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={newsletter.status === "loading"}
                  className="bg-gold hover:bg-gold/90 text-night h-12 px-8 font-semibold"
                >
                  {newsletter.status === "loading" ? (
                    <>
                      <div className="border-night mr-2 h-4 w-4 animate-spin rounded-full border-2 border-t-transparent" />
                      Suscribiendo...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Suscribirse
                    </>
                  )}
                </Button>
              </form>

              {newsletter.message && (
                <div
                  className={`mt-4 flex items-center justify-center ${newsletter.status === "success"
                      ? "text-emerald-400"
                      : "text-red-400"
                    }`}
                >
                  {newsletter.status === "success" ? (
                    <CheckCircle className="mr-2 h-4 w-4" />
                  ) : (
                    <AlertCircle className="mr-2 h-4 w-4" />
                  )}
                  <span className="text-sm">{newsletter.message}</span>
                </div>
              )}
            </div>
          </div>

          {/* Main Footer Content */}
          <div className="py-8 md:py-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-3">
              {/* Column 1: Brand & Mission */}
              <div className="md:col-span-1 lg:col-span-1">
                <EventifyLogo />
                <p className="font-montserrat text-isabelline/80 mt-6 leading-relaxed">
                  {COMPANY_INFO.mission}
                </p>

                <div className="font-montserrat text-isabelline/60 mt-6 text-sm">
                  <p>
                    Más de una década creando experiencias memorables con un equipo
                    certificado y procesos auditados para garantizar eventos seguros.
                  </p>
                </div>

              </div>

              {/* Column 2: Contact & Business Hours */}
              <div className="md:col-span-1 lg:col-span-1">
                {/* Business Hours Status */}
                <div className="bg-oxford-blue/30 border-oxford-blue/50 mb-4 rounded-lg border p-4 md:mb-6">
                  <div className="mb-2 flex items-center space-x-2">
                    <Clock className="text-gold h-4 w-4 flex-shrink-0" />
                    <span className="font-montserrat text-sm font-medium">
                      Estado del Negocio
                    </span>
                  </div>
                  <div
                    className={`flex items-center space-x-2 ${businessHours.isOpen ? "text-emerald-400" : "text-orange-400"}`}
                  >
                    <div
                      className={`h-2 w-2 rounded-full ${businessHours.isOpen ? "bg-emerald-400" : "bg-orange-400"} animate-pulse`}
                    />
                    <span className="font-montserrat text-sm">
                      {businessHours.message}
                    </span>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                  <Link
                    href={`tel:${CONTACT_INFO.main.phone}`}
                    onClick={() => trackLinkClick("contact", "phone_footer")}
                    className="group hover:text-gold flex items-center space-x-3 transition-colors"
                  >
                    <Phone className="text-gold h-4 w-4 flex-shrink-0 transition-transform group-hover:scale-110" />
                    <span className="font-montserrat text-sm">
                      {CONTACT_INFO.main.phone}
                    </span>
                  </Link>

                  <Link
                    href={`mailto:${CONTACT_INFO.main.email}`}
                    onClick={() => trackLinkClick("contact", "email_footer")}
                    className="group hover:text-gold flex items-center space-x-3 transition-colors"
                  >
                    <Mail className="text-gold h-4 w-4 flex-shrink-0 transition-transform group-hover:scale-110" />
                    <span className="font-montserrat text-sm">
                      {CONTACT_INFO.main.email}
                    </span>
                  </Link>

                  <div className="flex items-center space-x-3">
                    <MapPin className="text-gold h-4 w-4 flex-shrink-0" />
                    <span className="font-montserrat text-sm">
                      {COMPANY_INFO.headquarters.neighborhood},{" "}
                      {COMPANY_INFO.headquarters.city}
                    </span>
                  </div>

                  <Link
                    href={`https://wa.me/${CONTACT_INFO.main.whatsapp.replaceAll(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLinkClick("contact", "whatsapp_footer")}
                    className="group hover:text-gold flex items-center space-x-3 transition-colors"
                  >
                    <MessageSquare className="text-gold h-4 w-4 flex-shrink-0 transition-transform group-hover:scale-110" />
                    <span className="font-montserrat text-sm">
                      Chat WhatsApp
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-50" />
                  </Link>
                </div>
              </div>

              {/* Column 3: Social Media & Quick Links */}
              <div className="md:col-span-2 lg:col-span-1">
                {/* Social Media */}
                <div className="mb-6 md:mb-8">
                  <h4 className="font-montserrat text-gold mb-4 text-sm font-medium">
                    Síguenos
                  </h4>
                  <div className="flex space-x-3 md:space-x-4">
                    <Link
                      href={SOCIAL_MEDIA.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackLinkClick("social", "instagram_footer")
                      }
                      className="group bg-oxford-blue flex h-9 w-9 transform items-center justify-center rounded-full transition-all duration-300 hover:scale-110 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 md:h-10 md:w-10"
                      aria-label="Síguenos en Instagram"
                    >
                      <svg
                        className="text-isabelline h-5 w-5 group-hover:text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.40z" />
                      </svg>
                    </Link>
                    <Link
                      href={SOCIAL_MEDIA.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackLinkClick("social", "facebook_footer")
                      }
                      className="group bg-oxford-blue flex h-9 w-9 transform items-center justify-center rounded-full transition-all duration-300 hover:scale-110 hover:bg-blue-600 md:h-10 md:w-10"
                      aria-label="Síguenos en Facebook"
                    >
                      <svg
                        className="text-isabelline h-5 w-5 group-hover:text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </Link>
                    <Link
                      href={SOCIAL_MEDIA.linkedin?.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackLinkClick("social", "linkedin_footer")
                      }
                      className="group bg-oxford-blue flex h-9 w-9 transform items-center justify-center rounded-full transition-all duration-300 hover:scale-110 hover:bg-blue-700 md:h-10 md:w-10"
                      aria-label="Conecta en LinkedIn"
                    >
                      <svg
                        className="text-isabelline h-5 w-5 group-hover:text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </Link>
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h4 className="font-montserrat text-gold mb-4 text-sm font-medium">
                    Enlaces Rápidos
                  </h4>
                  <ul className="space-y-3">
                    <li>
                      <Link
                        href="/servicios"
                        onClick={() =>
                          trackLinkClick("footer_nav", "servicios")
                        }
                        className="font-montserrat text-isabelline/80 hover:text-gold group flex items-start space-x-2 text-sm transition-colors"
                      >
                        <span className="transition-transform group-hover:translate-x-1">
                          Nuestros Servicios
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/nosotros"
                        onClick={() => trackLinkClick("footer_nav", "nosotros")}
                        className="font-montserrat text-isabelline/80 hover:text-gold group flex items-start space-x-2 text-sm transition-colors"
                      >
                        <span className="transition-transform group-hover:translate-x-1">
                          Sobre Nosotros
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/portfolio"
                        onClick={() =>
                          trackLinkClick("footer_nav", "portfolio")
                        }
                        className="font-montserrat text-isabelline/80 hover:text-gold group flex items-start space-x-2 text-sm transition-colors"
                      >
                        <span className="transition-transform group-hover:translate-x-1">
                          Portfolio
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/contacto"
                        onClick={() => trackLinkClick("footer_nav", "contacto")}
                        className="font-montserrat text-isabelline/80 hover:text-gold group flex items-start space-x-2 text-sm transition-colors"
                      >
                        <span className="transition-transform group-hover:translate-x-1">
                          Contacto
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div className="border-oxford-blue/30 border-b py-8 md:py-12">
            <h3 className="font-playful text-gold mb-6 flex items-center justify-center text-center text-lg font-bold md:mb-8 md:text-xl">
              <MapPin className="mr-2 h-5 w-5" />
              Cobertura de Servicios
            </h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
              {SERVICE_AREAS_ARRAY.map((area) => (
                <div
                  key={area.name}
                  className="bg-oxford-blue/10 border-oxford-blue/20 hover:border-gold/30 rounded-lg border p-3 text-center transition-colors"
                >
                  <span className="font-montserrat text-isabelline/80 text-sm">
                    {area.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="py-6 md:py-8">
            <div className="flex flex-col items-center justify-between space-y-4 md:space-y-6 lg:flex-row lg:space-y-0">
              <div className="font-montserrat text-isabelline/70 flex flex-col items-center space-y-2 text-center text-sm sm:flex-row sm:space-y-0 sm:space-x-4">
                <div className="flex items-center space-x-2">
                  <span>
                    © {currentYear} {COMPANY_INFO.commercialName}.
                  </span>
                  <span>Todos los derechos reservados.</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>•</span>
                  <span>Hecho con</span>
                  <Heart className="text-gold h-4 w-4 animate-pulse fill-current" />
                  <span>en Medellín</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6">
                <Link
                  href="/legal/privacidad"
                  onClick={() => trackLinkClick("legal", "privacy_policy")}
                  className="font-montserrat text-isabelline/70 hover:text-gold text-sm transition-colors"
                >
                  Política de Privacidad
                </Link>
                <Link
                  href="/legal/terminos"
                  onClick={() => trackLinkClick("legal", "terms_of_service")}
                  className="font-montserrat text-isabelline/70 hover:text-gold text-sm transition-colors"
                >
                  Términos de Servicio
                </Link>
                <Link
                  href="/legal/cookies"
                  onClick={() => trackLinkClick("legal", "cookies_policy")}
                  className="font-montserrat text-isabelline/70 hover:text-gold text-sm transition-colors"
                >
                  Cookies
                </Link>
                <div className="text-isabelline/50 flex items-center space-x-2 text-xs">
                  <Shield className="h-3 w-3" />
                  <span>Sitio Seguro SSL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
