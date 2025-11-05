/**
 * @fileoverview Enterprise Card System for Eventify - Professional Event Services
 * Comprehensive card components with Colombian business integration
 * Advanced analytics, accessibility, and performance optimizations
 *
 * @author Eventify Team
 * @version 3.0.0 Enterprise
 * @since 2025
 * @copyright Eventify SAS - Medellín, Colombia
 */

"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { type VariantProps, cva } from "class-variance-authority"
import {
  // Business Icons
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  MapPin,
  Clock,
  Star,
  DollarSign,
  Users,
  Briefcase,
  Camera,
  Settings,
  TrendingUp,
  Shield,
  CheckCircle,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { CONTACT_INFO, SERVICES } from "@/constants"

// =====================================================
// Enterprise Analytics Type Guards
// =====================================================

// Type guards for analytics functions
const hasGoogleAnalytics = (
  win: Window
): win is Window & {
  gtag: (
    command: string,
    targetId: string,
    config?: Record<string, unknown>
  ) => void
} => {
  return (
    "gtag" in win &&
    typeof (win as unknown as { gtag?: unknown }).gtag === "function"
  )
}

const hasFacebookPixel = (
  win: Window
): win is Window & {
  fbq: (command: string, event: string, data?: Record<string, unknown>) => void
} => {
  return (
    "fbq" in win &&
    typeof (win as unknown as { fbq?: unknown }).fbq === "function"
  )
}

// =====================================================
// ANALYTICS INTEGRATION
// =====================================================

/**
 * Enterprise analytics tracking for card interactions
 * Supports Google Analytics 4 and Facebook Pixel
 */
interface AnalyticsEvent {
  event_name: string
  event_category: "engagement" | "conversion" | "navigation" | "contact"
  card_variant?: string
  card_content?: string
  service_type?: string
  interaction_type?: string
  value?: number
  currency?: "COP"
}

const trackCardEvent = (analyticsEvent: AnalyticsEvent): void => {
  try {
    // Google Analytics 4 with enterprise type safety
    if (typeof window !== "undefined" && hasGoogleAnalytics(window)) {
      window.gtag("event", analyticsEvent.event_name, {
        event_category: analyticsEvent.event_category,
        card_variant: analyticsEvent.card_variant,
        card_content: analyticsEvent.card_content,
        service_type: analyticsEvent.service_type,
        interaction_type: analyticsEvent.interaction_type,
        value: analyticsEvent.value,
        currency: analyticsEvent.currency || "COP",
      })
    }

    // Facebook Pixel with enterprise type safety
    if (typeof window !== "undefined" && hasFacebookPixel(window)) {
      window.fbq("track", "ViewContent", {
        content_type: "card",
        content_category: analyticsEvent.event_category,
        content_name: analyticsEvent.card_content,
        value: analyticsEvent.value,
        currency: analyticsEvent.currency || "COP",
      })
    }

    // Development logging removed - use browser DevTools if needed
  } catch (error) {
    // Silent fail in production
    if (process.env.NODE_ENV === "development") {
      console.warn("Analytics tracking failed:", error)
    }
  }
}

// =====================================================
// CARD VARIANT SYSTEM (CVA)
// =====================================================

const cardVariants = cva(
  "rounded-lg border transition-all duration-300 ease-in-out relative overflow-hidden group",
  {
    variants: {
      variant: {
        // Standard variants
        default: "bg-card text-card-foreground shadow-sm hover:shadow-md",
        outline: "border-2 bg-transparent hover:bg-accent/5",
        ghost: "border-transparent bg-transparent hover:bg-accent/10",
        filled: "bg-primary text-primary-foreground shadow-lg hover:shadow-xl",

        // Business-specific variants
        service:
          "bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800 hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-900 dark:hover:to-blue-800",
        testimonial:
          "bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-900 border-green-200 dark:border-emerald-800 hover:shadow-emerald-200/50 dark:hover:shadow-emerald-900/50",
        equipment:
          "bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800 hover:scale-[1.02]",
        pricing:
          "bg-gradient-to-br from-amber-50 to-yellow-100 dark:from-amber-950 dark:to-yellow-900 border-amber-200 dark:border-yellow-800 hover:shadow-amber-200/50 dark:hover:shadow-yellow-900/50",
        event:
          "bg-gradient-to-br from-rose-50 to-pink-100 dark:from-rose-950 dark:to-pink-900 border-rose-200 dark:border-pink-800 hover:scale-105",
        contact:
          "bg-gradient-to-br from-teal-50 to-cyan-100 dark:from-teal-950 dark:to-cyan-900 border-teal-200 dark:border-cyan-800 hover:shadow-teal-200/50 dark:hover:shadow-cyan-900/50",
        statistic:
          "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-950 dark:to-gray-900 border-slate-200 dark:border-gray-800 hover:bg-gradient-to-br hover:from-slate-100 hover:to-gray-200",

        // Eventify brand variants
        "eventify-gold":
          "bg-gradient-to-br from-amber-400 to-yellow-500 text-white border-amber-500 shadow-amber-300/50 hover:shadow-amber-400/70 hover:scale-[1.02]",
        "eventify-professional":
          "bg-gradient-to-br from-oxford-blue to-yinmn-blue text-white border-oxford-blue shadow-oxford-blue/30 hover:shadow-oxford-blue/50 hover:scale-[1.02]",

        // Status variants
        success:
          "bg-gradient-to-br from-green-500 to-emerald-600 text-white border-green-600 shadow-green-300/50",
        warning:
          "bg-gradient-to-br from-orange-500 to-amber-600 text-white border-orange-600 shadow-orange-300/50",
        error:
          "bg-gradient-to-br from-red-500 to-rose-600 text-white border-red-600 shadow-red-300/50",
        info: "bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-blue-600 shadow-blue-300/50",
      },
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
        xl: "text-xl",
      },
      padding: {
        none: "p-0",
        sm: "p-3",
        md: "p-4",
        lg: "p-6",
        xl: "p-8",
      },
      interactive: {
        true: "cursor-pointer hover:shadow-lg transform transition-transform hover:-translate-y-1",
        false: "",
      },
      magnetic: {
        true: "magnetic-card",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      padding: "lg",
      interactive: false,
      magnetic: false,
    },
  }
)

// =====================================================
// BASE CARD INTERFACES
// =====================================================

interface BaseCardProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
  onCardClick?: () => void
  onCardView?: () => void
  analyticsData?: Partial<AnalyticsEvent>
}

interface CardVariantProps
  extends BaseCardProps,
  VariantProps<typeof cardVariants> { }

// =====================================================
// MAGNETIC EFFECTS SYSTEM
// =====================================================

interface MagneticCardProps {
  strength?: number
  distance?: number
  restoreSpeed?: number
  children: React.ReactNode
  className?: string
}

const MagneticCard: React.FC<MagneticCardProps> = ({
  strength = 0.3,
  distance = 150,
  restoreSpeed = 0.15,
  children,
  className,
}) => {
  const cardRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const card = cardRef.current
    if (!card) return

    let isHovering = false

    const handleMouseMove = (e: MouseEvent) => {
      if (!isHovering) return

      const rect = card.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const deltaX = e.clientX - centerX
      const deltaY = e.clientY - centerY
      const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2)

      if (distance < 150) {
        const moveX = deltaX * strength
        const moveY = deltaY * strength

        card.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.05)`
      }
    }

    const handleMouseEnter = () => {
      isHovering = true
      card.style.transition = "transform 0.1s ease-out"
    }

    const handleMouseLeave = () => {
      isHovering = false
      card.style.transition = `transform ${restoreSpeed}s ease-out`
      card.style.transform = "translate3d(0, 0, 0) scale(1)"
    }

    card.addEventListener("mouseenter", handleMouseEnter)
    card.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mousemove", handleMouseMove)

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter)
      card.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mousemove", handleMouseMove)
    }
  }, [strength, distance, restoreSpeed])

  return (
    <div ref={cardRef} className={className}>
      {children}
    </div>
  )
}

// =====================================================
// CORE CARD COMPONENTS
// =====================================================

const Card = React.forwardRef<HTMLDivElement, CardVariantProps>(
  (
    {
      className,
      variant,
      size,
      padding,
      interactive,
      magnetic,
      asChild = false,
      onCardClick,
      onCardView,
      analyticsData,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "div"
    const magneticRef = React.useRef<HTMLDivElement>(null)
    const viewTrackedRef = React.useRef(false)

    // View tracking with Intersection Observer
    React.useEffect(() => {
      if (!onCardView && !analyticsData) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !viewTrackedRef.current) {
              viewTrackedRef.current = true

              if (onCardView) onCardView()

              if (analyticsData) {
                trackCardEvent({
                  event_name: "card_viewed",
                  event_category: "engagement",
                  card_variant: variant || "default",
                  interaction_type: "view",
                  ...analyticsData,
                })
              }
            }
          })
        },
        { threshold: 0.5 }
      )

      if (magneticRef.current) {
        observer.observe(magneticRef.current)
      }

      return () => observer.disconnect()
    }, [onCardView, analyticsData, variant])

    const handleClick = React.useCallback(() => {
      if (onCardClick) onCardClick()

      if (analyticsData) {
        trackCardEvent({
          event_name: "card_clicked",
          event_category: "engagement",
          card_variant: variant || "default",
          interaction_type: "click",
          ...analyticsData,
        })
      }
    }, [onCardClick, analyticsData, variant])

    const cardElement = (
      <Comp
        ref={ref}
        className={cn(
          cardVariants({ variant, size, padding, interactive, magnetic }),
          className
        )}
        onClick={interactive ? handleClick : undefined}
        {...(interactive && {
          tabIndex: 0,
          "aria-label": "Interactive card",
          "data-interactive": "true",
        })}
        onKeyDown={
          interactive
            ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                handleClick()
              }
            }
            : undefined
        }
        aria-label={
          interactive
            ? `Tarjeta interactiva ${variant} - Presiona Enter para activar`
            : undefined
        }
        {...props}
      />
    )

    if (magnetic) {
      return <MagneticCard className={className}>{cardElement}</MagneticCard>
    }

    return cardElement
  }
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-2xl leading-none font-semibold tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-muted-foreground text-sm", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

// =====================================================
// SPECIALIZED CARD COMPONENTS
// =====================================================

/**
 * ServiceCard - Displays Eventify services with pricing and features
 */
interface ServiceCardProps extends BaseCardProps {
  serviceKey: keyof typeof SERVICES
  showPricing?: boolean
  showEquipment?: boolean
  onServiceInquiry?: (serviceKey: string) => void
}

const ServiceCard = React.forwardRef<HTMLDivElement, ServiceCardProps>(
  (
    {
      serviceKey,
      showPricing = true,
      showEquipment = true,
      onServiceInquiry,
      className,
      ...props
    },
    ref
  ) => {
    const service = SERVICES[serviceKey]
    if (!service) return null

    const handleInquiry = () => {
      if (onServiceInquiry) onServiceInquiry(serviceKey)

      // Create WhatsApp inquiry
      const message = `Hola! Me interesa el servicio de ${service.name}. ¿Podrían brindarme más información?`
      const whatsappUrl = `https://wa.me/${CONTACT_INFO.sales.whatsapp.replace("+", "")}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    }

    // Get service icon based on type
    const getServiceIcon = () => {
      switch (serviceKey) {
        case "AUDIO":
          return Settings
        case "STAGING":
          return Camera
        case "LIGHTING":
          return Star
        default:
          return Settings
      }
    }

    const ServiceIcon = getServiceIcon()

    // Helper function to render service equipment or services list
    const renderServiceItems = () => {
      if ("equipment" in service) {
        return Object.values(service.equipment)
          .flat()
          .slice(0, 3)
          .map((item, index) => (
            <li
              key={`equipment-${String(item).slice(0, 15)}-${index}`}
              className="flex items-center gap-2 text-sm"
            >
              <CheckCircle className="h-4 w-4 text-green-600" />
              {String(item)}
            </li>
          ))
      }

      if ("services" in service && service.services) {
        return service.services.slice(0, 3).map((item, index) => (
          <li
            key={`service-item-${item.slice(0, 15)}-${index}`}
            className="flex items-center gap-2 text-sm"
          >
            <CheckCircle className="h-4 w-4 text-green-600" />
            {item}
          </li>
        ))
      }

      return null
    }

    return (
      <Card
        ref={ref}
        variant="service"
        interactive
        magnetic
        className={cn("transition-transform hover:scale-105", className)}
        analyticsData={{
          event_category: "engagement",
          service_type: serviceKey,
          card_content: service.name,
        }}
        {...props}
      >
        <CardHeader>
          <div className="flex items-center gap-3">
            <ServiceIcon className="h-8 w-8 text-blue-600" />
            <div>
              <CardTitle className="text-xl">{service.name}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {showEquipment && (
            <div className="mb-4">
              <p className="mb-2 text-sm font-medium">
                {"equipment" in service ? "Equipamiento:" : "Servicios:"}
              </p>
              <ul className="space-y-1">{renderServiceItems()}</ul>
            </div>
          )}

          {showPricing && service.pricing && (
            <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950">
              <p className="mb-2 text-sm text-blue-700 dark:text-blue-300">
                Precio desde:
              </p>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                {new Intl.NumberFormat("es-CO", {
                  style: "currency",
                  currency: "COP",
                  minimumFractionDigits: 0,
                }).format(service.pricing.basic.from)}
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-400">
                {service.pricing.basic.description}
              </p>
            </div>
          )}
        </CardContent>

        <CardFooter>
          <button
            onClick={handleInquiry}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
          >
            <MessageSquare className="h-4 w-4" />
            Consultar Precios
          </button>
        </CardFooter>
      </Card>
    )
  }
)
ServiceCard.displayName = "ServiceCard"

/**
 * TestimonialCard - Customer reviews and testimonials
 */
interface TestimonialCardProps extends BaseCardProps {
  customerName: string
  customerRole?: string
  rating: number
  testimonial: string
  eventType?: string
  date?: string
  avatar?: string
}

const TestimonialCard = React.forwardRef<HTMLDivElement, TestimonialCardProps>(
  (
    {
      customerName,
      customerRole,
      rating,
      testimonial,
      eventType,
      date,
      avatar,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <Card
        ref={ref}
        variant="testimonial"
        className={cn("h-full", className)}
        analyticsData={{
          event_category: "engagement",
          card_content: `testimonial_${customerName.toLowerCase().replace(/\s+/g, "_")}`,
          interaction_type: "testimonial_view",
        }}
        {...props}
      >
        <CardHeader>
          <div className="flex items-center gap-3">
            {avatar ? (
              <img
                src={avatar}
                alt={customerName}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-200 dark:bg-green-800">
                <span className="font-semibold text-green-800 dark:text-green-200">
                  {customerName.charAt(0)}
                </span>
              </div>
            )}
            <div className="flex-1">
              <CardTitle className="text-lg">{customerName}</CardTitle>
              {customerRole && (
                <CardDescription>{customerRole}</CardDescription>
              )}
            </div>
          </div>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-4 w-4",
                  i < rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                )}
              />
            ))}
            <span className="text-muted-foreground ml-2 text-sm">
              {rating}/5
            </span>
          </div>
        </CardHeader>

        <CardContent>
          <blockquote className="mb-4 text-sm leading-relaxed italic">
            "{testimonial}"
          </blockquote>

          {(eventType || date) && (
            <div className="text-muted-foreground flex items-center gap-4 text-xs">
              {eventType && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {eventType}
                </span>
              )}
              {date && (
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {date}
                </span>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }
)
TestimonialCard.displayName = "TestimonialCard"

/**
 * EquipmentCard - Audio/staging equipment showcase
 */
interface EquipmentCardProps extends BaseCardProps {
  name: string
  brand: string
  category: string
  specifications?: string[]
  image?: string
  availability: "available" | "rented" | "maintenance"
  pricePerDay?: number
  onRentInquiry?: (equipmentName: string) => void
}

const EquipmentCard = React.forwardRef<HTMLDivElement, EquipmentCardProps>(
  (
    {
      name,
      brand,
      category,
      specifications = [],
      image,
      availability,
      pricePerDay,
      onRentInquiry,
      className,
      ...props
    },
    ref
  ) => {
    const getAvailabilityColor = () => {
      switch (availability) {
        case "available":
          return "text-green-600 bg-green-100 dark:bg-green-900"
        case "rented":
          return "text-orange-600 bg-orange-100 dark:bg-orange-900"
        case "maintenance":
          return "text-red-600 bg-red-100 dark:bg-red-900"
      }
    }

    const getAvailabilityText = () => {
      switch (availability) {
        case "available":
          return "Disponible"
        case "rented":
          return "Rentado"
        case "maintenance":
          return "Mantenimiento"
      }
    }

    const handleRentInquiry = () => {
      if (onRentInquiry) onRentInquiry(name)

      const message = `Hola! Me interesa rentar ${name} de ${brand}. ¿Está disponible?`
      const whatsappUrl = `https://wa.me/${CONTACT_INFO.sales.whatsapp.replace("+", "")}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    }

    return (
      <Card
        ref={ref}
        variant="equipment"
        interactive
        className={cn("group h-full", className)}
        analyticsData={{
          event_category: "engagement",
          card_content: `equipment_${name.toLowerCase().replace(/\s+/g, "_")}`,
          interaction_type: "equipment_view",
        }}
        {...props}
      >
        {image && (
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={image}
              alt={name}
              className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute top-2 right-2">
              <span
                className={cn(
                  "rounded-full px-2 py-1 text-xs font-medium",
                  getAvailabilityColor()
                )}
              >
                {getAvailabilityText()}
              </span>
            </div>
          </div>
        )}

        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg">{name}</CardTitle>
              <CardDescription>
                {brand} • {category}
              </CardDescription>
            </div>
            <Settings className="h-5 w-5 text-purple-600" />
          </div>
        </CardHeader>

        <CardContent>
          {specifications.length > 0 && (
            <ul className="mb-4 space-y-1">
              {specifications.slice(0, 3).map((spec, index) => (
                <li
                  key={`spec-${spec.slice(0, 20)}-${index}`}
                  className="text-muted-foreground text-sm"
                >
                  • {spec}
                </li>
              ))}
            </ul>
          )}

          {pricePerDay && (
            <div className="rounded-lg bg-purple-50 p-3 dark:bg-purple-950">
              <p className="mb-1 text-sm text-purple-700 dark:text-purple-300">
                Precio por día:
              </p>
              <p className="text-xl font-bold text-purple-900 dark:text-purple-100">
                {new Intl.NumberFormat("es-CO", {
                  style: "currency",
                  currency: "COP",
                  minimumFractionDigits: 0,
                }).format(pricePerDay)}
              </p>
            </div>
          )}
        </CardContent>

        <CardFooter>
          <button
            onClick={handleRentInquiry}
            disabled={availability !== "available"}
            className={
              availability === "available"
                ? "flex w-full items-center justify-center gap-2 rounded-md bg-purple-600 px-4 py-2 text-white transition-colors hover:bg-purple-700"
                : "flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-gray-300 px-4 py-2 text-slate-600 transition-colors"
            }
          >
            <MessageSquare className="h-4 w-4" />
            {availability === "available" ? "Consultar Renta" : "No Disponible"}
          </button>
        </CardFooter>
      </Card>
    )
  }
)
EquipmentCard.displayName = "EquipmentCard"

/**
 * PricingCard - Service pricing packages
 */
interface PricingCardProps extends BaseCardProps {
  packageName: string
  price: number
  duration?: string
  features: string[]
  recommended?: boolean
  onSelectPackage?: (packageName: string) => void
}

const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(
  (
    {
      packageName,
      price,
      duration = "evento",
      features,
      recommended = false,
      onSelectPackage,
      className,
      ...props
    },
    ref
  ) => {
    const handleSelectPackage = () => {
      if (onSelectPackage) onSelectPackage(packageName)

      const message = `Hola! Me interesa el paquete ${packageName}. ¿Podrían brindarme más información?`
      const whatsappUrl = `https://wa.me/${CONTACT_INFO.sales.whatsapp.replace("+", "")}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    }

    return (
      <Card
        ref={ref}
        variant={recommended ? "eventify-gold" : "pricing"}
        interactive
        magnetic={recommended}
        className={cn(
          "relative h-full",
          recommended && "border-2 border-yellow-400 shadow-yellow-200/50",
          className
        )}
        analyticsData={{
          event_category: "conversion",
          card_content: `pricing_${packageName.toLowerCase().replace(/\s+/g, "_")}`,
          value: price,
          currency: "COP",
        }}
        {...props}
      >
        {recommended && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 transform">
            <span className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-yellow-900">
              Recomendado
            </span>
          </div>
        )}

        <CardHeader className="text-center">
          <CardTitle className="text-xl">{packageName}</CardTitle>
          <div className="mt-4">
            <span className="text-3xl font-bold">
              {new Intl.NumberFormat("es-CO", {
                style: "currency",
                currency: "COP",
                minimumFractionDigits: 0,
              }).format(price)}
            </span>
            <span className="text-muted-foreground ml-1 text-sm">
              /{duration}
            </span>
          </div>
        </CardHeader>

        <CardContent>
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li
                key={`feature-${feature.slice(0, 20)}-${index}`}
                className="flex items-start gap-2"
              >
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter>
          <button
            onClick={handleSelectPackage}
            className={
              recommended
                ? "flex w-full items-center justify-center gap-2 rounded-md border border-amber-300 bg-white px-4 py-2 font-medium transition-colors hover:bg-gray-50"
                : "flex w-full items-center justify-center gap-2 rounded-md bg-amber-600 px-4 py-2 font-medium text-white transition-colors hover:bg-amber-700"
            }
          >
            <DollarSign className="h-4 w-4" />
            Seleccionar Paquete
          </button>
        </CardFooter>
      </Card>
    )
  }
)
PricingCard.displayName = "PricingCard"

/**
 * EventCard - Showcase past or upcoming events
 */
interface EventCardProps extends BaseCardProps {
  eventName: string
  eventType: string
  date: string
  location: string
  clientName?: string
  images?: string[]
  services?: string[]
  onViewGallery?: (eventName: string) => void
}

const EventCard = React.forwardRef<HTMLDivElement, EventCardProps>(
  (
    {
      eventName,
      eventType,
      date,
      location,
      clientName,
      images = [],
      services = [],
      onViewGallery,
      className,
      ...props
    },
    ref
  ) => {
    const handleViewGallery = () => {
      if (onViewGallery) onViewGallery(eventName)
    }

    return (
      <Card
        ref={ref}
        variant="event"
        interactive
        className={cn("group h-full overflow-hidden", className)}
        analyticsData={{
          event_category: "engagement",
          card_content: `event_${eventName.toLowerCase().replace(/\s+/g, "_")}`,
          interaction_type: "event_view",
        }}
        {...props}
      >
        {images.length > 0 && (
          <div className="relative overflow-hidden">
            <img
              src={images[0]}
              alt={eventName}
              className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-2 left-2 text-white">
              <p className="text-sm font-medium">{eventType}</p>
            </div>
            {images.length > 1 && (
              <div className="absolute top-2 right-2 rounded-full bg-black/50 px-2 py-1 text-xs text-white">
                +{images.length - 1} fotos
              </div>
            )}
          </div>
        )}

        <CardHeader>
          <CardTitle className="line-clamp-2 text-lg">{eventName}</CardTitle>
          <div className="space-y-1">
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4" />
              {date}
            </div>
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4" />
              {location}
            </div>
            {clientName && (
              <div className="text-muted-foreground flex items-center gap-2 text-sm">
                <Users className="h-4 w-4" />
                {clientName}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {services.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Servicios:</p>
              <div className="flex flex-wrap gap-1">
                {services.slice(0, 3).map((service, index) => (
                  <span
                    key={`service-${service.slice(0, 15)}-${index}`}
                    className="rounded-full bg-rose-100 px-2 py-1 text-xs text-rose-700 dark:bg-rose-900 dark:text-rose-300"
                  >
                    {service}
                  </span>
                ))}
                {services.length > 3 && (
                  <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                    +{services.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}
        </CardContent>

        <CardFooter>
          <button
            onClick={handleViewGallery}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-rose-600 px-4 py-2 text-white transition-colors hover:bg-rose-700"
          >
            <Camera className="h-4 w-4" />
            Ver Galería
          </button>
        </CardFooter>
      </Card>
    )
  }
)
EventCard.displayName = "EventCard"

/**
 * ContactCard - Contact information and quick actions
 */
interface ContactCardProps extends BaseCardProps {
  contactType: "main" | "sales" | "support" | "technical"
  showWhatsApp?: boolean
  showPhone?: boolean
  showEmail?: boolean
  customTitle?: string
  customDescription?: string
}

const ContactCard = React.forwardRef<HTMLDivElement, ContactCardProps>(
  (
    {
      contactType,
      showWhatsApp = true,
      showPhone = true,
      showEmail = true,
      customTitle,
      customDescription,
      className,
      ...props
    },
    ref
  ) => {
    const contact = CONTACT_INFO[contactType]
    if (!contact) return null

    const getContactIcon = () => {
      switch (contactType) {
        case "main":
          return Briefcase
        case "sales":
          return DollarSign
        case "support":
          return Shield
        case "technical":
          return Settings
        default:
          return Phone
      }
    }

    const getContactTitle = () => {
      if (customTitle) return customTitle
      switch (contactType) {
        case "main":
          return "Contacto Principal"
        case "sales":
          return "Ventas"
        case "support":
          return "Soporte"
        case "technical":
          return "Técnico"
        default:
          return "Contacto"
      }
    }

    const getContactDescription = () => {
      if (customDescription) return customDescription
      switch (contactType) {
        case "main":
          return "Información general y consultas"
        case "sales":
          return "Cotizaciones y ventas"
        case "support":
          return "Soporte al cliente"
        case "technical":
          return "Soporte técnico especializado"
        default:
          return "Contacto directo"
      }
    }

    const ContactIcon = getContactIcon()

    const handleWhatsApp = () => {
      const message = `Hola! Me contacto desde la página web de Eventify. ¿Podrían ayudarme?`
      const whatsappUrl = `https://wa.me/${contact.whatsapp.replace("+", "")}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    }

    const handlePhone = () => {
      window.location.href = `tel:${contact.phone}`
    }

    const handleEmail = () => {
      window.location.href = `mailto:${contact.email}?subject=Consulta desde Eventify`
    }

    return (
      <Card
        ref={ref}
        variant="contact"
        className={cn("h-full", className)}
        analyticsData={{
          event_category: "contact",
          card_content: `contact_${contactType}`,
          interaction_type: "contact_view",
        }}
        {...props}
      >
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-teal-100 p-2 dark:bg-teal-900">
              <ContactIcon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <CardTitle className="text-lg">{getContactTitle()}</CardTitle>
              <CardDescription>{getContactDescription()}</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {showWhatsApp && (
            <button
              onClick={handleWhatsApp}
              className="flex w-full items-center gap-3 rounded-lg bg-green-50 p-3 transition-colors hover:bg-green-100 dark:bg-green-950 dark:hover:bg-green-900"
            >
              <MessageSquare className="h-5 w-5 text-green-600" />
              <div className="text-left">
                <p className="font-medium text-green-900 dark:text-green-100">
                  WhatsApp
                </p>
                <p className="text-sm text-green-700 dark:text-green-300">
                  {contact.whatsapp}
                </p>
              </div>
            </button>
          )}

          {showPhone && (
            <button
              onClick={handlePhone}
              className="flex w-full items-center gap-3 rounded-lg bg-blue-50 p-3 transition-colors hover:bg-blue-100 dark:bg-blue-950 dark:hover:bg-blue-900"
            >
              <Phone className="h-5 w-5 text-blue-600" />
              <div className="text-left">
                <p className="font-medium text-blue-900 dark:text-blue-100">
                  Teléfono
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {contact.phone}
                </p>
              </div>
            </button>
          )}

          {showEmail && (
            <button
              onClick={handleEmail}
              className="flex w-full items-center gap-3 rounded-lg bg-gray-50 p-3 transition-colors hover:bg-gray-100 dark:bg-gray-950 dark:hover:bg-gray-900"
            >
              <Mail className="h-5 w-5 text-gray-600" />
              <div className="text-left">
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  Email
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {contact.email}
                </p>
              </div>
            </button>
          )}
        </CardContent>
      </Card>
    )
  }
)
ContactCard.displayName = "ContactCard"

/**
 * StatisticCard - Display metrics and statistics
 */
interface StatisticCardProps extends BaseCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  icon?: LucideIcon
  formatAsCurrency?: boolean
}

const StatisticCard = React.forwardRef<HTMLDivElement, StatisticCardProps>(
  (
    {
      title,
      value,
      subtitle,
      trend,
      trendValue,
      icon: Icon,
      formatAsCurrency = false,
      className,
      ...props
    },
    ref
  ) => {
    const formatValue = (val: string | number) => {
      if (formatAsCurrency && typeof val === "number") {
        return new Intl.NumberFormat("es-CO", {
          style: "currency",
          currency: "COP",
          minimumFractionDigits: 0,
        }).format(val)
      }
      return val
    }

    const getTrendColor = () => {
      switch (trend) {
        case "up":
          return "text-green-600"
        case "down":
          return "text-red-600"
        default:
          return "text-gray-600"
      }
    }

    const getTrendIcon = () => {
      switch (trend) {
        case "up":
          return TrendingUp
        case "down":
          return TrendingUp // Will be rotated
        default:
          return null
      }
    }

    const TrendIcon = getTrendIcon()

    return (
      <Card
        ref={ref}
        variant="statistic"
        className={cn("h-full", className)}
        analyticsData={{
          event_category: "engagement",
          card_content: `statistic_${title.toLowerCase().replace(/\s+/g, "_")}`,
          interaction_type: "statistic_view",
        }}
        {...props}
      >
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              {title}
            </CardTitle>
            {Icon && <Icon className="text-muted-foreground h-4 w-4" />}
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-2">
            <p className="text-3xl font-bold">{formatValue(value)}</p>

            {subtitle && (
              <p className="text-muted-foreground text-sm">{subtitle}</p>
            )}

            {trend && trendValue && TrendIcon && (
              <div className="flex items-center gap-1">
                <TrendIcon
                  className={cn(
                    "h-4 w-4",
                    getTrendColor(),
                    trend === "down" && "rotate-180"
                  )}
                />
                <span className={cn("text-sm font-medium", getTrendColor())}>
                  {trendValue}
                </span>
                <span className="text-muted-foreground text-sm">
                  vs mes anterior
                </span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }
)
StatisticCard.displayName = "StatisticCard"

// =====================================================
// EXPORTS
// =====================================================

export {
  // Core components
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,

  // Specialized components
  ServiceCard,
  TestimonialCard,
  EquipmentCard,
  PricingCard,
  EventCard,
  ContactCard,
  StatisticCard,

  // Utility components
  MagneticCard,

  // Types
  type CardVariantProps,
  type ServiceCardProps,
  type TestimonialCardProps,
  type EquipmentCardProps,
  type PricingCardProps,
  type EventCardProps,
  type ContactCardProps,
  type StatisticCardProps,
  type MagneticCardProps,
}
