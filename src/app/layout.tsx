import type React from "react"
import type { Metadata, Viewport } from "next"
import { Montserrat } from "next/font/google"
import "@/styles/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { siteConfig } from "@/config/site"

// 🚀 Optimized Google Font configuration with performance best practices
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  preload: true,
  fallback: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
})

// 🎯 Complete SEO-optimized metadata following Next.js 15 best practices
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [
    {
      name: "Eventify Team",
      url: siteConfig.url,
    },
  ],
  creator: "Eventify Medellín",
  publisher: "Eventify",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "eventos medellín",
    "sonido profesional",
    "tarimas eventos",
    "iluminación eventos",
    "pantallas LED",
    "microfonía",
    "logística eventos",
    "bodas medellín",
    "eventos corporativos",
    "conciertos medellín",
    "antioquia eventos",
    "alquiler equipos",
    "producción eventos",
    "eventify",
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
    languages: {
      "es-CO": "/",
      es: "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Eventos profesionales en Medellín`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@eventify_colombia",
    site: "@eventify_colombia",
  },
  // 🎨 Favicon and app icons configuration
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "icon",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "icon",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  // verification: {
  //   google: "verification_token_here", // Add when Google Search Console is configured
  // },
  category: "business",
  classification: "Events & Entertainment",
  generator: "Next.js",
  manifest: "/site.webmanifest",
}

// 📱 Enhanced viewport configuration for optimal mobile experience
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#D4AE2F" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

// 🏗️ Enhanced root layout with enterprise-level optimizations
export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode
}) {
  // 🔧 Structured Data for enhanced SEO
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    sameAs: [siteConfig.links.instagram, siteConfig.links.facebook],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Medellín",
      addressRegion: "Antioquia",
      addressCountry: "CO",
    },
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 6.2442,
        longitude: -75.5812,
      },
      geoRadius: "50000", // 50km radius around Medellín
    },
    serviceType: [
      "Sonido Profesional",
      "Tarimas para Eventos",
      "Iluminación",
      "Pantallas LED",
      "Microfonía",
      "Logística de Eventos",
    ],
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: "+57-XXX-XXX-XXXX", // Replace with actual phone
    address: {
      "@type": "PostalAddress",
      addressLocality: "Medellín",
      addressRegion: "Antioquia",
      addressCountry: "Colombia",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.2442,
      longitude: -75.5812,
    },
    openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-15:00"],
    priceRange: "$$",
    currenciesAccepted: "COP",
    paymentAccepted: ["Cash", "Credit Card", "Bank Transfer"],
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: {
      "@id": `${siteConfig.url}#business`,
    },
    inLanguage: "es-CO",
  }

  return (
    <html
      lang="es-CO"
      className={`${montserrat.variable} scroll-smooth`}
      suppressHydrationWarning
      dir="ltr"
    >
      <head>
        {/* 🚀 Performance optimizations */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="//instagram.com" />
        <link rel="dns-prefetch" href="//facebook.com" />
        <link rel="dns-prefetch" href="//wa.me" />

        {/* 📊 Structured Data for Enhanced SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        {/* 🍎 Apple-specific optimizations */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content={siteConfig.name} />

        {/* 🤖 Additional bot optimizations */}
        <meta name="referrer" content="origin-when-cross-origin" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="bg-background text-foreground flex min-h-screen flex-col antialiased">
        <ThemeProvider
          enableAnalytics={true}
          enablePerformanceMonitoring={true}
          enableA11yAnnouncements={true}
          customStorageKey="eventify-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
