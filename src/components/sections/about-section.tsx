"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedAboutBackground } from "@/components/effects/animated-about-background"
import { SectionWatermark } from "@/components/brand/eventify-watermark"
import { scrollToSection, trackButtonClick } from "@/lib/utils"
import {
  Heart,
  Shield,
  Target,
  Flame,
  Users,
  Award,
  MapPin,
  ArrowRight,
  Package,
  GraduationCap,
  Handshake,
  Zap,
  Sparkles,
} from "lucide-react"

export function AboutSection() {
  const dnaValues = [
    {
      icon: Shield,
      title: "Confianza",
      description:
        "Creamos relaciones basadas en la credibilidad y cumplimiento",
      color: "from-yinmn-blue to-blue-500",
    },
    {
      icon: Heart,
      title: "Empatía",
      description: "Escuchamos y entendemos lo que cada cliente necesita",
      color: "from-gold to-yellow-500",
    },
    {
      icon: Target,
      title: "Compromiso",
      description: "Damos todo por lograr eventos memorables",
      color: "from-oxford-blue to-indigo-500",
    },
    {
      icon: Flame,
      title: "Pasión",
      description: "Amamos lo que hacemos, viéndose en cada detalle",
      color: "from-gold to-orange-500",
    },
  ]

  const attributes = [
    {
      title: "Equipos Completos",
      description:
        "Contamos con todos los equipos necesarios para realizar eventos de cualquier tamaño y complejidad",
      icon: Package,
      gradient: "from-gold/30 via-gold/20 to-gold/10",
      iconGradient: "from-gold to-yellow-500",
      borderColor: "border-gold/30",
      shadowColor: "shadow-gold/20",
      hoverShadow: "hover:shadow-gold/30",
    },
    {
      title: "Equipo Capacitado",
      description:
        "Técnicos y profesionales con amplia experiencia que saben anticiparse, resolver y ejecutar con precisión",
      icon: GraduationCap,
      gradient: "from-yinmn-blue/30 via-yinmn-blue/20 to-yinmn-blue/10",
      iconGradient: "from-yinmn-blue to-blue-500",
      borderColor: "border-yinmn-blue/30",
      shadowColor: "shadow-blue-400/20",
      hoverShadow: "hover:shadow-blue-400/30",
    },
    {
      title: "Comprometidos",
      description:
        "Personas que comparten los valores de la empresa y se entregan con pasión y responsabilidad",
      icon: Heart,
      gradient: "from-red-500/30 via-red-400/20 to-red-300/10",
      iconGradient: "from-red-500 to-pink-500",
      borderColor: "border-red-400/30",
      shadowColor: "shadow-red-400/20",
      hoverShadow: "hover:shadow-red-400/30",
    },
    {
      title: "Confiables",
      description:
        "Nos caracterizamos por cumplir lo que prometemos y responder efectivamente ante cualquier reto",
      icon: Shield,
      gradient: "from-emerald-500/30 via-emerald-400/20 to-emerald-300/10",
      iconGradient: "from-emerald-500 to-teal-500",
      borderColor: "border-emerald-400/30",
      shadowColor: "shadow-emerald-400/20",
      hoverShadow: "hover:shadow-emerald-400/30",
    },
    {
      title: "Aliados Estratégicos",
      description:
        "No solo ejecutamos, acompañamos al cliente en todo el proceso siendo su aliado en cada decisión",
      icon: Handshake,
      gradient: "from-purple-500/30 via-purple-400/20 to-purple-300/10",
      iconGradient: "from-purple-500 to-violet-500",
      borderColor: "border-purple-400/30",
      shadowColor: "shadow-purple-400/20",
      hoverShadow: "hover:shadow-purple-400/30",
    },
    {
      title: "Innovación Tecnológica",
      description:
        "Incorporamos las últimas tecnologías y tendencias del mercado para ofrecer experiencias vanguardistas",
      icon: Zap,
      gradient: "from-cyan-500/30 via-cyan-400/20 to-cyan-300/10",
      iconGradient: "from-cyan-500 to-blue-400",
      borderColor: "border-cyan-400/30",
      shadowColor: "shadow-cyan-400/20",
      hoverShadow: "hover:shadow-cyan-400/30",
    },
  ]

  return (
    <section
      id="nosotros"
      className="bg-background relative overflow-hidden py-20"
    >
      {/* Eventify Watermark - Desktop Only */}
      <SectionWatermark />

      {/* Animated Background */}
      <AnimatedAboutBackground />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className="border-primary/20 bg-primary/5 dark:border-primary/30 dark:bg-primary/10 font-montserrat text-primary mb-8 inline-flex items-center space-x-3 rounded-full border px-8 py-4 text-sm font-bold shadow-lg backdrop-blur-xl">
            <Users className="h-5 w-5" />
            <span>Sobre Eventify</span>
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <h2 className="font-playful from-foreground via-foreground/90 to-foreground mb-8 bg-gradient-to-r bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            Nuestra Esencia y Compromiso
          </h2>
          <p className="font-montserrat text-muted-foreground mx-auto max-w-4xl text-xl leading-relaxed md:text-2xl">
            Con más de 3 años de experiencia en el mercado colombiano, nos hemos
            consolidado como líderes en servicios integrales de eventos,
            combinando tecnología de vanguardia con un servicio excepcional y
            personalizado.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mb-20 grid gap-12 lg:grid-cols-2">
          <Card className="bg-card/50 hover:bg-card/80 border-border border backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="from-primary to-primary/80 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-playful text-accent mb-4 text-2xl font-bold transition-colors">
                Nuestra Misión
              </h3>
              <p className="font-montserrat text-muted-foreground leading-relaxed">
                En Eventify nos dedicamos a planear y ejecutar eventos públicos
                y privados en Medellín y Antioquia, ofreciendo soluciones
                integrales como sonido, tarima, logística, técnicos, microfonía,
                pantallas y más. Servimos a todas las personas y organizaciones
                que deseen realizar un evento, desde quienes tienen una idea
                clara hasta quienes necesitan apoyo desde cero.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 hover:bg-card/80 border-border border backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-8 text-center">
              <div className="from-accent to-accent/80 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg">
                <Award className="text-accent-foreground h-8 w-8" />
              </div>
              <h3 className="font-playful text-primary mb-4 text-2xl font-bold transition-colors">
                Nuestra Visión
              </h3>
              <p className="font-montserrat text-muted-foreground leading-relaxed">
                Convertirnos en la empresa líder en innovación y ejecución de
                eventos en Antioquia y Colombia, reconocida por ofrecer
                experiencias memorables, confiables y personalizadas para todo
                tipo de público. Aspiramos a consolidar un equipo humano
                excepcional, orientado a la excelencia y al servicio.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* DNA Values */}
        <div className="mb-20">
          <div className="mb-12 text-center">
            <h3 className="font-playful text-foreground mb-4 text-3xl font-bold md:text-4xl">
              Nuestro ADN
            </h3>
            <p className="font-montserrat text-muted-foreground text-lg">
              Los valores que nos definen y guían cada una de nuestras acciones
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {dnaValues.map((value, _index) => {
              const IconComponent = value.icon
              return (
                <Card
                  key={value.title}
                  className="group bg-card/30 hover:bg-card/60 border-border/50 border backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${value.color} mx-auto mb-6 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110`}
                    >
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-playful text-foreground mb-3 text-xl font-bold">
                      {value.title}
                    </h4>
                    <p className="font-montserrat text-muted-foreground text-sm">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Attributes */}
        <div className="bg-card/20 border-border/50 relative overflow-hidden rounded-3xl border p-8 backdrop-blur-sm md:p-12">
          {/* Location Badge - Top Right Corner */}
          <div className="absolute top-6 right-6 z-10 hidden md:block">
            <div className="bg-primary/20 font-montserrat text-primary border-primary/30 inline-flex items-center space-x-2 rounded-full border px-4 py-2 text-sm font-medium shadow-lg backdrop-blur-xl">
              <MapPin className="h-4 w-4" />
              <span>Medellín, Antioquia</span>
            </div>
          </div>

          {/* Header */}
          <div className="mb-12 text-center">
            <h3 className="font-playful text-primary mb-4 text-3xl font-bold md:text-4xl">
              Lo Que Nos Distingue
            </h3>
            <p className="font-montserrat text-muted-foreground mx-auto max-w-4xl text-lg leading-relaxed">
              Atributos que nos convierten en la mejor opción para tus eventos,
              respaldados por años de experiencia y un compromiso inquebrantable
              con la excelencia
            </p>
          </div>

          {/* Enhanced Bento-Style Grid Layout */}
          <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {/* Primera Fila - Desktop: 2-2-2 | Mobile/Tablet: columnas completas */}

            {/* Card 1 - Equipos Completos */}
            <div className="group md:col-span-1 lg:col-span-2">
              <div
                className={`h-full bg-gradient-to-br ${attributes[0].gradient} rounded-2xl border-2 p-6 ${attributes[0].borderColor} backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:backdrop-blur-3xl ${attributes[0].shadowColor} shadow-xl ${attributes[0].hoverShadow} hover:border-opacity-50 hover:shadow-2xl`}
              >
                <div className="flex h-full flex-col justify-center text-center">
                  <div
                    className={`bg-gradient-to-br ${attributes[0].iconGradient} mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Package className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="font-playful text-foreground group-hover:text-primary mb-3 text-xl font-bold transition-colors duration-300">
                    {attributes[0].title}
                  </h4>
                  <p className="font-montserrat text-muted-foreground group-hover:text-foreground text-sm leading-relaxed transition-colors duration-300">
                    {attributes[0].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 - Equipo Capacitado */}
            <div className="group md:col-span-1 lg:col-span-2">
              <div
                className={`h-full bg-gradient-to-br ${attributes[1].gradient} rounded-2xl border-2 p-6 ${attributes[1].borderColor} backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:backdrop-blur-3xl ${attributes[1].shadowColor} shadow-xl ${attributes[1].hoverShadow} hover:border-opacity-50 hover:shadow-2xl`}
              >
                <div className="flex h-full flex-col justify-center text-center">
                  <div
                    className={`bg-gradient-to-br ${attributes[1].iconGradient} mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <GraduationCap className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="font-playful text-foreground group-hover:text-primary mb-3 text-xl font-bold transition-colors duration-300">
                    {attributes[1].title}
                  </h4>
                  <p className="font-montserrat text-muted-foreground group-hover:text-foreground text-sm leading-relaxed transition-colors duration-300">
                    {attributes[1].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 - Comprometidos */}
            <div className="group md:col-span-2 lg:col-span-2">
              <div
                className={`h-full bg-gradient-to-br ${attributes[2].gradient} rounded-2xl border-2 p-6 ${attributes[2].borderColor} backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:backdrop-blur-3xl ${attributes[2].shadowColor} shadow-xl ${attributes[2].hoverShadow} hover:border-opacity-50 hover:shadow-2xl`}
              >
                <div className="flex h-full flex-col justify-center text-center">
                  <div
                    className={`bg-gradient-to-br ${attributes[2].iconGradient} mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Heart className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="font-playful text-foreground group-hover:text-primary mb-3 text-xl font-bold transition-colors duration-300">
                    {attributes[2].title}
                  </h4>
                  <p className="font-montserrat text-muted-foreground group-hover:text-foreground text-sm leading-relaxed transition-colors duration-300">
                    {attributes[2].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Segunda Fila - Desktop: 3-2-1 | Mobile/Tablet: columnas completas */}

            {/* Card 4 - Confiables (Destacada) */}
            <div className="group md:col-span-2 lg:col-span-3">
              <div
                className={`h-full bg-gradient-to-br ${attributes[3].gradient} rounded-2xl border-2 p-8 ${attributes[3].borderColor} backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:backdrop-blur-3xl ${attributes[3].shadowColor} shadow-xl ${attributes[3].hoverShadow} hover:border-opacity-50 relative overflow-hidden hover:shadow-2xl`}
              >
                {/* Decorative background */}
                <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-gradient-to-br from-emerald-400/20 to-transparent blur-2xl"></div>
                <div className="relative z-10 flex h-full flex-col justify-center text-center">
                  <div
                    className={`bg-gradient-to-br ${attributes[3].iconGradient} mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-playful text-foreground group-hover:text-primary mb-4 text-2xl font-bold transition-colors duration-300">
                    {attributes[3].title}
                  </h4>
                  <p className="font-montserrat text-muted-foreground group-hover:text-foreground text-sm leading-relaxed transition-colors duration-300">
                    {attributes[3].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 5 - Aliados Estratégicos */}
            <div className="group md:col-span-1 lg:col-span-2">
              <div
                className={`h-full bg-gradient-to-br ${attributes[4].gradient} rounded-2xl border-2 p-6 ${attributes[4].borderColor} backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] hover:backdrop-blur-3xl ${attributes[4].shadowColor} shadow-xl ${attributes[4].hoverShadow} hover:border-opacity-50 hover:shadow-2xl`}
              >
                <div className="flex h-full flex-col justify-center text-center">
                  <div
                    className={`bg-gradient-to-br ${attributes[4].iconGradient} mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Handshake className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="font-playful text-foreground group-hover:text-primary mb-3 text-xl font-bold transition-colors duration-300">
                    {attributes[4].title}
                  </h4>
                  <p className="font-montserrat text-muted-foreground group-hover:text-foreground text-sm leading-relaxed transition-colors duration-300">
                    {attributes[4].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 6 - Innovación Tecnológica (Compacta) */}
            <div className="group md:col-span-1 lg:col-span-1">
              <div
                className={`h-full bg-gradient-to-br ${attributes[5].gradient} rounded-2xl border-2 p-4 ${attributes[5].borderColor} backdrop-blur-xl transition-all duration-500 hover:scale-[1.05] hover:backdrop-blur-3xl ${attributes[5].shadowColor} shadow-xl ${attributes[5].hoverShadow} hover:border-opacity-50 relative overflow-hidden hover:shadow-2xl`}
              >
                {/* Animated spark effect */}
                <div className="absolute top-2 right-2 h-3 w-3 animate-pulse rounded-full bg-cyan-400 opacity-60"></div>
                <div className="flex h-full flex-col justify-center text-center">
                  <div
                    className={`bg-gradient-to-br ${attributes[5].iconGradient} mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}
                  >
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-playful text-foreground group-hover:text-primary mb-2 text-lg leading-tight font-bold transition-colors duration-300">
                    {attributes[5].title}
                  </h4>
                  <p className="font-montserrat text-muted-foreground group-hover:text-foreground text-xs leading-relaxed transition-colors duration-300">
                    {attributes[5].description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Button
              size="lg"
              className="from-primary via-primary/90 to-primary/80 font-montserrat text-primary-foreground hover:from-primary/90 hover:via-primary/80 hover:to-primary/70 hover:shadow-primary/20 group transform bg-gradient-to-r font-semibold shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              onClick={() => {
                scrollToSection("contacto")
                trackButtonClick("team", "about", "conoce_equipo")
              }}
            >
              Conoce Nuestro Equipo
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
