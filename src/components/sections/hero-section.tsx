"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import {
  Play,
  Star,
  Users,
  Calendar,
  MapPin,
  ArrowRight,
  Sparkles,
  Zap,
  // ChevronLeft, // Disabled - not needed after removing navigation
  // ChevronRight, // Disabled - not needed after removing navigation
} from "lucide-react"
import { ParticleSystem } from "@/components/effects/particle-system"
import { MagneticButton } from "@/components/effects/magnetic-button"
import { MorphingBlob } from "@/components/effects/morphing-blob"
import { AnimatedCounter } from "@/components/effects/animated-counter"
import { HeroWatermark } from "@/components/brand/eventify-watermark"
import { scrollToSection, trackButtonClick } from "@/lib/utils"

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  // Embla Carousel setup with autoplay - Enhanced for smooth infinite loops
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      skipSnaps: false,
      duration: 30, // Optimized for smoother infinite transitions
      dragFree: false, // Ensures snappy transitions for better UX
      containScroll: "trimSnaps", // Smooth scroll containment
      watchDrag: false, // Disable drag interactions - fully automatic carousel
    },
    [
      Autoplay({
        delay: 5000, // Increased to 5s for better readability
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true, // Better accessibility
        jump: false, // Smooth transitions instead of jumps
      }),
    ]
  )

  const heroSlides = [
    {
      title: "Eventos Memorables",
      subtitle: "en Medellín",
      description:
        "Transformamos tus ideas en experiencias inolvidables con tecnología de vanguardia y el compromiso profesional que caracteriza a Eventify en Colombia",
      accent: "Creamos Magia",
      gradient: "from-gold via-yellow-400 to-amber-300",
    },
    {
      title: "Tecnología Profesional",
      subtitle: "para Cada Ocasión",
      description:
        "Equipos de última generación y un equipo experto dedicado a hacer realidad eventos perfectos en Medellín y toda Antioquia",
      accent: "Innovación Total",
      gradient: "from-yinmn-blue via-blue-400 to-cyan-300",
    },
    {
      title: "Tu Aliado Estratégico",
      subtitle: "en Cada Detalle",
      description:
        "Desde la planificación hasta la ejecución, somos tu socio de confianza en el sector eventos de Medellín con más de 3 años de experiencia",
      accent: "Compromiso Real",
      gradient: "from-oxford-blue via-indigo-400 to-purple-300",
    },
  ]

  // Modern image gallery for carousel
  const imageSlides = [
    {
      id: "eventos-corporativos-medellin",
      src: "/eventify1.jpg",
      alt: "Eventos corporativos profesionales en Medellín - Sonido, iluminación y tarimas",
      title: "Eventos Corporativos",
      description: "Tecnología profesional para eventos empresariales",
      category: "Corporativo",
    },
    {
      id: "bodas-eventos-medellin",
      src: "/eventify2.jpg", // You can replace with different images
      alt: "Bodas y eventos sociales en Medellín con equipos profesionales",
      title: "Bodas & Sociales",
      description: "Momentos únicos con equipos de vanguardia",
      category: "Social",
    },
    {
      id: "conciertos-shows-medellin",
      src: "/eventify3.jpg", // You can replace with different images
      alt: "Conciertos y shows en vivo - Equipos profesionales Medellín",
      title: "Conciertos & Shows",
      description: "Producción completa para eventos masivos",
      category: "Entretenimiento",
    },
    {
      id: "conferencias-seminarios-medellin",
      src: "/eventify4.jpg", // You can replace with different images
      alt: "Conferencias y seminarios profesionales en Medellín",
      title: "Conferencias",
      description: "Soluciones audiovisuales para el sector académico",
      category: "Educativo",
    },
  ]

  useEffect(() => {
    setIsLoaded(true)

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setIsReducedMotion(mediaQuery.matches)

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleMotionChange)

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange)
    }
  }, [isReducedMotion])

  // Sync currentSlide with Embla Carousel
  useEffect(() => {
    if (emblaApi) {
      const syncSlides = () => {
        const selectedSnap = emblaApi.selectedScrollSnap()
        // Map 4 image slides to 3 hero text slides using modulo
        setCurrentSlide(selectedSnap % heroSlides.length)
      }

      // Initial sync
      syncSlides()

      // Listen for slide changes
      emblaApi.on("select", syncSlides)

      return () => {
        emblaApi.off("select", syncSlides)
      }
    }
  }, [emblaApi, heroSlides.length])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <header
      className="from-background via-background/95 to-background/90 relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br"
      aria-label="Hero section - Eventify professional events in Medellín"
    >
      {/* Eventify Watermark - Desktop Only */}
      <HeroWatermark />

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
          className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform opacity-10"
          color="hsl(var(--muted))"
        />

        {/* Interactive Spotlight Effect */}
        <div
          className="pointer-events-none absolute h-96 w-96 rounded-full opacity-30 blur-3xl transition-all duration-300 ease-out"
          style={{
            background: `radial-gradient(circle, ${heroSlides[currentSlide].gradient.split(" ")[1]} 0%, transparent 70%)`,
            left: `${mousePosition.x - 192}px`,
            top: `${mousePosition.y - 192}px`,
          }}
          aria-hidden="true"
        />

        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div
            className="absolute inset-0 animate-pulse bg-[linear-gradient(rgba(212,174,47,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(212,174,47,0.3)_1px,transparent_1px)] bg-[size:50px_50px]"
            style={{
              transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
            }}
          />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-20 pb-16 sm:pb-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div
            className={`space-y-5 text-center lg:text-left ${isLoaded ? "animate-fade-in" : "opacity-0"}`}
          >
            {/* Floating Badge with Enhanced Animation */}
            <div className="group font-montserrat text-primary hover:shadow-primary/25 animate-float border-foreground/20 bg-foreground/10 inline-flex items-center space-x-3 rounded-full border px-8 py-4 text-sm font-bold shadow-2xl backdrop-blur-xl transition-all duration-700 hover:-translate-y-1 hover:scale-105 hover:rotate-1 hover:shadow-2xl">
              <MapPin className="text-primary h-5 w-5 transition-colors duration-300 group-hover:animate-bounce group-hover:text-yellow-300" />
              <span className="relative overflow-hidden">
                <span className="relative z-10">Medellín, Antioquia</span>
                <span className="animate-shimmer via-foreground/30 absolute inset-0 bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </span>
              <Sparkles className="h-5 w-5 animate-pulse text-yellow-300 transition-transform duration-500 group-hover:animate-spin" />
            </div>

            {/* Main Title with Typewriter Effect */}
            <div className="space-y-6">
              <div className="space-y-3">
                <p
                  className={`animate-slide-in-left font-montserrat text-primary text-xl font-bold tracking-wider uppercase`}
                >
                  <Zap className="mr-2 inline h-5 w-5 animate-pulse" />
                  {heroSlides[currentSlide].accent}
                </p>
                <h1
                  className={`font-playful bg-gradient-to-r bg-clip-text text-4xl font-black text-transparent md:text-5xl lg:text-6xl ${heroSlides[currentSlide].gradient} animate-scale-in leading-tight`}
                >
                  {heroSlides[currentSlide].title}
                </h1>
                <h2 className="animate-slide-in-right font-playful text-primary text-2xl font-bold md:text-3xl lg:text-4xl">
                  {heroSlides[currentSlide].subtitle}
                </h2>
              </div>

              <p className="animate-fade-in font-montserrat text-foreground/90 w-full max-w-none text-xl leading-relaxed md:text-2xl lg:max-w-4xl xl:max-w-5xl">
                {heroSlides[currentSlide].description}
              </p>
            </div>

            {/* Enhanced Stats with Animated Counters */}
            <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-3 sm:gap-6 lg:gap-8">
              {[
                {
                  id: "eventos-realizados",
                  number: 500,
                  label: "Eventos Realizados",
                  icon: Calendar,
                  suffix: "+",
                },
                {
                  id: "satisfaccion-clientes",
                  number: 98,
                  label: "Satisfacción",
                  icon: Star,
                  suffix: "%",
                },
                {
                  id: "años-experiencia",
                  number: 3,
                  label: "Años Experiencia",
                  icon: Users,
                  suffix: "",
                },
              ].map((stat) => {
                const IconComponent = stat.icon
                return (
                  <div key={stat.id} className="group text-center">
                    <div className="hover:shadow-primary/20 group-hover:animate-glow border-foreground/20 bg-foreground/10 hover:bg-foreground/20 rounded-2xl border p-4 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:rotate-1 sm:rounded-3xl sm:p-6 lg:p-8">
                      <IconComponent
                        className="text-primary mx-auto mb-3 h-8 w-8 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 sm:mb-4 sm:h-10 sm:w-10"
                        aria-hidden="true"
                      />
                      <AnimatedCounter
                        end={stat.number}
                        suffix={stat.suffix}
                        className="font-playful text-foreground mb-1 text-2xl font-black sm:mb-2 sm:text-3xl lg:text-4xl"
                        duration={2500}
                      />
                      <div className="font-montserrat text-foreground/70 text-xs font-medium sm:text-sm">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Magnetic CTA Buttons */}
            <div className="flex flex-col justify-center gap-4 sm:flex-row sm:gap-6 lg:justify-start lg:gap-8">
              <MagneticButton
                size="lg"
                className={`group bg-gradient-to-r ${heroSlides[currentSlide].gradient} animate-glow border-primary/50 font-montserrat text-background hover:border-primary focus:ring-primary focus:ring-offset-background transform rounded-2xl border-2 px-8 py-6 text-lg font-black shadow-2xl transition-all duration-500 hover:shadow-2xl focus:ring-2 focus:ring-offset-2 focus:outline-none sm:rounded-3xl sm:px-10 sm:py-7 sm:text-xl lg:px-12 lg:py-8`}
                aria-label="Schedule your event with Eventify - Professional events in Medellín"
                onClick={() => {
                  scrollToSection("contacto")
                  trackButtonClick("cta", "hero", "planear_mi_evento")
                }}
              >
                <Calendar
                  className="mr-3 h-6 w-6 transition-transform duration-300 group-hover:rotate-12 sm:mr-4 sm:h-7 sm:w-7"
                  aria-hidden="true"
                />
                Planear Mi Evento
                <ArrowRight
                  className="ml-3 h-6 w-6 transition-transform duration-300 group-hover:translate-x-2 sm:ml-4 sm:h-7 sm:w-7"
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                size="lg"
                variant="outline"
                className="group font-montserrat text-foreground focus:ring-foreground focus:ring-offset-background border-foreground/40 bg-foreground/10 hover:border-foreground/60 hover:bg-foreground/20 transform rounded-2xl border-3 px-8 py-6 text-lg font-black shadow-2xl backdrop-blur-xl transition-all duration-500 focus:ring-2 focus:ring-offset-2 focus:outline-none sm:rounded-3xl sm:px-10 sm:py-7 sm:text-xl lg:px-12 lg:py-8"
                aria-label="View Eventify portfolio - See our previous professional events"
                onClick={() => {
                  scrollToSection("equipos")
                  trackButtonClick("portfolio", "hero", "ver_portfolio")
                }}
              >
                <Play
                  className="mr-3 h-6 w-6 transition-transform duration-300 group-hover:scale-125 sm:mr-4 sm:h-7 sm:w-7"
                  aria-hidden="true"
                />
                Ver Portfolio
              </MagneticButton>
            </div>
          </div>

          {/* Modern Image Carousel with Embla */}
          <div className="relative mb-8 sm:mb-12 lg:mb-0">
            <div className="perspective-1000 group relative">
              {/* Embla Carousel Container */}
              <div
                className="embla border-foreground/20 from-foreground/10 to-foreground/5 overflow-hidden rounded-3xl border bg-gradient-to-br shadow-2xl backdrop-blur-xl"
                ref={emblaRef}
              >
                <div className="embla__container flex">
                  {imageSlides.map((slide, index) => (
                    <div
                      key={slide.id}
                      className="embla__slide relative min-w-0 flex-[0_0_100%]"
                    >
                      <div className="relative overflow-hidden">
                        <Image
                          src={slide.src}
                          alt={slide.alt}
                          width={600}
                          height={700}
                          className="h-[400px] w-full object-cover transition-transform duration-1000 hover:scale-110 md:h-[500px] lg:h-[700px]"
                          priority={index === 0}
                          placeholder="blur"
                          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        />

                        {/* Gradient Overlay */}
                        <div className="from-background/60 absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />

                        {/* Slide Content Overlay */}
                        <div className="absolute inset-0 flex items-end p-8">
                          <div className="border-foreground/30 bg-foreground/20 hover:bg-foreground/30 w-full rounded-2xl border p-6 shadow-2xl backdrop-blur-xl transition-all duration-300">
                            <div className="text-foreground space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-primary text-xs font-bold tracking-wider uppercase">
                                  {slide.category}
                                </span>
                                <div className="flex items-center space-x-1">
                                  <Star className="text-primary h-4 w-4" />
                                  <Star className="text-primary h-4 w-4" />
                                  <Star className="text-primary h-4 w-4" />
                                  <Star className="text-primary h-4 w-4" />
                                  <Star className="text-primary h-4 w-4" />
                                </div>
                              </div>
                              <h3 className="font-montserrat text-xl font-bold">
                                {slide.title}
                              </h3>
                              <p className="font-montserrat text-sm opacity-90">
                                {slide.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Floating Category Badge */}
                        <div className="animate-float from-gold absolute top-8 right-8 rounded-2xl bg-gradient-to-r to-yellow-400 px-4 py-2 shadow-2xl">
                          <span className="text-background text-sm font-bold">
                            {slide.category}
                          </span>
                        </div>

                        {/* Holographic Effect */}
                        <div className="animate-shimmer via-foreground/10 absolute inset-0 bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons - DISABLED */}
              {/* 
              <button
                onClick={scrollPrev}
                className="hover:shadow-primary/25 group focus:ring-primary absolute top-1/2 left-4 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/30 bg-foreground/20 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-foreground/30 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                aria-label="Previous image"
              >
                <ChevronLeft className="text-foreground h-6 w-6 transition-transform group-hover:scale-125" />
              </button>

              <button
                onClick={scrollNext}
                className="hover:shadow-primary/25 group focus:ring-primary absolute top-1/2 right-4 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/30 bg-foreground/20 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-110 hover:bg-foreground/30 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                aria-label="Next image"
              >
                <ChevronRight className="text-foreground h-6 w-6 transition-transform group-hover:scale-125" />
              </button>
              */}

              {/* Decorative Elements with Physics */}
              <div className="from-gold/40 absolute -top-8 -left-8 h-32 w-32 animate-pulse rounded-full bg-gradient-to-br to-transparent blur-2xl" />
              <div className="from-yinmn-blue/40 absolute -right-8 -bottom-8 h-40 w-40 animate-pulse rounded-full bg-gradient-to-br to-transparent blur-2xl delay-1000" />
              <div className="animate-float from-oxford-blue/40 absolute top-1/2 -right-4 h-24 w-24 rounded-full bg-gradient-to-br to-transparent blur-xl delay-2000" />
            </div>

            {/* Enhanced Slide Indicators for Hero Content - DISABLED */}
            {/*
            <div
              className="mt-10 flex justify-center space-x-4"
              role="tablist"
              aria-label="Hero content slides"
            >
              {heroSlides.map((slide, index) => (
                <button
                  key={`slide-${slide.accent.replace(/\s+/g, "-").toLowerCase()}-${index}`}
                  onClick={() => {
                    setCurrentSlide(index)
                    // Sync with Embla carousel - map hero slide to image slide
                    if (emblaApi) {
                      // If we have 4 image slides and 3 hero slides, map accordingly
                      const imageSlideIndex = index === 2 ? 3 : index // Last hero slide maps to last image slide
                      emblaApi.scrollTo(imageSlideIndex)

                      // Restart autoplay after manual interaction
                      const autoplay = emblaApi.plugins().autoplay
                      if (autoplay) {
                        autoplay.reset()
                      }
                    }
                  }}
                  className={`focus:ring-primary focus:ring-offset-background rounded-full transition-all duration-500 hover:scale-125 focus:ring-2 focus:ring-offset-2 focus:outline-none ${
                    index === currentSlide
                      ? `h-6 w-16 bg-gradient-to-r ${slide.gradient} animate-glow shadow-2xl`
                      : "h-6 w-6 bg-foreground/30 hover:bg-foreground/50 hover:shadow-lg"
                  }`}
                  role="tab"
                  aria-selected={index === currentSlide}
                  aria-controls={`slide-panel-${index}`}
                  aria-label={`View ${slide.title} slide`}
                />
              ))}
            </div>
            */}
          </div>
        </div>
      </div>
    </header>
  )
}
