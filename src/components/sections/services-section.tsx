"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SectionWatermark } from "@/components/brand/eventify-watermark"
import { scrollToSection, trackButtonClick } from "@/lib/utils"
import {
  Music,
  PlayIcon as Stage,
  Truck,
  Mic,
  Monitor,
  Users,
  Lightbulb,
  Settings,
  ArrowRight,
  CheckCircle,
  Sparkles,
} from "lucide-react"

export function ServicesSection() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      icon: Music,
      title: "Sonido Profesional",
      description:
        "Sistemas de audio de alta calidad para eventos de cualquier escala",
      features: [
        "Equipos de última generación",
        "Técnicos especializados",
        "Sonido cristalino",
        "Cobertura completa",
      ],
      gradient: "from-gold via-yellow-400 to-amber-400",
      shadowColor: "shadow-gold/20",
    },
    {
      icon: Stage,
      title: "Tarimas y Escenarios",
      description:
        "Estructuras seguras y versátiles para presentaciones memorables",
      features: [
        "Diseños personalizados",
        "Montaje profesional",
        "Estructuras seguras",
        "Diferentes tamaños",
      ],
      gradient: "from-yinmn-blue via-blue-400 to-cyan-400",
      shadowColor: "shadow-blue-400/20",
    },
    {
      icon: Truck,
      title: "Logística Integral",
      description: "Coordinación completa de transporte y montaje de equipos",
      features: [
        "Transporte especializado",
        "Montaje y desmontaje",
        "Coordinación total",
        "Puntualidad garantizada",
      ],
      gradient: "from-oxford-blue via-indigo-400 to-purple-400",
      shadowColor: "shadow-indigo-400/20",
    },
    {
      icon: Mic,
      title: "Microfonía Avanzada",
      description:
        "Sistemas de microfonía inalámbrica y cableada de alta fidelidad",
      features: [
        "Micrófonos inalámbricos",
        "Sistemas de conferencia",
        "Audio limpio",
        "Múltiples canales",
      ],
      gradient: "from-gold via-orange-400 to-red-400",
      shadowColor: "shadow-orange-400/20",
    },
    {
      icon: Monitor,
      title: "Pantallas y Proyección",
      description:
        "Soluciones visuales impactantes para presentaciones y entretenimiento",
      features: [
        "Pantallas LED gigantes",
        "Proyección HD",
        "Contenido dinámico",
        "Visibilidad perfecta",
      ],
      gradient: "from-yinmn-blue via-cyan-400 to-teal-400",
      shadowColor: "shadow-cyan-400/20",
    },
    {
      icon: Lightbulb,
      title: "Iluminación Escénica",
      description:
        "Diseño de iluminación profesional que crea atmósferas únicas",
      features: [
        "Luces LED inteligentes",
        "Efectos especiales",
        "Diseño personalizado",
        "Control profesional",
      ],
      gradient: "from-gold via-amber-400 to-yellow-300",
      shadowColor: "shadow-amber-400/20",
    },
  ]

  return (
    <section
      id="servicios"
      className="from-background via-background/98 to-background/95 relative overflow-hidden bg-gradient-to-br py-24"
    >
      {/* Eventify Watermark - Desktop Only */}
      <SectionWatermark />

      {/* Animated Wave Transition from Hero Section */}
      <div className="absolute top-0 right-0 left-0 h-24 overflow-hidden">
        <svg
          className="text-background/40 dark:text-background/20 absolute bottom-0 left-0 h-24 w-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C150,120 350,0 600,60 C850,120 1050,0 1200,60 L1200,0 L0,0 Z"
            fill="currentColor"
            className="animate-pulse duration-[4s]"
          />
        </svg>
        <svg
          className="text-background/60 dark:text-background/40 absolute bottom-0 left-0 h-24 w-full"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C200,100 400,20 600,40 C800,100 1000,20 1200,40 L1200,0 L0,0 Z"
            fill="currentColor"
            className="animate-pulse duration-[6s]"
            style={{ animationDelay: "2s" }}
          />
        </svg>
      </div>

      {/* Enhanced Gradient Transition */}
      <div className="from-background/95 via-background/90 absolute top-0 right-0 left-0 h-24 bg-gradient-to-b to-transparent"></div>

      {/* Subtle Background Pattern - Works in both light and dark */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,hsl(var(--primary))_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,hsl(var(--accent))_0%,transparent_50%)]" />
      </div>

      {/* Enhanced Dark Mode Effects */}
      <div className="absolute inset-0 opacity-0 dark:opacity-[0.12]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.1)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,hsl(var(--primary)/0.05)_60deg,transparent_120deg,hsl(var(--accent)/0.05)_180deg,transparent_240deg,hsl(var(--primary)/0.05)_300deg,transparent_360deg)]" />
        <div className="absolute top-0 left-0 h-full w-full bg-[linear-gradient(45deg,transparent_30%,hsl(var(--primary)/0.02)_50%,transparent_70%)]" />
      </div>

      {/* Smooth Section Transition */}
      <div className="via-border/20 absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent to-transparent"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Enhanced Section Header */}
        <div className="mb-20 text-center">
          <div className="border-primary/20 bg-primary/5 dark:border-primary/30 dark:bg-primary/10 font-montserrat text-primary mb-8 inline-flex items-center space-x-3 rounded-full border px-8 py-4 text-sm font-bold shadow-lg backdrop-blur-xl">
            <Settings className="h-5 w-5" />
            <span>Nuestros Servicios</span>
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <h2 className="font-playful from-foreground via-foreground/90 to-foreground mb-8 bg-gradient-to-r bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            Soluciones Integrales
          </h2>
          <p className="font-montserrat text-muted-foreground mx-auto max-w-4xl text-xl leading-relaxed md:text-2xl">
            Desde la planificación hasta la ejecución, ofrecemos todos los
            servicios técnicos y logísticos necesarios para hacer de tu evento
            una experiencia inolvidable.
          </p>
        </div>

        {/* Enhanced Services Grid */}
        <div className="mb-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={service.title}
                className={`group bg-card/60 hover:bg-card/80 hover:shadow-primary/10 cursor-pointer overflow-hidden border-0 backdrop-blur-xl transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl ${
                  activeService === index
                    ? `ring-primary shadow-primary/20 scale-105 shadow-2xl ring-2`
                    : ""
                } shadow-lg`}
                onClick={() => setActiveService(index)}
              >
                <CardContent className="relative p-8">
                  {/* Gradient Background */}
                  <div
                    className={`absolute top-0 right-0 h-32 w-32 bg-gradient-to-br ${service.gradient} rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-20 dark:opacity-15 dark:group-hover:opacity-25`}
                  />

                  <div
                    className={`h-20 w-20 rounded-3xl bg-gradient-to-br ${service.gradient} group-hover:shadow-primary/20 relative z-10 mb-8 flex items-center justify-center shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-2xl`}
                  >
                    <IconComponent className="h-10 w-10 text-white drop-shadow-lg" />
                  </div>

                  <h3 className="font-playful text-card-foreground group-hover:text-foreground mb-4 text-2xl font-bold transition-colors">
                    {service.title}
                  </h3>

                  <p className="font-montserrat text-muted-foreground mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mb-8 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="font-montserrat text-muted-foreground group-hover:text-card-foreground flex items-center space-x-3 text-sm transition-colors"
                      >
                        <div
                          className={`h-6 w-6 rounded-full bg-gradient-to-r ${service.gradient} flex flex-shrink-0 items-center justify-center shadow-md`}
                        >
                          <CheckCircle className="h-3 w-3 text-white" />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant="ghost"
                    className="group/btn font-montserrat text-muted-foreground hover:border-primary/30 hover:bg-primary/10 hover:text-foreground w-full rounded-xl border-2 border-transparent font-bold transition-all duration-300"
                    onClick={() => {
                      scrollToSection("contacto")
                      trackButtonClick(
                        "info",
                        "services",
                        `mas_info_${services[activeService].title.toLowerCase().replace(/\s+/g, "_")}`
                      )
                    }}
                  >
                    Más información
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Enhanced Planning Section */}
        <div className="from-muted/50 via-muted/30 to-background/50 border-border/50 relative overflow-hidden rounded-3xl border bg-gradient-to-br p-12 shadow-2xl backdrop-blur-xl md:p-16">
          {/* Background Effects */}
          <div className="from-primary/5 to-accent/5 absolute inset-0 bg-gradient-to-br via-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,hsl(var(--primary)/0.1),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,hsl(var(--accent)/0.1),transparent_70%)]" />

          {/* Dark Mode Enhancement */}
          <div className="absolute inset-0 opacity-0 dark:opacity-40">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.15),transparent_50%)]" />
            <div className="absolute top-0 left-0 h-full w-full bg-[linear-gradient(45deg,transparent_30%,hsl(var(--primary)/0.08)_50%,transparent_70%)]" />
          </div>

          <div className="relative z-10 grid items-center justify-center gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="text-center lg:text-left">
              <div className="border-primary/20 bg-primary/10 font-montserrat text-primary mb-8 inline-flex items-center space-x-3 rounded-full border px-6 py-3 text-sm font-bold shadow-lg backdrop-blur-xl">
                <Users className="h-5 w-5" />
                <span>Planificación Integral</span>
              </div>

              <h3 className="font-playful from-foreground via-primary to-foreground mb-8 bg-gradient-to-r bg-clip-text text-4xl leading-tight font-black text-transparent md:text-5xl">
                Te Acompañamos en Todo el Proceso
              </h3>

              <p className="font-montserrat text-muted-foreground mb-10 text-xl leading-relaxed">
                No solo proporcionamos equipos, somos tus aliados estratégicos
                desde la idea inicial hasta la celebración final. Nuestro equipo
                de expertos te guía en cada paso.
              </p>

              <div className="flex justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="group from-primary via-primary/90 to-primary font-montserrat text-primary-foreground hover:from-primary/90 hover:via-primary/80 hover:to-primary/90 hover:shadow-primary/25 transform rounded-2xl bg-gradient-to-r px-10 py-6 text-lg font-bold shadow-2xl transition-all duration-300 hover:scale-105"
                  onClick={() => {
                    scrollToSection("contacto")
                    trackButtonClick(
                      "planning",
                      "services",
                      "iniciar_planificacion"
                    )
                  }}
                >
                  Iniciar Planificación
                  <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {[
                "Asesoría personalizada desde la conceptualización",
                "Coordinación de proveedores y servicios",
                "Gestión de permisos y documentación",
                "Cronograma detallado de actividades",
                "Supervisión técnica durante el evento",
                "Soporte post-evento y evaluación",
              ].map((service, index) => (
                <div
                  key={service}
                  className="group border-border/30 bg-card/50 hover:bg-card/70 hover:shadow-primary/10 flex items-center space-x-3 rounded-xl border p-4 shadow-lg backdrop-blur-xl transition-all duration-300 hover:shadow-xl sm:space-x-4 sm:rounded-2xl sm:p-6"
                >
                  <div className="from-primary to-primary/80 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r shadow-lg transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
                    <span className="font-montserrat text-primary-foreground text-xs font-black sm:text-sm">
                      {index + 1}
                    </span>
                  </div>
                  <p className="font-montserrat text-card-foreground text-sm leading-relaxed font-medium sm:text-base">
                    {service}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
