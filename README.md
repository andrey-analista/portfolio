# 🚀 Portfolio Monorepo

Modern portfolio web-app built with **SolidJS**, **TypeScript**, and **Liquid Glass Design System**.

## 🎨 Design Philosophy

- **Liquid Glass Agressivo**: Advanced glassmorphism with neon accents
- **Cores Brilhantes**: Electric blue, neon purple, cyber green, hot pink
- **Dual Theme**: Dark/Light mode with seamless transitions
- **Performance First**: SolidJS for minimal JS footprint

## 🏗️ Architecture

``` bash
    portfolio/
    ├── apps/
    │ ├── web/ # SolidStart frontend app
    │ └── api/ # Node.js/Express API (future)
    ├── packages/
    │ ├── ui/ # Liquid Glass Design System
    │ ├── utils/ # Shared utilities
    │ └── types/ # TypeScript definitions
    └── tools/ # Shared tooling configs
```


## 🛠️ Tech Stack

### Frontend
- **SolidStart** - Meta-framework for SolidJS
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **CSS Modules** - Component-scoped styles

### Build System
- **Turborepo** - Monorepo build system
- **pnpm** - Fast package manager
- **Vite** - Lightning-fast bundler

### Design System
- **Liquid Glass Components** - Custom glassmorphism library
- **Neon Animations** - Smooth transitions and effects
- **Color Theory Based** - Scientific color palette
- **Responsive First** - Mobile-optimized

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm 8+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Development Commands
```bash
# Start all apps in development mode
pnpm dev

# Build all packages and apps
pnpm build

# Type check all packages
pnpm type-check

# Lint all packages
pnpm lint

# Format code
pnpm format
```
## 📦 Packages

### @portfolio/web
Main SolidStart application with:

- File-based routing
- SSR/SSG capabilities
- Liquid Glass UI integration

### @portfolio/ui
Design system package containing:

- LiquidButton, LiquidCard components
- GlassContainer, NeonText components
- ThemeProvider and theme utilities
- Animation presets

### @portfolio/utils
Shared utilities:

- Theme management
- Animation helpers
- Validation functions
- String/color utilities

### @portfolio/types
TypeScript definitions for:

- Component props
- Theme system
- Portfolio content
- API responses

## 🎨 Design System

### Color Palette

- Primary: Electric Blue (#00D4FF)
- Secondary: Neon Purple (#8B5CF6)
- Accents: Cyber Green, Hot Pink, Solar Orange, Acid Yellow

### Components

- Liquid Glass: Advanced glassmorphism effects
- Neon Glow: Dynamic lighting effects
- Smooth Animations: Liquid-like transitions
- Responsive: Mobile-first approach

## 🔧 Configuration

### Turborepo
Configured for optimal caching and parallel builds.

### TypeScript
Strict mode enabled with path mapping for packages.

### Tailwind CSS
Extended with custom liquid glass utilities and animations.

## 📱 Features
- ⚡ Ultra Fast: SolidJS performance
- 🎨 Liquid Glass UI: Advanced glassmorphism
- 🌈 Neon Aesthetics: Vibrant color system
- 📱 Responsive: Mobile-optimized design
- 🔄 Theme Switching: Dark/Light modes
- 🚀 Modern Stack: Latest technologies
- 📦 Monorepo: Organized codebase
- 🔒 Type Safe: Full TypeScript coverage

## 🚀 Deployment
Ready for deployment on:

- Kubernetes (RKE1 baremetal cluster)
- Vercel (SolidStart native support)
- Netlify (Static export)
- Docker (Containerized builds)

## 📄 License
Private portfolio project.
---
Built with ❤️ using SolidJS and modern web technologies