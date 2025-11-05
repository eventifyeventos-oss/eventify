# Eventify - Eventos Memorables en Medellín

> Transformamos tus ideas en experiencias inolvidables con tecnología de vanguardia

[![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

## 🎯 Acerca del Proyecto

**Eventify** es una plataforma web profesional para servicios de eventos en Medellín, Colombia. Especializada en proporcionar equipos de alta calidad y gestión integral de eventos para bodas, eventos corporativos, conciertos y celebraciones en toda la región de Antioquia.

### 🎪 Servicios Ofrecidos

- **🎵 Sonido Profesional**: Sistemas Line Array, consolas digitales
- **🎭 Tarimas y Escenarios**: Estructuras seguras y versátiles
- **🚚 Logística Integral**: Coordinación completa de transporte y montaje
- **🎤 Microfonía Avanzada**: Sistemas de microfonía profesional
- **💡 Iluminación**: Sistemas de iluminación profesional
- **📺 Pantallas LED**: Displays de alta calidad

## 🚀 Inicio Rápido

### Prerrequisitos

- **Node.js** >= 18.0.0
- **PNPM** >= 8.0.0 (recomendado)

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/osozzz/Eventify.git
cd Eventify

# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev
```

El proyecto estará disponible en [http://localhost:3000](http://localhost:3000)

## 🛠 Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Iniciar servidor de desarrollo
pnpm build            # Construir para producción
pnpm start            # Iniciar servidor de producción
pnpm preview          # Construir y previsualizar

# Calidad de código
pnpm lint             # Ejecutar ESLint
pnpm lint:fix         # Ejecutar ESLint y corregir automáticamente
pnpm type-check       # Verificar tipos de TypeScript
pnpm format           # Formatear código con Prettier
pnpm format:check     # Verificar formato del código

# Utilidades
pnpm clean            # Limpiar archivos de construcción
```

## 🏗 Arquitectura Técnica

### Stack Principal

- **Framework**: Next.js 15.2.4 con App Router
- **Frontend**: React 19 + TypeScript 5
- **Estilos**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI + shadcn/ui
- **Iconos**: Lucide React
- **Formularios**: React Hook Form + Zod
- **Animaciones**: Componentes personalizados con Canvas API

### Características Destacadas

- ✅ **Accesibilidad**: Componentes Radix UI para máxima accesibilidad
- ✅ **Responsive**: Diseño completamente adaptable
- ✅ **SEO Optimizado**: Metadatos completos y estructura semántica
- ✅ **Performance**: Optimizaciones automáticas de Next.js
- ✅ **TypeScript**: Tipado completo para mejor DX
- ✅ **Animaciones**: Efectos visuales avanzados (partículas, magnetic buttons)

## 📁 Estructura del Proyecto

```text
Eventify/
├── app/                          # App Router de Next.js
│   ├── layout.tsx               # Layout raíz
│   ├── page.tsx                 # Página principal
│   └── globals.css              # Estilos globales
├── components/                   # Componentes React
│   ├── brand/                   # Logo y branding
│   ├── effects/                 # Animaciones y efectos
│   ├── layout/                  # Header, Footer
│   ├── sections/                # Secciones de la página
│   └── ui/                      # Componentes UI reutilizables
├── lib/                         # Utilidades y configuraciones
├── public/                      # Archivos estáticos
└── styles/                      # Estilos adicionales
```

## 🎨 Sistema de Diseño

### Colores de Marca

```css
--night: #0a0a0a /* Negro principal */ --yinmn-blue: #415a77
  /* Azul corporativo */ --oxford-blue: #1b263b /* Azul oscuro */
  --gold: #d4ae2f /* Dorado destacado */ --isabelline: #f2efea /* Beige claro */;
```

### Tipografía

- **Fuente Principal**: Montserrat (300-900)
- **Idioma**: Español (lang="es")

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno si es necesario
3. Despliega automáticamente en cada push

### Otros Proveedores

El proyecto es compatible con cualquier proveedor que soporte Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 📞 Contacto

**Eventify** - Eventos Memorables en Medellín

- 🌐 Website: [En desarrollo]
- 📧 Email: [contacto@eventify.co]
- 📱 WhatsApp: [+57 xxx xxx xxxx]
- 📍 Ubicación: Medellín, Antioquia, Colombia

---

Construido con ❤️ en Medellín, Colombia
