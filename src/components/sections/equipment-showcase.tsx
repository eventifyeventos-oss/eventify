"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedEquipmentBackground } from "@/components/effects/animated-equipment-background"
import { useMounted } from "@/hooks/use-mounted"
import {
  Music,
  PlayIcon as Stage,
  Monitor,
  Mic,
  Lightbulb,
  Camera,
  ArrowRight,
  Star,
  Zap,
  Sparkles,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { MagneticButton } from "@/components/effects/magnetic-button"
import { AnimatedCounter } from "@/components/effects/animated-counter"
import { SectionWatermark } from "@/components/brand/eventify-watermark"
import { scrollToSection, trackButtonClick } from "@/lib/utils"

// ===================== Types =====================
interface EquipmentItem {
  name: string
  specs: string
  features: string[]
  image: string
  rating: number
}

interface EquipmentCategory {
  id: string
  icon: LucideIcon
  title: string
  description: string
  gradient: string
  shadowColor: string
  equipment: EquipmentItem[]
}

// ===================== Static Data =====================
const equipmentCategories: EquipmentCategory[] = [
  {
    id: "sound",
    icon: Music,
    title: "Sonido",
    description: "Sistemas de audio profesional",
    gradient: "from-gold via-yellow-400 to-amber-300",
    shadowColor: "shadow-gold/30",
    equipment: [
      {
        name: "Sistema Line Array",
        specs: "Potencia: 2000W RMS",
        features: ["Cobertura 360°", "Respuesta plana", "Control digital"],
        image: "/eventify1.jpg",
        rating: 4.9,
      },
      {
        name: "Consola Digital",
        specs: "32 canales, procesamiento DSP",
        features: ["Efectos integrados", "Grabación USB", "Control remoto"],
        image: "/eventify2.jpg",
        rating: 4.8,
      },
      {
        name: "Subwoofers Activos",
        specs: "Respuesta: 35Hz - 120Hz",
        features: ["Graves profundos", "Diseño compacto", "Conexión XLR"],
        image: "/eventify3.jpg",
        rating: 4.9,
      },
    ],
  },
  {
    id: "stage",
    icon: Stage,
    title: "Tarimas",
    description: "Estructuras y escenarios",
    gradient: "from-yinmn-blue via-blue-400 to-cyan-300",
    shadowColor: "shadow-blue-400/30",
    equipment: [
      {
        name: "Tarima Modular",
        specs: "Dimensiones: 8x6 metros",
        features: [
          "Altura ajustable",
          "Superficie antideslizante",
          "Montaje rápido",
        ],
        image: "/eventify4.jpg",
        rating: 4.9,
      },
      {
        name: "Estructura Truss",
        specs: "Aluminio, carga 500kg/m",
        features: [
          "Diseño versátil",
          "Fácil transporte",
          "Múltiples configuraciones",
        ],
        image: "/eventify5.jpg",
        rating: 4.8,
      },
      {
        name: "Backdrop LED",
        specs: "Resolución 4K, 500x300cm",
        features: [
          "Contenido dinámico",
          "Control inalámbrico",
          "Brillo ajustable",
        ],
        image: "/eventify6.jpg",
        rating: 5.0,
      },
    ],
  },
  {
    id: "screens",
    icon: Monitor,
    title: "Pantallas",
    description: "Soluciones audiovisuales",
    gradient: "from-oxford-blue via-indigo-400 to-violet-300",
    shadowColor: "shadow-indigo-400/30",
    equipment: [
      {
        name: "Pantalla LED Gigante",
        specs: "6x4 metros, P3.91",
        features: ["Alta resolución", "Brillo exterior", "Contenido 4K"],
        image: "/eventify7.jpg",
        rating: 4.9,
      },
      {
        name: "Proyector Láser",
        specs: "12,000 lúmenes, 4K nativo",
        features: ["Imagen nítida", "Larga duración", "Bajo mantenimiento"],
        image: "/eventify8.jpg",
        rating: 4.8,
      },
      {
        name: "Pantalla de Proyección",
        specs: "Tela PVC, 5x3 metros",
        features: [
          "Superficie mate",
          "Estructura plegable",
          "Fácil instalación",
        ],
        image: "/eventify9.jpg",
        rating: 4.9,
      },
    ],
  },
  {
    id: "microphones",
    icon: Mic,
    title: "Microfonía",
    description: "Sistemas de captura de audio",
    gradient: "from-gold via-orange-400 to-red-300",
    shadowColor: "shadow-orange-400/30",
    equipment: [
      {
        name: "Micrófono Inalámbrico",
        specs: "UHF, rango 100m",
        features: [
          "Batería 8 horas",
          "Cápsula intercambiable",
          "Receptor dual",
        ],
        image: "/eventify10.jpg",
        rating: 4.9,
      },
      {
        name: "Sistema de Conferencia",
        specs: "16 unidades, control central",
        features: [
          "Votación electrónica",
          "Traducción simultánea",
          "Grabación digital",
        ],
        image: "/eventify11.jpg",
        rating: 4.8,
      },
      {
        name: "Micrófono de Diadema",
        specs: "Condensador, omnidireccional",
        features: [
          "Diseño discreto",
          "Cancelación de ruido",
          "Ajuste ergonómico",
        ],
        image: "/eventify12.jpg",
        rating: 4.9,
      },
    ],
  },
  {
    id: "lighting",
    icon: Lightbulb,
    title: "Iluminación",
    description: "Efectos y ambientación",
    gradient: "from-gold via-amber-400 to-yellow-300",
    shadowColor: "shadow-amber-400/30",
    equipment: [
      {
        name: "Moving Head LED",
        specs: "300W, RGBW + UV",
        features: ["Movimiento 540°/270°", "14 colores", "Efectos gobo"],
        image: "/eventify13.jpg",
        rating: 4.9,
      },
      {
        name: "Par LED RGBW",
        specs: "54x3W, control DMX",
        features: ["Mezcla de colores", "Dimmer suave", "Modo automático"],
        image: "/eventify14.jpg",
        rating: 4.8,
      },
      {
        name: "Láser RGB",
        specs: "3W, patrones programables",
        features: ["Efectos aéreos", "Control ILDA", "Sincronización musical"],
        image: "/eventify1.jpg",
        rating: 4.9,
      },
    ],
  },
  {
    id: "video",
    icon: Camera,
    title: "Video",
    description: "Producción audiovisual",
    gradient: "from-yinmn-blue via-cyan-400 to-teal-300",
    shadowColor: "shadow-cyan-400/30",
    equipment: [
      {
        name: "Cámara 4K",
        specs: "Sensor CMOS, zoom 20x",
        features: ["Grabación 4K60p", "Estabilización", "Streaming directo"],
        image: "/eventify2.jpg",
        rating: 4.9,
      },
      {
        name: "Switcher de Video",
        specs: "8 entradas HDMI, streaming",
        features: ["Transiciones suaves", "Efectos en vivo", "Grabación USB"],
        image: "/eventify3.jpg",
        rating: 4.8,
      },
      {
        name: "Drone Profesional",
        specs: "Cámara 4K, gimbal 3 ejes",
        features: ["Vuelo autónomo", "Transmisión HD", "Batería 30 min"],
        image: "/eventify4.jpg",
        rating: 4.9,
      },
    ],
  },
]

// ===================== Utilities & Subcomponents =====================
const inactiveTabStyles = (theme: string | undefined) =>
  theme === "dark"
    ? "text-gold border border-gold/30 bg-oxford-blue/40 shadow-xl backdrop-blur-xl hover:bg-oxford-blue/60 hover:text-gold/90"
    : "text-oxford-blue hover:text-night border border-white/30 bg-white/60 shadow-xl backdrop-blur-xl hover:bg-white/80"

const LoadingSkeleton = () => (
  <section
    id="equipos"
    className="from-isabelline to-gold/5 relative overflow-hidden bg-gradient-to-br via-white py-12 transition-all duration-1000 sm:py-16 lg:py-24"
  >
    <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center sm:mb-16 lg:mb-20">
        <div className="group font-montserrat border-gold/30 from-gold/20 via-gold/10 to-gold/20 text-gold mb-6 inline-flex items-center space-x-2 rounded-full border bg-gradient-to-r px-4 py-3 text-xs font-black shadow-2xl backdrop-blur-xl transition-all duration-500 sm:mb-8 sm:space-x-4 sm:px-6 sm:py-4 sm:text-sm lg:mb-10 lg:px-10 lg:py-5">
          <Star className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
          <span>Nuestros Equipos</span>
          <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
        </div>
        <h2 className="animate-fade-in font-playful from-night via-oxford-blue to-yinmn-blue mb-6 bg-gradient-to-r bg-clip-text px-2 text-3xl leading-tight font-black text-transparent sm:mb-8 sm:text-4xl md:text-5xl lg:mb-10 lg:text-6xl xl:text-7xl 2xl:text-8xl">
          Tecnología de Vanguardia
        </h2>
        <p className="font-montserrat text-oxford-blue/80 mx-auto max-w-4xl px-2 text-base leading-relaxed sm:text-lg md:text-xl lg:text-xl xl:text-2xl">
          Contamos con equipos de última generación para garantizar la calidad
          técnica y el éxito de cada evento
        </p>
      </div>
      <div className="mb-12 sm:mb-14 lg:mb-16">
        <div className="hidden flex-wrap justify-center gap-4 sm:flex lg:gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={`sk-tab-${i}`}
              className="h-12 w-24 animate-pulse rounded-2xl bg-gray-200 px-6 py-3 lg:px-8 lg:py-4"
            />
          ))}
        </div>
      </div>
      <div className="from-night via-oxford-blue to-yinmn-blue relative mb-12 overflow-hidden rounded-2xl bg-gradient-to-br p-6 shadow-2xl sm:mb-14 sm:p-8 lg:mb-16 lg:rounded-3xl lg:p-12 xl:p-16">
        <div className="relative z-10 mb-8 sm:mb-10 lg:mb-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="bg-gold h-12 w-12 flex-shrink-0 animate-pulse rounded-2xl sm:h-16 sm:w-16 lg:h-20 lg:w-20 lg:rounded-3xl" />
            <div className="flex-1">
              <div className="mb-2 h-8 animate-pulse rounded bg-gray-300" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-gray-300" />
            </div>
          </div>
        </div>
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={`sk-card-${i}`}
              className="h-64 animate-pulse rounded-xl bg-white/10"
            />
          ))}
        </div>
      </div>
    </div>
  </section>
)

interface TabsProps {
  theme: string | undefined
  active: number
  onChange: (i: number) => void
}

const MobileTabs = ({ theme, active, onChange }: TabsProps) => (
  <div className="scrollbar-hide flex gap-3 overflow-x-auto px-2 pb-4 sm:hidden">
    {equipmentCategories.map((category, index) => {
      const Icon = category.icon
      const activeCls = `bg-gradient-to-r ${category.gradient} text-night shadow-xl ${category.shadowColor} animate-glow`
      return (
        <MagneticButton
          key={category.id}
          onClick={() => onChange(index)}
          className={`font-montserrat flex flex-shrink-0 items-center space-x-2 rounded-xl px-4 py-3 font-bold transition-all duration-500 ${
            active === index ? activeCls : inactiveTabStyles(theme)
          }`}
        >
          <Icon
            className={`h-4 w-4 ${active === index ? "animate-bounce" : ""}`}
          />
          <span className="text-sm">{category.title}</span>
          {active === index && <Zap className="h-3 w-3 animate-pulse" />}
        </MagneticButton>
      )
    })}
  </div>
)

const DesktopTabs = ({ theme, active, onChange }: TabsProps) => (
  <div className="hidden flex-wrap justify-center gap-4 sm:flex lg:gap-6">
    {equipmentCategories.map((category, index) => {
      const Icon = category.icon
      const activeCls = `bg-gradient-to-r ${category.gradient} text-night shadow-2xl ${category.shadowColor} animate-glow scale-110`
      return (
        <MagneticButton
          key={category.id}
          onClick={() => onChange(index)}
          className={`font-montserrat flex items-center space-x-3 rounded-2xl px-6 py-3 font-bold transition-all duration-500 lg:px-8 lg:py-4 ${
            active === index ? activeCls : inactiveTabStyles(theme)
          }`}
        >
          <Icon
            className={`h-5 w-5 lg:h-6 lg:w-6 ${active === index ? "animate-bounce" : ""}`}
          />
          <span className="text-sm lg:text-base">{category.title}</span>
          {active === index && (
            <Zap className="h-4 w-4 animate-pulse lg:h-5 lg:w-5" />
          )}
        </MagneticButton>
      )
    })}
  </div>
)

const CategoryHeader = ({ category }: { category: EquipmentCategory }) => {
  const Icon = category.icon
  return (
    <div className="relative z-10 mb-8 sm:mb-10 lg:mb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <div
          className={`h-12 w-12 rounded-2xl bg-gradient-to-br sm:h-16 sm:w-16 lg:h-20 lg:w-20 lg:rounded-3xl ${category.gradient} animate-float flex flex-shrink-0 items-center justify-center shadow-2xl`}
        >
          <Icon className="h-6 w-6 text-white sm:h-8 sm:w-8 lg:h-10 lg:w-10" />
        </div>
        <div className="flex-1">
          <h3 className="font-playful text-isabelline mb-1 text-2xl font-black transition-colors duration-1000 sm:mb-2 sm:text-3xl lg:text-4xl">
            {category.title}
          </h3>
          <p className="font-montserrat text-isabelline/80 text-sm transition-colors duration-1000 sm:text-base lg:text-lg">
            {category.description}
          </p>
        </div>
        <div className="sm:ml-auto">
          <AnimatedCounter
            end={category.equipment.length}
            suffix=" equipos"
            className="font-playful text-gold text-xl font-black transition-colors duration-1000 sm:text-2xl lg:text-3xl"
          />
        </div>
      </div>
    </div>
  )
}

const EquipmentGrid = ({
  theme,
  category,
}: {
  theme: string | undefined
  category: EquipmentCategory
}) => (
  <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
    {category.equipment.map((item) => (
      <Card
        key={item.name}
        className="group relative overflow-hidden rounded-xl border-0 bg-white/10 shadow-xl backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      >
        <CardContent className="p-0">
          <div className="relative overflow-hidden">
            <img
              src={item.image || "/eventify1.jpg"}
              alt={item.name}
              className="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-36 lg:h-40"
            />
            <div className="absolute top-2 right-2 flex items-center space-x-1 rounded-lg bg-black/40 px-2 py-1 backdrop-blur-sm sm:top-3 sm:right-3">
              <Star className="text-gold h-3 w-3 fill-current" />
              <span className="text-xs font-medium text-white">
                {item.rating}
              </span>
            </div>
          </div>
          <div className="p-4 sm:p-5 lg:p-6">
            <h4
              className={`font-montserrat mb-2 text-lg font-bold transition-colors sm:text-xl ${theme === "dark" ? "text-gold group-hover:text-gold/80" : "text-isabelline group-hover:text-gold"}`}
            >
              {item.name}
            </h4>
            <p
              className={`mb-4 text-xs transition-colors duration-1000 sm:text-sm ${theme === "dark" ? "text-gold/70" : "text-isabelline/70"}`}
            >
              {item.specs}
            </p>
            <div className="text-center">
              <MagneticButton
                size="sm"
                variant="outline"
                className="border-gold/50 font-montserrat text-gold hover:border-gold hover:bg-gold hover:text-night w-full rounded-lg px-3 py-2 text-xs font-medium transition-all duration-200 sm:px-4 sm:text-sm"
                onClick={() => {
                  scrollToSection("contacto")
                  trackButtonClick(
                    "quote",
                    "equipment",
                    `cotizar_${item.name.toLowerCase().replace(/\s+/g, "_")}`
                  )
                }}
              >
                Cotizar
              </MagneticButton>
            </div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
)

const CTASection = ({ theme }: { theme: string | undefined }) => (
  <div
    className={`relative overflow-hidden rounded-xl border p-6 backdrop-blur-sm transition-all duration-1000 sm:p-8 lg:rounded-2xl lg:p-12 ${theme === "dark" ? "border-gold/30 bg-oxford-blue/30" : "border-yinmn-blue/20 bg-white/80"}`}
  >
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 text-center sm:mb-8">
        <div
          className={`mb-3 inline-flex items-center space-x-2 rounded-full border px-3 py-2 text-xs transition-all duration-1000 sm:mb-4 sm:px-4 sm:text-sm ${theme === "dark" ? "border-gold/30 bg-gold/20" : "border-gold/20 bg-gold/10"}`}
        >
          <Sparkles className="text-gold h-3 w-3 sm:h-4 sm:w-4" />
          <span className="font-montserrat text-gold font-medium">
            Solicitud Personalizada
          </span>
        </div>
        <h3
          className={`font-montserrat mb-3 text-xl leading-tight font-bold transition-colors duration-1000 sm:mb-4 sm:text-2xl md:text-3xl lg:text-4xl ${theme === "dark" ? "text-isabelline" : "text-night"}`}
        >
          ¿No encuentras el equipo que necesitas?
        </h3>
        <p
          className={`px-2 text-sm leading-relaxed transition-colors duration-1000 sm:text-base lg:text-lg ${theme === "dark" ? "text-isabelline/90" : "text-oxford-blue/80"}`}
        >
          Tenemos acceso a un inventario completo de equipos profesionales. Si
          tienes requerimientos específicos, podemos conseguir exactamente lo
          que tu evento necesita.
        </p>
      </div>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:mb-8 sm:grid-cols-3 sm:gap-6">
        {[
          {
            icon: Zap,
            title: "Respuesta Rápida",
            desc: "Cotización en menos de 24 horas",
          },
          {
            icon: Star,
            title: "Calidad Garantizada",
            desc: "Solo equipos de marcas reconocidas",
          },
          {
            icon: ArrowRight,
            title: "Entrega Incluida",
            desc: "Instalación y soporte técnico",
          },
        ].map((f) => {
          const Icon = f.icon
          return (
            <div className="text-center" key={f.title}>
              <div
                className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-1000 sm:mb-3 sm:h-12 sm:w-12 sm:rounded-xl ${theme === "dark" ? "bg-gold text-night" : "bg-gold/20 text-gold"}`}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h4
                className={`font-montserrat mb-1 text-sm font-semibold transition-colors duration-1000 sm:mb-2 sm:text-base ${theme === "dark" ? "text-isabelline" : "text-night"}`}
              >
                {f.title}
              </h4>
              <p
                className={`text-xs transition-colors duration-1000 sm:text-sm ${theme === "dark" ? "text-isabelline/80" : "text-oxford-blue/70"}`}
              >
                {f.desc}
              </p>
            </div>
          )
        })}
      </div>
      <div className="text-center">
        <MagneticButton
          size="lg"
          className="bg-gold font-montserrat text-night hover:bg-gold/90 mb-3 w-full px-6 py-3 text-sm font-bold shadow-lg transition-all duration-200 sm:mb-4 sm:w-auto sm:px-8 sm:py-4 sm:text-base lg:text-lg"
          onClick={() => {
            scrollToSection("contacto")
            trackButtonClick("equipment", "showcase", "solicitar_equipos")
          }}
        >
          <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
          Solicitar Equipos Específicos
        </MagneticButton>
        <p
          className={`text-xs transition-colors duration-1000 sm:text-sm ${theme === "dark" ? "text-isabelline/70" : "text-oxford-blue/60"}`}
        >
          O escríbenos a{" "}
          <span
            className={`font-medium transition-colors duration-1000 ${theme === "dark" ? "text-gold" : "text-yinmn-blue"}`}
          >
            contacto@eventify.com.co
          </span>
        </p>
      </div>
    </div>
  </div>
)

export function EquipmentShowcase() {
  const [activeCategory, setActiveCategory] = useState(0)
  const { theme } = useTheme()
  const mounted = useMounted()

  if (!mounted) return <LoadingSkeleton />

  const currentCategory = equipmentCategories[activeCategory]

  return (
    <section
      id="equipos"
      className={`relative overflow-hidden py-12 transition-all duration-1000 sm:py-16 lg:py-24 ${
        theme === "dark"
          ? "from-night via-oxford-blue/90 to-yinmn-blue/80 bg-gradient-to-br"
          : "from-isabelline to-gold/5 bg-gradient-to-br via-white"
      }`}
    >
      {/* Eventify Watermark - Desktop Only */}
      <SectionWatermark />

      <div className="hidden sm:block">
        <AnimatedEquipmentBackground />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-16 lg:mb-20">
          <div
            className={`group font-montserrat mb-6 inline-flex items-center space-x-2 rounded-full border px-4 py-3 text-xs font-black shadow-2xl backdrop-blur-xl transition-all duration-500 sm:mb-8 sm:space-x-4 sm:px-6 sm:py-4 sm:text-sm lg:mb-10 lg:px-10 lg:py-5 ${
              theme === "dark"
                ? "border-gold/40 from-gold/25 via-gold/15 to-gold/25 text-gold hover:shadow-gold/40 bg-gradient-to-r hover:shadow-2xl"
                : "border-gold/30 from-gold/20 via-gold/10 to-gold/20 text-gold hover:shadow-gold/25 bg-gradient-to-r"
            }`}
          >
            <Star className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
            <span>Nuestros Equipos</span>
            <Sparkles className="h-4 w-4 animate-pulse sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
          </div>
          <h2
            className={`animate-fade-in font-playful mb-6 bg-gradient-to-r bg-clip-text px-2 text-3xl leading-tight font-black text-transparent transition-all duration-1000 sm:mb-8 sm:text-4xl md:text-5xl lg:mb-10 lg:text-6xl xl:text-7xl 2xl:text-8xl ${
              theme === "dark"
                ? "from-gold to-gold via-yellow-300"
                : "from-night via-oxford-blue to-yinmn-blue"
            }`}
          >
            Tecnología de Vanguardia
          </h2>
          <p
            className={`font-montserrat mx-auto max-w-4xl px-2 text-base leading-relaxed transition-colors duration-1000 sm:text-lg md:text-xl lg:text-xl xl:text-2xl ${
              theme === "dark" ? "text-gold/90" : "text-oxford-blue/80"
            }`}
          >
            Contamos con equipos de última generación para garantizar la calidad
            técnica y el éxito de cada evento
          </p>
        </div>

        <div className="mb-12 sm:mb-14 lg:mb-16">
          <MobileTabs
            theme={theme}
            active={activeCategory}
            onChange={setActiveCategory}
          />
          <DesktopTabs
            theme={theme}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <div
          className={`relative mb-12 overflow-hidden rounded-2xl p-6 shadow-2xl transition-all duration-1000 sm:mb-14 sm:p-8 lg:mb-16 lg:rounded-3xl lg:p-12 xl:p-16 ${
            theme === "dark"
              ? "from-oxford-blue via-yinmn-blue/80 to-night bg-gradient-to-br"
              : "from-night via-oxford-blue to-yinmn-blue bg-gradient-to-br"
          }`}
        >
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${
              theme === "dark"
                ? "bg-[radial-gradient(circle_at_30%_30%,rgba(212,174,47,0.2),transparent_70%)]"
                : "bg-[radial-gradient(circle_at_30%_30%,rgba(212,174,47,0.1),transparent_70%)]"
            }`}
          />
          <div
            className={`absolute inset-0 transition-opacity duration-1000 ${
              theme === "dark"
                ? "bg-[radial-gradient(circle_at_70%_70%,rgba(65,90,119,0.2),transparent_70%)]"
                : "bg-[radial-gradient(circle_at_70%_70%,rgba(65,90,119,0.1),transparent_70%)]"
            }`}
          />

          <CategoryHeader category={currentCategory} />
          <EquipmentGrid theme={theme} category={currentCategory} />
        </div>

        <CTASection theme={theme} />
      </div>
    </section>
  )
}
