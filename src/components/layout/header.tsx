"use client"

import { useState, useEffect, useCallback, useMemo, useRef } from "react"
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  MessageCircle,
  Mail,
  Clock,
  MapPin,
  ExternalLink,
  Users,
  Settings,
  Heart,
  Star,
  Sparkles,
} from "lucide-react"
import * as Tooltip from "@radix-ui/react-tooltip"
import { Button } from "@/components/ui/button"
import { EventifyLogo } from "@/components/brand/eventify-logo"
import { EnterpriseThemeToggle } from "@/components/ui/theme-toggle"
import { CONTACT_INFO } from "@/constants"
import {
  formatColombianPhone,
  cn,
  scrollToSection,
  openWhatsApp,
  makePhoneCall,
  trackButtonClick,
} from "@/lib/utils"

// =====================================================
// TYPES & INTERFACES
// =====================================================

interface NavigationItem {
  readonly href: string
  readonly label: string
  readonly description: string
  readonly icon?: React.ReactNode
}

interface AnalyticsEvent {
  readonly action: string
  readonly category: string
  readonly label?: string
  readonly value?: number
}

interface BusinessHours {
  readonly isOpen: boolean
  readonly nextChange: string
  readonly currentPeriod: string
}

interface BusinessStatusProps {
  readonly businessHours: BusinessHours
}

interface ContactDropdownProps {
  readonly isOpen: boolean
  readonly onToggle: () => void
  readonly onClose: () => void
  readonly trackEvent: (event: AnalyticsEvent) => void
}

interface NavigationItemProps {
  readonly item: NavigationItem
  readonly trackEvent: (event: AnalyticsEvent) => void
}

// =====================================================
// CUSTOM HOOKS
// =====================================================

/**
 * Hook to determine business status based on Colombian timezone
 */
function useBusinessHours(): BusinessHours {
  const [businessStatus, setBusinessStatus] = useState<BusinessHours>({
    isOpen: false,
    nextChange: "",
    currentPeriod: "",
  })

  useEffect(() => {
    const getWeekdayStatus = (currentTime: number) => {
      const openTime = 8 * 60 // 8:00 AM
      const closeTime = 18 * 60 // 6:00 PM

      if (currentTime >= openTime && currentTime < closeTime) {
        return {
          isOpen: true,
          currentPeriod: "Horario de Oficina",
          nextChange: "Cierra a las 18:00",
        }
      }

      return {
        isOpen: false,
        currentPeriod: "Fuera de Horario",
        nextChange:
          currentTime < openTime
            ? "Abre a las 8:00 AM"
            : "Abre mañana a las 8:00 AM",
      }
    }

    const getSaturdayStatus = (currentTime: number) => {
      const openTime = 9 * 60 // 9:00 AM
      const closeTime = 14 * 60 // 2:00 PM

      if (currentTime >= openTime && currentTime < closeTime) {
        return {
          isOpen: true,
          currentPeriod: "Horario de Sábado",
          nextChange: "Cierra a las 2:00 PM",
        }
      }

      return {
        isOpen: false,
        currentPeriod: "Cerrado",
        nextChange:
          currentTime < openTime
            ? "Abre a las 9:00 AM"
            : "Abre el lunes a las 8:00 AM",
      }
    }

    const updateBusinessStatus = () => {
      const now = new Date()
      const bogotaTime = new Date(
        now.toLocaleString("en-US", { timeZone: "America/Bogota" })
      )
      const day = bogotaTime.getDay() // 0 = Sunday, 1 = Monday, etc.
      const currentTime = bogotaTime.getHours() * 60 + bogotaTime.getMinutes()

      let status: BusinessHours

      if (day >= 1 && day <= 5) {
        // Monday to Friday
        status = getWeekdayStatus(currentTime)
      } else if (day === 6) {
        // Saturday
        status = getSaturdayStatus(currentTime)
      } else {
        // Sunday
        status = {
          isOpen: false,
          currentPeriod: "Cerrado los Domingos",
          nextChange: "Abre el lunes a las 8:00 AM",
        }
      }

      setBusinessStatus(status)
    }

    updateBusinessStatus()
    const interval = setInterval(updateBusinessStatus, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  return businessStatus
}

/**
 * Hook for analytics tracking
 */
function useAnalytics() {
  const trackEvent = useCallback((event: AnalyticsEvent) => {
    // Track with Google Analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
      })
    }

    // Track with Facebook Pixel
    if (typeof window !== "undefined" && "fbq" in window) {
      const fbq = (window as Record<string, unknown>).fbq as
        | ((
          command: string,
          action: string,
          options?: Record<string, unknown>
        ) => void)
        | undefined
      if (fbq) {
        fbq("track", event.action, {
          category: event.category,
          label: event.label,
        })
      }
    }

    // Development only logging removed - use browser DevTools if needed
  }, [])

  return { trackEvent }
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

/**
 * Format phone number for display
 */
function displayPhoneNumber(phone: string): string {
  return formatColombianPhone(phone) || phone
}

// =====================================================
// SUB-COMPONENTS
// =====================================================

/**
 * Business Status Indicator
 */
function BusinessStatusIndicator({ businessHours }: BusinessStatusProps) {
  return (
    <div className="flex items-center space-x-2">
      <div
        className={cn(
          "h-2 w-2 rounded-full transition-colors duration-300",
          businessHours.isOpen ? "bg-green-500" : "bg-gray-400"
        )}
        aria-label={businessHours.isOpen ? "Abierto ahora" : "Cerrado"}
      />
      <span
        className="font-montserrat text-muted-foreground text-xs"
        title={businessHours.nextChange}
      >
        {businessHours.currentPeriod}
      </span>
    </div>
  )
}

/**
 * Contact Dropdown Component
 */
function ContactDropdown(props: ContactDropdownProps) {
  const { isOpen, onToggle, onClose, trackEvent } = props
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen, onClose])

  const handleContactClick = (contactType: string, contactMethod: string) => {
    trackButtonClick(contactMethod, "contact", contactType)
    trackEvent({
      action: "contact_click",
      category: "header",
      label: `${contactType}_${contactMethod}`,
    })
    onClose()
  }

  const handlePhoneClick = (phone: string, type: string) => {
    makePhoneCall(phone)
    handleContactClick(type, "phone")
  }

  const handleWhatsAppClick = (phone: string, type: string) => {
    openWhatsApp(phone, whatsappMessage)
    handleContactClick(type, "whatsapp")
  }

  const whatsappMessage =
    "Hola! Me gustaría cotizar un evento. ¿Podrían ayudarme?"

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={onToggle}
        className="text-foreground hover:text-primary flex items-center space-x-2 transition-colors"
        aria-expanded={isOpen ? "true" : "false"}
        aria-haspopup="true"
        aria-label="Opciones de contacto"
      >
        <Phone className="h-4 w-4" />
        <span className="font-montserrat text-sm">
          {displayPhoneNumber(CONTACT_INFO.main.phone)}
        </span>
        <ChevronDown
          className={cn(
            "h-3 w-3 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div className="bg-background/95 border-border absolute top-full right-0 z-50 mt-2 w-80 rounded-lg border p-4 shadow-lg backdrop-blur-md">
          <div className="space-y-4">
            {/* Main Contact */}
            <div>
              <h4 className="font-montserrat text-foreground mb-2 flex items-center text-sm font-semibold">
                <Phone className="mr-2 h-4 w-4" />
                Contacto Principal
              </h4>
              <div className="space-y-2 text-sm">
                <button
                  onClick={() =>
                    handlePhoneClick(CONTACT_INFO.main.phone, "main")
                  }
                  className="text-muted-foreground hover:text-primary flex w-full items-center space-x-2 text-left transition-colors"
                >
                  <Phone className="h-3 w-3" />
                  <span>{displayPhoneNumber(CONTACT_INFO.main.phone)}</span>
                </button>
                <button
                  onClick={() =>
                    handleWhatsAppClick(CONTACT_INFO.main.whatsapp, "main")
                  }
                  className="text-muted-foreground flex w-full items-center space-x-2 text-left transition-colors hover:text-green-600"
                >
                  <MessageCircle className="h-3 w-3" />
                  <span>WhatsApp Business</span>
                  <ExternalLink className="h-3 w-3" />
                </button>
                <a
                  href={`mailto:${CONTACT_INFO.main.email}`}
                  onClick={() => handleContactClick("main", "email")}
                  className="text-muted-foreground hover:text-primary flex items-center space-x-2 transition-colors"
                >
                  <Mail className="h-3 w-3" />
                  <span>{CONTACT_INFO.main.email}</span>
                </a>
              </div>
            </div>

            {/* Sales Contact */}
            <div className="border-border border-t pt-3">
              <h4 className="font-montserrat text-foreground mb-2 flex items-center text-sm font-semibold">
                <Users className="mr-2 h-4 w-4" />
                Ventas y Cotizaciones
              </h4>
              <div className="space-y-2 text-sm">
                <button
                  onClick={() =>
                    handlePhoneClick(CONTACT_INFO.sales.phone, "sales")
                  }
                  className="text-muted-foreground hover:text-primary flex w-full items-center space-x-2 text-left transition-colors"
                >
                  <Phone className="h-3 w-3" />
                  <span>{displayPhoneNumber(CONTACT_INFO.sales.phone)}</span>
                </button>
                <a
                  href={`mailto:${CONTACT_INFO.sales.email}`}
                  onClick={() => handleContactClick("sales", "email")}
                  className="text-muted-foreground hover:text-primary flex items-center space-x-2 transition-colors"
                >
                  <Mail className="h-3 w-3" />
                  <span>{CONTACT_INFO.sales.email}</span>
                </a>
              </div>
            </div>

            {/* Support Contact */}
            <div className="border-border border-t pt-3">
              <h4 className="font-montserrat text-foreground mb-2 flex items-center text-sm font-semibold">
                <Settings className="mr-2 h-4 w-4" />
                Soporte Técnico
              </h4>
              <div className="space-y-2 text-sm">
                <button
                  onClick={() =>
                    handlePhoneClick(CONTACT_INFO.support.phone, "support")
                  }
                  className="text-muted-foreground hover:text-primary flex w-full items-center space-x-2 text-left transition-colors"
                >
                  <Phone className="h-3 w-3" />
                  <span>{displayPhoneNumber(CONTACT_INFO.support.phone)}</span>
                </button>
                <span className="text-muted-foreground text-xs">
                  {CONTACT_INFO.availability.event_support}
                </span>
              </div>
            </div>

            {/* Business Hours */}
            <div className="border-border border-t pt-3">
              <h4 className="font-montserrat text-foreground mb-2 flex items-center text-sm font-semibold">
                <Clock className="mr-2 h-4 w-4" />
                Horarios de Atención
              </h4>
              <div className="text-muted-foreground space-y-1 text-xs">
                <div>{CONTACT_INFO.availability.customer_service}</div>
                <div className="text-green-600">
                  {CONTACT_INFO.availability.event_support}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Navigation Item with Tooltip
 */
function NavigationItem(props: NavigationItemProps) {
  const { item, trackEvent } = props
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const sectionId = item.href.replace("#", "")
    scrollToSection(sectionId)
    trackButtonClick("navigation", "header", item.label)
    trackEvent({
      action: "navigation_click",
      category: "header",
      label: item.label,
    })
  }

  return (
    <Tooltip.Provider delayDuration={300}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            onClick={handleClick}
            className="group font-montserrat text-foreground hover:text-primary hover:bg-accent/10 relative rounded-lg p-2 font-medium transition-all duration-300"
            title={item.description}
          >
            {/* Mobile: Show icon + text */}
            <span className="flex items-center space-x-2 md:hidden">
              {item.icon}
              <span>{item.label}</span>
            </span>

            {/* Desktop: Show only icon */}
            <span className="hidden h-6 w-6 items-center justify-center md:flex">
              {item.icon}
            </span>
          </button>
        </Tooltip.Trigger>

        {/* Tooltip content - only visible on desktop */}
        <Tooltip.Portal>
          <Tooltip.Content
            className="bg-background/95 border-border animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 z-50 hidden rounded-lg border px-3 py-2 shadow-lg backdrop-blur-md md:block"
            sideOffset={8}
          >
            <div className="text-foreground text-sm font-medium">
              {item.label}
            </div>
            <div className="text-muted-foreground text-xs">
              {item.description}
            </div>
            <Tooltip.Arrow className="fill-border" />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

// =====================================================
// MAIN COMPONENT
// =====================================================

export function Header() {
  // State management
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)

  // Custom hooks
  const businessHours = useBusinessHours()
  const { trackEvent } = useAnalytics()

  // Navigation items with descriptions
  const navigationItems: NavigationItem[] = useMemo(
    () => [
      {
        href: "#servicios",
        label: "Servicios",
        description: "Audio, Staging, Logística y más",
        icon: <Star className="h-4 w-4" />,
      },
      {
        href: "#nosotros",
        label: "Nosotros",
        description: "Conoce nuestro equipo y valores",
        icon: <Heart className="h-4 w-4" />,
      },
      {
        href: "#equipos",
        label: "Equipos",
        description: "Tecnología profesional JBL, Meyer Sound",
        icon: <Settings className="h-4 w-4" />,
      },
      {
        href: "#testimonios",
        label: "Testimonios",
        description: "Experiencias de nuestros clientes",
        icon: <Users className="h-4 w-4" />,
      },
      {
        href: "#contacto",
        label: "Contacto",
        description: "Ubícanos en El Poblado, Medellín",
        icon: <MapPin className="h-4 w-4" />,
      },
    ],
    []
  )

  // Scroll effect with debouncing
  useEffect(() => {
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY
          setIsScrolled(scrollY > 50)

          // Track scroll engagement
          if (scrollY > 100) {
            trackEvent({
              action: "scroll_engagement",
              category: "user_behavior",
              value: Math.floor(scrollY / 100),
            })
          }

          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [trackEvent])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
        setIsContactOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Memoized handlers
  const toggleMobileMenu = useCallback(() => {
    setIsMenuOpen((prev) => {
      const newValue = !prev
      trackEvent({
        action: newValue ? "mobile_menu_open" : "mobile_menu_close",
        category: "header",
      })
      return newValue
    })
  }, [trackEvent])

  const toggleContactDropdown = useCallback(() => {
    setIsContactOpen((prev) => !prev)
  }, [])

  const closeContactDropdown = useCallback(() => {
    setIsContactOpen(false)
  }, [])

  const handleCTAClick = useCallback(() => {
    scrollToSection("contacto")
    trackButtonClick("cta", "conversion", "cotizar_evento_header")
    trackEvent({
      action: "cta_click",
      category: "conversion",
      label: "cotizar_evento_header",
    })
  }, [trackEvent])

  const whatsappMessage =
    "Hola! Me gustaría cotizar un evento. ¿Podrían ayudarme?"

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/95 border-border border-b shadow-lg backdrop-blur-md"
          : "bg-transparent"
      )}
      role="banner"
    >
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="bg-primary text-primary-foreground sr-only z-[100] rounded-md px-4 py-2 focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
      >
        Ir al contenido principal
      </a>

      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <EventifyLogo />
            <div className="hidden sm:block">
              <BusinessStatusIndicator businessHours={businessHours} />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center space-x-8 lg:flex"
            role="navigation"
            aria-label="Navegación principal"
          >
            {navigationItems.map((item) => (
              <NavigationItem
                key={item.href}
                item={item}
                trackEvent={trackEvent}
              />
            ))}
          </nav>

          {/* Desktop Contact & Actions */}
          <div className="hidden items-center space-x-4 lg:flex">
            <ContactDropdown
              isOpen={isContactOpen}
              onToggle={toggleContactDropdown}
              onClose={closeContactDropdown}
              trackEvent={trackEvent}
            />

            {/* CTA Buttons - Responsive Layout */}
            <div className="flex items-center space-x-3">
              {/* Descubre Más Button - Only on large screens */}
              <Button
                onClick={() => {
                  scrollToSection("servicios")
                  trackButtonClick(
                    "discover",
                    "navigation",
                    "descubre_mas_header"
                  )
                  trackEvent({
                    action: "click",
                    category: "navigation",
                    label: "descubre_mas_header",
                  })
                }}
                variant="outline"
                className="border-primary/20 text-primary hover:bg-primary/10 hover:border-primary/40 group relative hidden overflow-hidden font-medium transition-all duration-300 hover:scale-105 xl:flex"
                aria-label="Descubrir más sobre los servicios de Eventify"
              >
                <Sparkles className="mr-2 h-4 w-4 transition-transform group-hover:rotate-12" />
                <span className="hidden xl:inline">Descubre más</span>
              </Button>

              {/* Main CTA Button */}
              <Button
                onClick={handleCTAClick}
                className="bg-primary font-montserrat text-primary-foreground hover:bg-primary/90 font-semibold transition-all duration-300 hover:scale-105"
                aria-label="Solicitar cotización de evento"
              >
                <span className="hidden sm:inline">Cotizar Evento</span>
                <span className="sm:hidden">Cotizar</span>
              </Button>

              <EnterpriseThemeToggle />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="text-foreground hover:text-primary focus:ring-primary rounded-md p-2 transition-colors focus:ring-2 focus:outline-none lg:hidden"
            aria-expanded={isMenuOpen ? "true" : "false"}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Enhanced Mobile Menu */}
        {isMenuOpen && (
          <nav
            id="mobile-menu"
            className="bg-background/95 border-border mt-2 rounded-lg border p-4 backdrop-blur-md lg:hidden"
            aria-label="Menú móvil"
          >
            <nav className="flex flex-col space-y-4">
              {/* Business Status for Mobile */}
              <div className="sm:hidden">
                <BusinessStatusIndicator businessHours={businessHours} />
              </div>

              {/* Navigation Links */}
              {navigationItems.map((item) => (
                <button
                  key={item.href}
                  className="font-montserrat text-foreground hover:text-primary hover:bg-muted/50 flex w-full items-center space-x-2 rounded-md p-2 text-left transition-colors"
                  onClick={() => {
                    const sectionId = item.href.replace("#", "")
                    scrollToSection(sectionId)
                    setIsMenuOpen(false)
                    trackButtonClick("navigation", "mobile", item.label)
                    trackEvent({
                      action: "mobile_navigation_click",
                      category: "header",
                      label: item.label,
                    })
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}

              {/* Enhanced Contact Section */}
              <div className="border-border space-y-4 border-t pt-4">
                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      makePhoneCall(CONTACT_INFO.main.phone)
                      trackEvent({
                        action: "mobile_phone_click",
                        category: "contact",
                      })
                    }}
                    className="bg-muted/50 hover:bg-muted flex items-center justify-center space-x-2 rounded-md p-3 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="text-sm font-medium">Llamar</span>
                  </button>

                  <button
                    onClick={() => {
                      openWhatsApp(CONTACT_INFO.main.whatsapp, whatsappMessage)
                      trackEvent({
                        action: "mobile_whatsapp_click",
                        category: "contact",
                      })
                    }}
                    className="flex items-center justify-center space-x-2 rounded-md bg-green-600/10 p-3 text-green-600 transition-colors hover:bg-green-600/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">WhatsApp</span>
                  </button>
                </div>

                {/* Contact Details */}
                <div className="space-y-2 text-center">
                  <div className="text-muted-foreground text-sm">
                    {displayPhoneNumber(CONTACT_INFO.main.phone)}
                  </div>
                  <div className="text-muted-foreground text-xs">
                    {CONTACT_INFO.availability.customer_service}
                  </div>
                </div>

                {/* Theme Toggle and CTA */}
                <div className="space-y-3">
                  {/* Descubre Más Button for Mobile */}
                  <Button
                    onClick={() => {
                      scrollToSection("servicios")
                      setIsMenuOpen(false)
                      trackButtonClick(
                        "discover",
                        "mobile",
                        "descubre_mas_mobile"
                      )
                      trackEvent({
                        action: "click",
                        category: "navigation",
                        label: "descubre_mas_mobile",
                      })
                    }}
                    variant="outline"
                    className="border-primary/20 text-primary hover:bg-primary/10 hover:border-primary/40 w-full font-medium transition-all duration-300"
                    aria-label="Descubrir más sobre los servicios de Eventify"
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    Descubre más
                  </Button>

                  <div className="flex items-center justify-between">
                    <EnterpriseThemeToggle />
                    <Button
                      onClick={() => {
                        setIsMenuOpen(false)
                        handleCTAClick()
                      }}
                      className="bg-primary font-montserrat text-primary-foreground hover:bg-primary/90 ml-4 flex-1 font-semibold"
                    >
                      Cotizar Evento
                    </Button>
                  </div>
                </div>
              </div>
            </nav>
          </nav>
        )}
      </div>
    </header>
  )
}
