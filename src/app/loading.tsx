// 🚀 Enterprise-level loading component with progressive skeleton patterns
// Following React Suspense best practices and modern UX principles

import type React from "react"

// 🎨 Skeleton components following React.dev glimmer pattern
const GlimmerBase = ({ className = "", ...props }: { className?: string }) => (
  <div
    className={`animate-shimmer from-isabelline/20 via-gold/30 to-isabelline/20 rounded bg-gradient-to-r bg-[length:200%_100%] ${className}`}
    {...props}
  />
)

const HeaderSkeleton = () => (
  <header className="bg-background/80 border-border/40 fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-sm">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between">
        {/* Logo placeholder */}
        <div className="flex items-center space-x-3">
          <GlimmerBase className="h-10 w-10 rounded-full" />
          <GlimmerBase className="h-6 w-24 rounded" />
        </div>

        {/* Navigation placeholders */}
        <nav className="hidden items-center space-x-8 md:flex">
          <GlimmerBase className="h-4 w-16 rounded" />
          <GlimmerBase className="h-4 w-20 rounded" />
          <GlimmerBase className="h-4 w-18 rounded" />
          <GlimmerBase className="h-4 w-14 rounded" />
        </nav>

        {/* Actions placeholder */}
        <div className="flex items-center space-x-4">
          <GlimmerBase className="h-8 w-8 rounded-full" />
          <GlimmerBase className="h-8 w-20 rounded-md" />
        </div>
      </div>
    </div>
  </header>
)

const HeroSkeleton = () => (
  <section className="px-4 pt-24 pb-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-4xl text-center">
      {/* Main heading skeleton */}
      <div className="mb-6 space-y-3">
        <GlimmerBase className="mx-auto h-8 w-3/4 rounded-md" />
        <GlimmerBase className="mx-auto h-8 w-2/3 rounded-md" />
        <GlimmerBase className="mx-auto h-8 w-1/2 rounded-md" />
      </div>

      {/* Subtitle skeleton */}
      <div className="mb-8 space-y-2">
        <GlimmerBase className="mx-auto h-4 w-5/6 rounded" />
        <GlimmerBase className="mx-auto h-4 w-4/6 rounded" />
      </div>

      {/* CTA buttons skeleton */}
      <div className="flex flex-col justify-center gap-4 sm:flex-row">
        <GlimmerBase className="h-12 w-40 rounded-lg" />
        <GlimmerBase className="h-12 w-36 rounded-lg" />
      </div>
    </div>
  </section>
)

const ServicesSkeleton = () => (
  <section className="px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl">
      {/* Section title skeleton */}
      <div className="mb-12 text-center">
        <GlimmerBase className="mx-auto mb-4 h-8 w-48 rounded-md" />
        <GlimmerBase className="mx-auto h-4 w-96 rounded" />
      </div>

      {/* Services grid skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="border-border/40 space-y-4 rounded-xl border p-6">
          <GlimmerBase className="h-12 w-12 rounded-lg" />
          <GlimmerBase className="h-6 w-3/4 rounded" />
          <div className="space-y-2">
            <GlimmerBase className="h-3 w-full rounded" />
            <GlimmerBase className="h-3 w-5/6 rounded" />
            <GlimmerBase className="h-3 w-4/6 rounded" />
          </div>
          <GlimmerBase className="h-8 w-24 rounded-md" />
        </div>
        <div className="border-border/40 space-y-4 rounded-xl border p-6">
          <GlimmerBase className="h-12 w-12 rounded-lg" />
          <GlimmerBase className="h-6 w-2/3 rounded" />
          <div className="space-y-2">
            <GlimmerBase className="h-3 w-full rounded" />
            <GlimmerBase className="h-3 w-4/5 rounded" />
            <GlimmerBase className="h-3 w-3/5 rounded" />
          </div>
          <GlimmerBase className="h-8 w-28 rounded-md" />
        </div>
        <div className="border-border/40 space-y-4 rounded-xl border p-6">
          <GlimmerBase className="h-12 w-12 rounded-lg" />
          <GlimmerBase className="h-6 w-5/6 rounded" />
          <div className="space-y-2">
            <GlimmerBase className="h-3 w-full rounded" />
            <GlimmerBase className="h-3 w-3/4 rounded" />
            <GlimmerBase className="h-3 w-1/2 rounded" />
          </div>
          <GlimmerBase className="h-8 w-20 rounded-md" />
        </div>
        <div className="border-border/40 space-y-4 rounded-xl border p-6">
          <GlimmerBase className="h-12 w-12 rounded-lg" />
          <GlimmerBase className="h-6 w-4/5 rounded" />
          <div className="space-y-2">
            <GlimmerBase className="h-3 w-full rounded" />
            <GlimmerBase className="h-3 w-5/6 rounded" />
            <GlimmerBase className="h-3 w-2/3 rounded" />
          </div>
          <GlimmerBase className="h-8 w-26 rounded-md" />
        </div>
        <div className="border-border/40 space-y-4 rounded-xl border p-6">
          <GlimmerBase className="h-12 w-12 rounded-lg" />
          <GlimmerBase className="h-6 w-3/5 rounded" />
          <div className="space-y-2">
            <GlimmerBase className="h-3 w-full rounded" />
            <GlimmerBase className="h-3 w-4/5 rounded" />
            <GlimmerBase className="h-3 w-3/4 rounded" />
          </div>
          <GlimmerBase className="h-8 w-22 rounded-md" />
        </div>
        <div className="border-border/40 space-y-4 rounded-xl border p-6">
          <GlimmerBase className="h-12 w-12 rounded-lg" />
          <GlimmerBase className="h-6 w-4/6 rounded" />
          <div className="space-y-2">
            <GlimmerBase className="h-3 w-full rounded" />
            <GlimmerBase className="h-3 w-5/6 rounded" />
            <GlimmerBase className="h-3 w-1/2 rounded" />
          </div>
          <GlimmerBase className="h-8 w-24 rounded-md" />
        </div>
      </div>
    </div>
  </section>
)

const AboutSkeleton = () => (
  <section className="bg-muted/30 px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-4xl">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Text content skeleton */}
        <div className="space-y-6">
          <GlimmerBase className="h-8 w-2/3 rounded-md" />
          <div className="space-y-3">
            <GlimmerBase className="h-4 w-full rounded" />
            <GlimmerBase className="h-4 w-5/6 rounded" />
            <GlimmerBase className="h-4 w-4/5 rounded" />
            <GlimmerBase className="h-4 w-3/4 rounded" />
            <GlimmerBase className="h-4 w-3/4 rounded" />
          </div>
          <GlimmerBase className="h-10 w-32 rounded-lg" />
        </div>

        {/* Image placeholder */}
        <GlimmerBase className="h-64 w-full rounded-xl" />
      </div>
    </div>
  </section>
)

const ContactSkeleton = () => (
  <section className="px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-2xl">
      {/* Section title */}
      <div className="mb-8 text-center">
        <GlimmerBase className="mx-auto mb-4 h-8 w-48 rounded-md" />
        <GlimmerBase className="mx-auto h-4 w-80 rounded" />
      </div>

      {/* Form skeleton */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <GlimmerBase className="h-12 w-full rounded-lg" />
          <GlimmerBase className="h-12 w-full rounded-lg" />
        </div>
        <GlimmerBase className="h-12 w-full rounded-lg" />
        <GlimmerBase className="h-32 w-full rounded-lg" />
        <GlimmerBase className="h-12 w-full rounded-lg" />
      </div>
    </div>
  </section>
)

const ProgressIndicator = () => (
  <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 transform">
    <div className="bg-background/90 border-border/40 rounded-full border px-6 py-3 shadow-lg backdrop-blur-sm">
      <div className="flex items-center space-x-3">
        {/* Animated logo */}
        <div className="relative">
          <div className="border-gold/30 border-t-gold h-6 w-6 animate-spin rounded-full border-2" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-gold h-2 w-2 animate-pulse rounded-full" />
          </div>
        </div>

        {/* Loading text */}
        <div className="text-foreground text-sm font-medium">
          Cargando Eventify...
        </div>

        {/* Progress dots */}
        <div className="flex space-x-1">
          <div className="bg-gold h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.3s]" />
          <div className="bg-gold h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.15s]" />
          <div className="bg-gold h-1.5 w-1.5 animate-bounce rounded-full" />
        </div>
      </div>
    </div>
  </div>
)

// 🌟 Main Loading Component with progressive reveal
export default function Loading(): React.ReactElement {
  return (
    <output
      className="bg-background block min-h-screen"
      aria-label="Cargando contenido de Eventify"
    >
      {/* Skip to content for accessibility */}
      <a
        href="#main-content"
        className="bg-primary text-primary-foreground sr-only z-50 rounded-md px-4 py-2 focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
      >
        Saltar al contenido principal
      </a>

      {/* Progressive skeleton reveal with staggered animations */}
      <div className="animate-fade-in [animation-delay:0ms]">
        <HeaderSkeleton />
      </div>

      <main id="main-content" className="space-y-0">
        <div className="animate-fade-in [animation-delay:200ms]">
          <HeroSkeleton />
        </div>

        <div className="animate-fade-in [animation-delay:400ms]">
          <ServicesSkeleton />
        </div>

        <div className="animate-fade-in [animation-delay:600ms]">
          <AboutSkeleton />
        </div>

        <div className="animate-fade-in [animation-delay:800ms]">
          <ContactSkeleton />
        </div>
      </main>

      <div className="animate-fade-in [animation-delay:1000ms]">
        <ProgressIndicator />
      </div>

      {/* Accessible loading announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Preparando una experiencia increíble para eventos en Medellín. Por favor
        espere mientras cargamos el contenido.
      </div>

      {/* Subtle brand message */}
      <div className="text-muted-foreground fixed right-4 bottom-4 text-xs opacity-60">
        ✨ Eventos memorables en Medellín ✨
      </div>
    </output>
  )
}
