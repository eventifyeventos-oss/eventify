"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedContactBackground } from "@/components/effects/animated-contact-background"
import { SectionWatermark } from "@/components/brand/eventify-watermark"
import { makePhoneCall, openWhatsApp, trackButtonClick } from "@/lib/utils"
import { CONTACT_INFO } from "@/constants"
import {
  Mail,
  Send,
  MessageCircle,
  Calendar,
  CheckCircle,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Share2,
  ThumbsUp,
  Globe,
} from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  // Static content - no longer theme-dependent
  const content = {
    sectionTitle: "Tu Visión, Nuestra Misión",
    sectionSubtitle:
      "Cada gran evento comienza con una conversación. Hablemos sobre tus sueños y transformémoslos en una experiencia inolvidable.",
    conveyorTitle: "Múltiples Formas de Conectar",
    conveyorSubtitle:
      "Elige la plataforma que más te guste para comenzar a planificar",
    formTitle: "Comparte tu Visión Creativa",
    formCta: "Enviar Solicitud de Cotización",
  }

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Track form submission
    trackButtonClick("form_submit", "contact", "cotizacion_form")

    // Simulate form submission (you can add actual API call here)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Prepare WhatsApp message with form data
    const whatsappMessage = `Hola, soy ${formData.name}. Mi número es ${formData.phone} y mi email es ${formData.email}. Estoy interesado en sus servicios para un evento tipo ${formData.eventType}${formData.eventDate ? ` programado para el ${formData.eventDate}` : ''}. ${formData.message ? `Quisiera comentarles lo siguiente: ${formData.message}` : '¿Podrían ayudarme con más información y una cotización?'}`

    // Send to WhatsApp after form submission
    openWhatsApp(CONTACT_INFO.main.whatsapp, whatsappMessage)

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        eventType: "",
        eventDate: "",
        message: "",
      })
    }, 3000)
  }

  // FAQ Data
  const faqData = [
    {
      question: "¿Qué incluyen sus servicios de eventos?",
      answer:
        "Ofrecemos servicios completos de audio, iluminación, decoración, coordinación de eventos, equipos audiovisuales, y mucho más. Cada paquete se personaliza según las necesidades específicas de tu evento.",
    },
    {
      question: "¿Con cuánta anticipación debo contactarlos?",
      answer:
        "Recomendamos contactarnos con al menos 4-6 semanas de anticipación para eventos grandes, y mínimo 2 semanas para eventos más pequeños. Esto nos permite planificar mejor y asegurar disponibilidad.",
    },
    {
      question: "¿Trabajan con eventos de todos los tamaños?",
      answer:
        "Sí, trabajamos desde eventos íntimos de 20 personas hasta grandes eventos corporativos y festivales de miles de asistentes. Adaptamos nuestros servicios al tamaño y presupuesto de cada evento.",
    },
    {
      question: "¿Qué formas de pago aceptan?",
      answer:
        "Aceptamos transferencias bancarias, efectivo, y tarjetas de crédito/débito. Ofrecemos planes de pago flexibles con anticipos del 50% y saldo contra entrega del servicio.",
    },
    {
      question: "¿Proporcionan el equipo de sonido e iluminación?",
      answer:
        "Sí, contamos con equipos profesionales de última generación para audio, iluminación LED, efectos especiales, y proyección. Todo nuestro equipo recibe mantenimiento regular.",
    },
    {
      question: "¿Tienen servicios de catering?",
      answer:
        "Trabajamos con una red de partners especializados en catering y gastronomía. Podemos coordinar desde coffee breaks hasta cenas de gala, adaptándonos a tu presupuesto y preferencias.",
    },
  ]

  // Enhanced conveyor belt items - Social Media & Contact Focus
  const conveyorItems = [
    // Social Media
    {
      icon: MessageCircle,
      title: "WhatsApp",
      details: ["+57 321 654 0161"],
      gradient: "from-green-500 via-green-400 to-emerald-400",
      shadowColor: "shadow-green-400/30",
      link: "https://wa.me/573216540161",
    },
    {
      icon: Share2,
      title: "Instagram",
      details: ["@eventify_colombia"],
      gradient: "from-pink-500 via-purple-400 to-orange-400",
      shadowColor: "shadow-pink-400/30",
      link: "https://instagram.com/eventify_colombia",
    },
    {
      icon: ThumbsUp,
      title: "Facebook",
      details: ["Eventify Colombia"],
      gradient: "from-blue-600 via-blue-500 to-blue-400",
      shadowColor: "shadow-blue-400/30",
      link: "https://facebook.com/eventify.colombia",
    },
    {
      icon: Globe,
      title: "TikTok",
      details: ["@eventify_colombia"],
      gradient: "from-black via-gray-800 to-red-500",
      shadowColor: "shadow-gray-600/30",
      link: "https://tiktok.com/@eventify_colombia",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["eventify.eventos@gmail.com"],
      gradient: "from-yinmn-blue via-blue-400 to-cyan-400",
      shadowColor: "shadow-blue-400/30",
      link: "mailto:eventify.eventos@gmail.com",
    },
  ]

  const eventTypes = [
    "Evento Corporativo",
    "Boda",
    "Quinceañera",
    "Concierto",
    "Conferencia",
    "Festival",
    "Graduación",
    "Lanzamiento de Producto",
    "Otro",
  ]

  return (
    <section id="contacto" className="relative overflow-hidden py-24">
      {/* Eventify Watermark - Desktop Only */}
      <SectionWatermark />

      {/* Animated Background Component */}
      <AnimatedContactBackground />

      <div className="relative z-10 container mx-auto px-4">
        {/* Enhanced Section Header with Theme-Aware Content */}
        <div className="mb-20 text-center">
          <div className="border-primary/20 bg-primary/5 dark:border-primary/30 dark:bg-primary/10 font-montserrat text-primary mb-8 inline-flex items-center space-x-3 rounded-full border px-8 py-4 text-sm font-bold shadow-lg backdrop-blur-xl">
            <MessageCircle className="h-5 w-5" />
            <span>Contacto</span>
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <h2 className="font-playful from-foreground via-foreground/90 to-foreground mb-8 bg-gradient-to-r bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            {content.sectionTitle}
          </h2>
          <p className="font-montserrat text-muted-foreground mx-auto max-w-4xl text-xl leading-relaxed md:text-2xl">
            {content.sectionSubtitle}
          </p>
        </div>

        {/* Two Column Layout: Form + FAQ */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2">
          {/* Contact Form - Left Column */}
          <Card className="border-border/50 bg-card/50 hover:bg-card/70 overflow-hidden border shadow-xl backdrop-blur-xl transition-all duration-300">
            <CardContent className="p-8">
              {!isSubmitted ? (
                <>
                  <div className="mb-8">
                    <h3 className="font-playful text-card-foreground mb-3 text-2xl font-bold">
                      {content.formTitle}
                    </h3>
                    <p className="font-montserrat text-muted-foreground text-sm">
                      Completa el formulario y te contactaremos en menos de 24
                      horas
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Nombre Completo */}
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="font-montserrat text-card-foreground text-sm font-semibold"
                      >
                        Nombre Completo *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary font-montserrat h-12 w-full rounded-lg border-2 px-4 transition-colors duration-200 focus:outline-none"
                        placeholder="Tu nombre completo"
                      />
                    </div>

                    {/* Teléfono y Email */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="phone"
                          className="font-montserrat text-card-foreground text-sm font-semibold"
                        >
                          Teléfono *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary font-montserrat h-12 w-full rounded-lg border-2 px-4 transition-colors duration-200 focus:outline-none"
                          placeholder="+57 300 123 4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="font-montserrat text-card-foreground text-sm font-semibold"
                        >
                          Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary font-montserrat h-12 w-full rounded-lg border-2 px-4 transition-colors duration-200 focus:outline-none"
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>

                    {/* Tipo de Evento y Fecha */}
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="eventType"
                          className="font-montserrat text-card-foreground text-sm font-semibold"
                        >
                          Tipo de Evento *
                        </label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleInputChange}
                          required
                          className="border-border bg-background text-foreground focus:border-primary font-montserrat h-12 w-full cursor-pointer appearance-none rounded-lg border-2 px-4 transition-colors duration-200 focus:outline-none"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                            backgroundPosition: "right 0.75rem center",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "1.5em 1.5em",
                          }}
                        >
                          <option value="">Selecciona un tipo</option>
                          {eventTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="eventDate"
                          className="font-montserrat text-card-foreground text-sm font-semibold"
                        >
                          Fecha del Evento
                        </label>
                        <input
                          id="eventDate"
                          name="eventDate"
                          type="date"
                          value={formData.eventDate}
                          onChange={handleInputChange}
                          className="border-border bg-background text-foreground focus:border-primary font-montserrat h-12 w-full rounded-lg border-2 px-4 transition-colors duration-200 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Mensaje adicional */}
                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="font-montserrat text-card-foreground text-sm font-semibold"
                      >
                        Mensaje adicional (opcional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message || ""}
                        onChange={handleInputChange}
                        rows={4}
                        className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary font-montserrat w-full resize-none rounded-lg border-2 px-4 py-3 transition-colors duration-200 focus:outline-none"
                        placeholder="Cuéntanos más detalles sobre tu evento..."
                      />
                    </div>

                    {/* Botón de Envío */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-montserrat flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r font-semibold transition-all duration-200 hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="border-primary-foreground h-4 w-4 animate-spin rounded-full border-2 border-t-transparent"></div>
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          {content.formCta}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              ) : (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-emerald-500 shadow-xl">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-playful text-card-foreground mb-4 text-2xl font-bold">
                    ¡Solicitud Enviada!
                  </h3>
                  <p className="font-montserrat text-muted-foreground text-sm">
                    Gracias por contactarnos. Te responderemos en menos de 24
                    horas con una propuesta personalizada.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* FAQ Accordion - Right Column */}
          <Card className="border-border/50 bg-card/50 overflow-hidden border shadow-xl backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="mb-8">
                <h3 className="font-playful text-card-foreground mb-3 text-2xl font-bold">
                  Preguntas Frecuentes
                </h3>
                <p className="font-montserrat text-muted-foreground text-sm">
                  Resolvemos tus dudas más comunes sobre nuestros servicios
                </p>
              </div>

              <div className="space-y-4">
                {faqData.map((faq, index) => (
                  <div
                    key={`faq-${faq.question.substring(0, 20).replace(/\s+/g, "-").toLowerCase()}-${index}`}
                    className="border-border/30 bg-card/60 hover:bg-card/80 rounded-xl border transition-all duration-300"
                  >
                    <button
                      className="flex w-full items-center justify-between p-4 text-left"
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                    >
                      <h4 className="font-playful text-card-foreground pr-4 text-sm font-semibold">
                        {faq.question}
                      </h4>
                      {openFaq === index ? (
                        <ChevronUp className="text-muted-foreground h-5 w-5 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="text-muted-foreground h-5 w-5 flex-shrink-0" />
                      )}
                    </button>
                    {openFaq === index && (
                      <div className="px-4 pb-4">
                        <p className="font-montserrat text-muted-foreground text-xs leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Social Media & Contact Section */}
        <div className="mb-16 text-center">
          <h3 className="font-playful from-foreground via-foreground/90 to-foreground mb-4 bg-gradient-to-r bg-clip-text text-3xl leading-tight font-black text-transparent md:text-4xl">
            {content.conveyorTitle}
          </h3>
          <p className="font-montserrat text-muted-foreground max-w mx-auto text-lg leading-relaxed">
            {content.conveyorSubtitle}
          </p>
        </div>

        {/* Social / Contact Conveyor (desktop) + List (mobile) */}
        <div className="mb-12">
          {/* Mobile static list */}
          <div className="space-y-3 md:hidden">
            {conveyorItems.map((item) => {
              const Icon = item.icon
              if (item.link) {
                return (
                  <a
                    key={`mobile-social-${item.title}`}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-border/30 bg-card hover:bg-card/80 flex items-center gap-4 rounded-2xl border px-4 py-3 shadow-sm transition-colors"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-playful text-card-foreground truncate text-sm font-semibold">
                        {item.title}
                      </p>
                      <p className="font-montserrat text-muted-foreground truncate text-xs">
                        {item.details[0]}
                      </p>
                    </div>
                    <ArrowRight className="text-primary h-4 w-4" />
                  </a>
                )
              }
              return (
                <div
                  key={`mobile-social-${item.title}`}
                  className="border-border/30 bg-card flex items-center gap-4 rounded-2xl border px-4 py-3 shadow-sm"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-playful text-card-foreground truncate text-sm font-semibold">
                      {item.title}
                    </p>
                    <p className="font-montserrat text-muted-foreground truncate text-xs">
                      {item.details[0]}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Desktop animated conveyor */}
          <Card className="border-border/50 bg-card/60 hidden overflow-hidden border shadow-2xl backdrop-blur-xl md:block">
            <CardContent className="p-0">
              <div className="relative overflow-hidden py-5">
                <div className="relative">
                  <div className="animate-scroll-horizontal flex space-x-6">
                    {conveyorItems
                      .concat(conveyorItems, conveyorItems)
                      .map((item, index) => {
                        const Icon = item.icon
                        const itemId = `conveyor-${item.title.toLowerCase().replace(/\s+/g, "-")}-${index}`
                        const isClickable = !!item.link

                        const core = (
                          <div
                            className={`group bg-card relative flex h-20 w-64 flex-shrink-0 rounded-2xl px-4 shadow-md transition-all duration-300 ${isClickable
                              ? "cursor-pointer hover:-translate-y-0.5 hover:shadow-lg"
                              : ""
                              }`}
                          >
                            <div
                              className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${item.gradient} opacity-0 blur-sm transition-opacity duration-300 group-hover:opacity-10`}
                            ></div>
                            <div className="relative z-10 flex w-full items-center gap-3">
                              <div
                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow`}
                              >
                                <Icon className="h-6 w-6" />
                              </div>
                              {/* Text block with hover expansion */}
                              <div className="relative flex min-w-0 flex-1 flex-col justify-center">
                                <div className="transition-all duration-300 group-hover:-translate-y-1">
                                  <h4 className="font-playful text-card-foreground group-hover:text-primary truncate text-sm font-bold">
                                    {item.title}
                                  </h4>
                                  <p className="font-montserrat text-muted-foreground truncate text-[11px] leading-tight">
                                    {item.details[0]}
                                  </p>
                                </div>
                                {isClickable && (
                                  <div className="text-primary absolute top-full right-0 left-0 flex -translate-y-1 items-center pt-0.5 text-[11px] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    <span>Conectar</span>
                                    <ArrowRight className="ml-1 h-3 w-3" />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        )

                        if (isClickable) {
                          return (
                            <a
                              key={itemId}
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block"
                            >
                              {core}
                            </a>
                          )
                        }
                        return <div key={itemId}>{core}</div>
                      })}
                  </div>
                </div>
                {/* Fade gradients on sides - now theme-adaptive */}
                <div className="from-card/90 pointer-events-none absolute top-0 left-0 h-full w-16 bg-gradient-to-r to-transparent"></div>
                <div className="from-card/90 pointer-events-none absolute top-0 right-0 h-full w-16 bg-gradient-to-l to-transparent"></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Prominent Action Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button
            className="font-montserrat group transform rounded-2xl bg-gradient-to-r from-green-500 to-green-600 px-8 py-6 text-lg font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:from-green-600 hover:to-green-700 hover:shadow-green-500/25"
            onClick={() => {
              openWhatsApp(
                CONTACT_INFO.main.whatsapp,
                "¡Hola! Me interesa obtener información sobre sus servicios de eventos. ¿Podrían ayudarme con una cotización?"
              )
              trackButtonClick("whatsapp", "contact", "chatear_whatsapp")
            }}
          >
            <MessageCircle className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
            Chatear por WhatsApp
            <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
          </Button>

          <Button
            variant="outline"
            className="border-yinmn-blue/30 font-montserrat group text-yinmn-blue hover:bg-yinmn-blue hover:shadow-yinmn-blue/25 transform rounded-2xl border-2 bg-white/80 px-8 py-6 text-lg font-bold shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:text-white"
            onClick={() => {
              makePhoneCall(CONTACT_INFO.main.phone)
              trackButtonClick("phone", "contact", "agendar_reunion")
            }}
          >
            <Calendar className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
            Agendar Reunión
            <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
