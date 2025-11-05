"use client"

import { useState, useEffect, useRef, useLayoutEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SectionWatermark } from "@/components/brand/eventify-watermark"
import { scrollToSection, trackButtonClick } from "@/lib/utils"
import AnimatedTestimonialsBackground from "@/components/effects/animated-testimonials-background"
import {
  Star,
  Quote,
  ArrowLeft,
  ArrowRight,
  Play,
  Sparkles,
} from "lucide-react"

export function TestimonialsSection() {
  const [mounted, setMounted] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [activeStory, setActiveStory] = useState(0)
  // Dynamic height sync between left stories list and detail panel
  const storiesListRef = useRef<HTMLUListElement | null>(null)
  const detailPanelRef = useRef<HTMLDivElement | null>(null)
  const [storiesHeight, setStoriesHeight] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const testimonials = [
    {
      name: "María González",
      role: "Directora de Eventos",
      company: "Corporación Antioqueña",
      image: "/eventify5.jpg",
      rating: 5,
      text: "Eventify superó todas nuestras expectativas. Su profesionalismo y atención al detalle hicieron que nuestro evento corporativo fuera un éxito rotundo. El equipo técnico fue excepcional.",
      event: "Convención Empresarial 2024",
      attendees: "500+ asistentes",
    },
    {
      name: "Carlos Ramírez",
      role: "Organizador de Eventos",
      company: "Fundación Cultural",
      image: "/eventify6.jpg",
      rating: 5,
      text: "La calidad del sonido y la iluminación fueron impresionantes. Eventify no solo cumplió con lo prometido, sino que agregó valor con sus sugerencias creativas. Definitivamente los recomiendo.",
      event: "Festival de Arte Urbano",
      attendees: "200+ asistentes",
    },
    {
      name: "Ana Sofía Herrera",
      role: "Coordinadora de Bodas",
      company: "Eventos Elegantes",
      image: "/eventify7.jpg",
      rating: 5,
      text: "Trabajar con Eventify fue una experiencia maravillosa. Su equipo se adaptó perfectamente a nuestras necesidades y el resultado fue una boda de ensueño. La pareja quedó encantada.",
      event: "Boda en Jardín Botánico",
      attendees: "150 asistentes",
    },
    {
      name: "Roberto Jiménez",
      role: "Gerente de Marketing",
      company: "Tech Innovations SAS",
      image: "/eventify8.jpg",
      rating: 5,
      text: "La presentación de nuestro producto fue un éxito gracias a la tecnología audiovisual de Eventify. Las pantallas LED y el sistema de sonido crearon una experiencia inmersiva increíble.",
      event: "Lanzamiento de Producto",
      attendees: "300+ asistentes",
    },
    {
      name: "Lucía Morales",
      role: "Directora Académica",
      company: "Universidad de Antioquia",
      image: "/eventify9.jpg",
      rating: 5,
      text: "Para nuestro congreso académico necesitábamos equipos de traducción simultánea y sistemas de conferencia. Eventify proporcionó todo con la más alta calidad técnica.",
      event: "Congreso Internacional",
      attendees: "800+ asistentes",
    },
  ]

  const successStories = [
    {
      title: "Festival de Música Electrónica",
      description: "3 días de música ininterrumpida con 15,000 asistentes",
      image: "/eventify10.jpg",
      stats: ["15K asistentes", "3 escenarios", "48 horas de música"],
    },
    {
      title: "Convención Empresarial Internacional",
      description: "Evento corporativo con traducción simultánea a 5 idiomas",
      image: "/eventify11.jpg",
      stats: ["1,200 ejecutivos", "5 idiomas", "2 días de conferencias"],
    },
    {
      title: "Boda de Destino en Guatapé",
      description: "Ceremonia y recepción con vista al embalse",
      image: "/eventify12.jpg",
      stats: ["200 invitados", "Linda Vista", "12 horas de celebración"],
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    )
  }

  // Dynamic text sizing for consistency of card height
  const getTextSizeClasses = (len: number) => {
    if (len > 480) return "text-sm md:text-base"
    if (len > 340) return "text-[15px] md:text-lg"
    return "text-lg md:text-xl"
  }
  const textLength = testimonials[currentTestimonial].text.length
  const dynamicTextSize = getTextSizeClasses(textLength)

  // Measure height after render & on resize for alignment of detail panel
  useLayoutEffect(() => {
    const measure = () => {
      if (storiesListRef.current) {
        const h = storiesListRef.current.getBoundingClientRect().height
        setStoriesHeight(h)
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [activeStory, successStories.length])

  return (
    <section
      id="testimonios"
      className="relative min-h-[70svh] overflow-hidden py-20 transition-all duration-700 md:min-h-screen"
    >
      {/* Eventify Watermark - Desktop Only */}
      <SectionWatermark />

      {/* Animated Background */}
      {mounted && <AnimatedTestimonialsBackground />}

      {/* Content Overlay */}
      <div className="relative z-10">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="mb-20 text-center">
            <div className="border-primary/20 bg-primary/5 dark:border-primary/30 dark:bg-primary/10 font-montserrat text-primary mb-8 inline-flex items-center space-x-3 rounded-full border px-8 py-4 text-sm font-bold shadow-lg backdrop-blur-xl transition-all duration-500">
              <Star className="h-5 w-5" />
              <span>Testimonios</span>
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <h2 className="font-playful from-foreground via-foreground/90 to-foreground mb-8 bg-gradient-to-r bg-clip-text text-5xl leading-tight font-black text-balance text-transparent transition-all duration-500 md:text-7xl">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="font-montserrat text-muted-foreground text-xl text-pretty transition-colors duration-500">
              La satisfacción de nuestros clientes es nuestro mayor logro. Estas
              son algunas de las experiencias que hemos creado juntos.
            </p>
          </div>

          {/* Main Testimonial */}
          <div className="mx-auto mb-16 max-w-5xl">
            <Card className="liquid-glass-intense relative overflow-hidden transition-all duration-500">
              <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_center,white,transparent_70%)] opacity-40">
                <div className="bg-primary/10 absolute -top-10 -left-10 h-56 w-56 rounded-full blur-3xl transition-colors duration-500" />
                <div className="bg-primary/20 absolute -right-14 -bottom-14 h-64 w-64 rounded-full blur-3xl transition-colors duration-500" />
              </div>
              <CardContent className="relative p-8 md:p-12">
                <div className="grid items-center gap-6 md:grid-cols-[220px_1fr_170px] md:gap-10">
                  {/* Left Column: Avatar + Identity */}
                  <div className="flex flex-col items-center gap-6 md:items-start">
                    <div className="relative">
                      <div className="from-primary/40 to-primary/20 absolute inset-0 animate-pulse rounded-full bg-gradient-to-br blur transition-colors duration-500" />
                      <div className="from-primary via-primary/40 to-primary/60 relative rounded-full bg-gradient-to-br p-[3px] transition-colors duration-500">
                        <img
                          src={
                            testimonials[currentTestimonial].image ||
                            "/eventify13.jpg"
                          }
                          alt={testimonials[currentTestimonial].name}
                          className="h-24 w-24 rounded-full object-cover shadow-lg"
                        />
                      </div>
                    </div>
                    <div className="space-y-1 text-center md:text-left">
                      <h4 className="font-playful text-foreground text-xl font-bold tracking-tight transition-colors duration-500">
                        {testimonials[currentTestimonial].name}
                      </h4>
                      <p className="font-montserrat text-primary text-sm font-semibold transition-colors duration-500">
                        {testimonials[currentTestimonial].role}
                      </p>
                      <p className="font-montserrat text-muted-foreground text-xs tracking-wide uppercase transition-colors duration-500">
                        {testimonials[currentTestimonial].company}
                      </p>
                      <div className="mt-3 flex items-center justify-center gap-1 md:justify-start">
                        {Array.from(
                          { length: testimonials[currentTestimonial].rating },
                          (_, i) => i + 1
                        ).map((n) => (
                          <Star
                            key={`star-${testimonials[currentTestimonial].name}-${n}`}
                            className="text-primary h-4 w-4 fill-current drop-shadow-sm transition-colors duration-500"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Middle Column: Quote Content */}
                  <div className="relative flex h-full flex-col">
                    <Quote className="text-primary/30 absolute -top-6 -left-4 h-14 w-14 transition-colors duration-500" />
                    <div className="relative mt-2 pr-2 md:mt-0 md:max-h-[220px] md:overflow-y-auto">
                      <p
                        className={`font-montserrat text-foreground/90 leading-relaxed text-balance break-words transition-all duration-500 ${dynamicTextSize}`}
                      >
                        “{testimonials[currentTestimonial].text}”
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Event Meta */}
                  <div className="border-border/20 bg-card/20 flex flex-col items-center gap-4 rounded-2xl border p-5 text-center transition-all duration-500 md:h-full md:items-stretch md:text-left">
                    <div>
                      <p className="font-montserrat text-primary mb-1 text-xs font-semibold tracking-wider uppercase transition-colors duration-500">
                        Evento
                      </p>
                      <p className="font-playful text-foreground text-sm leading-snug font-bold transition-colors duration-500">
                        {testimonials[currentTestimonial].event}
                      </p>
                    </div>
                    <div className="from-primary/40 via-primary/20 to-primary/40 h-px w-full bg-gradient-to-r transition-colors duration-500" />
                    <div>
                      <p className="font-montserrat text-primary mb-1 text-xs font-semibold tracking-wider uppercase transition-colors duration-500">
                        Asistentes
                      </p>
                      <p className="font-montserrat text-muted-foreground text-sm transition-colors duration-500">
                        {testimonials[currentTestimonial].attendees}
                      </p>
                    </div>
                    <div className="from-primary/40 via-primary/20 to-primary/40 h-px w-full bg-gradient-to-r transition-colors duration-500" />
                    <div>
                      <span className="bg-primary/15 font-montserrat text-primary inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide uppercase transition-all duration-500">
                        5★ Calidad
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={prevTestimonial}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent transition-all duration-300"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>

              <div className="flex space-x-2">
                {testimonials.map((t, index) => (
                  <button
                    key={t.name}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`h-3 w-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial
                        ? "bg-primary scale-125"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Ver testimonio de ${t.name}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={nextTestimonial}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent transition-all duration-300"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Success Stories - Redesigned */}
          <div className="relative">
            <div className="mb-16 text-center">
              <div className="border-primary/20 bg-primary/5 dark:border-primary/30 dark:bg-primary/10 font-montserrat text-primary mb-6 inline-flex items-center space-x-3 rounded-full border px-7 py-3 text-sm font-bold shadow-lg backdrop-blur-xl transition-all duration-500">
                <Star className="h-4 w-4" />
                <span>Historias de Éxito</span>
                <Play className="h-4 w-4 animate-pulse" />
              </div>
              <h3 className="font-playful from-foreground via-foreground/90 to-foreground mb-6 bg-gradient-to-r bg-clip-text text-4xl font-black text-balance text-transparent transition-all duration-500 md:text-6xl">
                Eventos Memorables
              </h3>
              <p className="font-montserrat text-muted-foreground mx-auto max-w-none text-lg text-pretty transition-colors duration-500 md:max-w-none md:text-xl">
                Casos destacados que muestran nuestro alcance técnico, logístico
                y creativo en diferentes tipos de producción en Colombia.
              </p>
            </div>

            <div className="grid items-start gap-10 lg:grid-cols-[340px_1fr]">
              {/* Stories List */}
              <ul
                ref={storiesListRef}
                className="flex flex-col gap-6"
                aria-label="Lista de historias de éxito"
              >
                {successStories.map((story, index) => {
                  const active = activeStory === index
                  return (
                    <li key={story.title} className="list-none">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveStory(index)}
                        className={`group focus-visible:ring-primary/60 relative w-full overflow-hidden rounded-xl text-left transition-all duration-400 focus-visible:ring-2 focus-visible:outline-none ${
                          active
                            ? "liquid-glass-intense shadow-primary/20 shadow-md"
                            : "liquid-glass hover:shadow-primary/10 hover:shadow-lg"
                        }`}
                      >
                        <div className="relative flex items-stretch">
                          {/* Thumbnail enlarged slightly */}
                          <div className="relative h-28 w-32 flex-shrink-0 overflow-hidden">
                            <img
                              src={story.image || "/eventify1.jpg"}
                              alt={story.title}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                              loading="lazy"
                            />
                            <div className="from-background/0 via-background/40 to-background/70 absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                            {active && (
                              <div className="ring-primary/60 absolute inset-0 ring-1" />
                            )}
                          </div>
                          {/* Compact Content */}
                          <div className="flex flex-1 flex-col gap-1 p-4 pr-4">
                            <h4 className="font-playful text-foreground line-clamp-3 pr-1 text-[14px] font-semibold tracking-tight text-balance break-words transition-colors duration-500 sm:line-clamp-2">
                              {story.title}
                            </h4>
                            <div className="mt-auto flex items-center gap-2 pt-1 pr-1">
                              <span className="bg-primary/20 font-montserrat text-primary/90 rounded-full px-2 py-0.5 text-[9px] font-semibold transition-colors duration-500">
                                {story.stats[0]}
                              </span>
                              <span className="bg-secondary/30 text-muted-foreground font-montserrat rounded-full px-2 py-0.5 text-[9px] font-medium transition-colors duration-500">
                                {story.stats[1]}
                              </span>
                            </div>
                          </div>
                          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,174,47,0.25),transparent_60%)] transition-opacity duration-500" />
                          </div>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* Detail Panel */}
              <div
                className="relative hidden lg:block"
                ref={detailPanelRef}
                style={storiesHeight ? { height: storiesHeight } : undefined}
              >
                <Card className="liquid-glass relative h-full overflow-hidden transition-all duration-500 ease-in-out">
                  <CardContent className="relative z-10 flex h-full flex-col p-4 md:p-6 lg:p-8">
                    <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
                      {/* Left: Large Image */}
                      <div className="relative overflow-hidden rounded-lg">
                        <img
                          src={
                            successStories[activeStory].image ||
                            "/eventify14.jpg"
                          }
                          alt={successStories[activeStory].title}
                          className="h-56 w-full object-cover md:h-full md:w-[360px] lg:h-full lg:w-[360px]"
                          loading="lazy"
                        />
                        <div className="from-background/40 absolute inset-0 bg-gradient-to-br to-transparent transition-colors duration-500" />
                      </div>

                      {/* Right: Content */}
                      <div className="flex flex-col">
                        <div className="mb-2 flex items-start justify-between gap-4">
                          <h4 className="font-playful text-foreground text-2xl leading-tight font-bold transition-colors duration-500">
                            {successStories[activeStory].title}
                          </h4>
                          <div className="bg-primary/25 text-primary ring-primary/40 rounded-full p-3 shadow-inner ring-1 transition-all duration-500">
                            <Play className="h-5 w-5" />
                          </div>
                        </div>

                        <p className="font-montserrat text-muted-foreground mb-6 text-base leading-relaxed transition-colors duration-500">
                          {successStories[activeStory].description}
                        </p>

                        <div className="mb-6 grid w-full gap-4 sm:grid-cols-2 xl:grid-cols-3">
                          {successStories[activeStory].stats.map((stat, i) => (
                            <div
                              key={stat}
                              className="liquid-glass-subtle hover:shadow-primary/15 relative rounded-lg p-4 transition-all duration-500 hover:shadow-lg"
                            >
                              <div className="mb-1 flex items-center gap-2">
                                <span className="bg-primary h-2 w-2 rounded-full transition-colors duration-500" />
                                <p className="font-montserrat text-primary text-[11px] font-semibold tracking-wide uppercase transition-colors duration-500">
                                  Dato {i + 1}
                                </p>
                              </div>
                              <p className="font-playful text-foreground text-[14px] leading-snug font-semibold transition-colors duration-500">
                                {stat}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-auto flex flex-wrap items-center gap-4">
                          <Button
                            className="bg-primary text-primary-foreground hover:bg-primary/90 font-montserrat font-semibold transition-all duration-300"
                            onClick={() => {
                              scrollToSection("equipos")
                              trackButtonClick(
                                "gallery",
                                "testimonials",
                                "ver_galeria"
                              )
                            }}
                          >
                            Ver Galería
                          </Button>
                          <Button
                            variant="outline"
                            className="border-primary/40 text-primary hover:bg-primary/20 font-montserrat transition-all duration-300"
                            onClick={() => {
                              scrollToSection("contacto")
                              trackButtonClick(
                                "details",
                                "testimonials",
                                "mas_detalles"
                              )
                            }}
                          >
                            Más Detalles
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
