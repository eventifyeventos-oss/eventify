# Eventify - Project Architecture

## 📁 Project Structure

```text
Eventify/
├── docs/                    # Project documentation
├── public/                  # Static assets (cleaned)
├── src/                     # Source code (NEW)
│   ├── app/                 # Next.js App Router pages
│   │   ├── layout.tsx       # Root layout with fonts & metadata
│   │   ├── page.tsx         # Home page composition
│   │   └── globals.css      # Global styles & Tailwind imports
│   ├── components/          # React components (modularized)
│   │   ├── ui/              # Reusable UI components (Radix/shadcn)
│   │   ├── layout/          # Layout components (Header, Footer)
│   │   ├── sections/        # Page sections (Hero, About, Services, etc.)
│   │   ├── effects/         # Custom animations & effects
│   │   └── brand/           # Brand-specific components (Logo)
│   ├── config/              # Configuration files
│   │   └── site.ts          # Site-wide configuration
│   ├── constants/           # Application constants
│   │   └── index.ts         # Company info, services, values
│   ├── lib/                 # Utility functions
│   │   └── utils.ts         # Class utilities (cn function)
│   ├── styles/              # Stylesheets
│   │   └── globals.css      # Global CSS & Tailwind
│   └── types/               # TypeScript type definitions
│       └── index.ts         # Interface definitions
├── components.json          # shadcn/ui configuration
├── next.config.mjs          # Next.js configuration
├── package.json             # Dependencies & scripts
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## 🏗️ Architecture Principles

### 1. **Separation of Concerns**

- **UI Components**: Pure, reusable components in `src/components/ui/`
- **Business Logic**: Section components containing specific functionality
- **Configuration**: Centralized in `src/config/` and `src/constants/`
- **Types**: Centralized TypeScript definitions in `src/types/`

### 2. **Import Path Organization**

- All imports use `@/` alias mapping to `src/`
- Example: `import { Button } from "@/components/ui/button"`
- Configured in `tsconfig.json` paths

### 3. **Component Categories**

#### UI Components (`src/components/ui/`)

- **Purpose**: Reusable, design-system components
- **Examples**: Button, Input, Card, Badge
- **Dependencies**: Radix UI primitives + Tailwind styling

#### Layout Components (`src/components/layout/`)

- **Purpose**: Page structure components
- **Examples**: Header (navigation), Footer
- **Dependencies**: UI components, brand components

#### Section Components (`src/components/sections/`)

- **Purpose**: Page content sections
- **Examples**: HeroSection, AboutSection, ServicesSection
- **Dependencies**: UI components, effects, constants

#### Effect Components (`src/components/effects/`)

- **Purpose**: Custom animations and interactive elements
- **Examples**: ParticleSystem, MagneticButton, MorphingBlob
- **Dependencies**: React hooks, custom CSS animations

#### Brand Components (`src/components/brand/`)

- **Purpose**: Brand-specific visual elements
- **Examples**: EventifyLogo
- **Dependencies**: Lucide icons, brand colors

## 🎨 Styling Strategy

### Tailwind CSS

- **Primary Configuration**: `tailwind.config.ts`
- **Custom Colors**: Night (#0D1B2A), Yinmn Blue (#475569), Oxford Blue (#1B263B), Gold (#D4AE2F)
- **Typography**: Montserrat font via Google Fonts
- **Responsive Design**: Mobile-first approach

### CSS Architecture

- **Global Styles**: `src/styles/globals.css`
- **Component Styles**: Tailwind utility classes
- **Custom Animations**: CSS variables and keyframes for effects

## 🔧 Development Workflow

### Package Management

- **Manager**: PNPM for fast, efficient installs
- **Scripts**:
  - `pnpm dev`: Development server
  - `pnpm build`: Production build
  - `pnpm lint`: ESLint checking
  - `pnpm format`: Prettier formatting

### Code Quality

- **ESLint**: Next.js and TypeScript rules
- **Prettier**: Code formatting
- **TypeScript**: Strict type checking
- **Husky**: Git hooks for quality gates (when configured)

## 📝 Key Configurations

### TypeScript (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Next.js (`next.config.mjs`)

```javascript
const nextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
}
```

## 🚀 Getting Started

1. **Install Dependencies**: `pnpm install`
2. **Start Development**: `pnpm dev`
3. **Build for Production**: `pnpm build`
4. **Format Code**: `pnpm format`
5. **Lint Code**: `pnpm lint`

## 📈 Scalability Considerations

- **Component Composition**: Easy to add new sections/features
- **Type Safety**: Full TypeScript coverage
- **Performance**: Next.js 15 optimizations, code splitting
- **Maintainability**: Clear separation of concerns, consistent patterns
- **Team Collaboration**: Standardized structure, documented patterns

## 🎯 Business Context

**Eventify** is a Colombian event services company specializing in:

- Professional audio systems
- Stage and platform setup
- Professional lighting
- LED screens and displays
- Sound engineering and microphones
- Complete event logistics

The website serves as a digital showcase and lead generation platform for the Medellin and Antioquia region market.
