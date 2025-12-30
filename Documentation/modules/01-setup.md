# Module 01: Setup & Configuration

## Overview

This module covers the initial setup and configuration of the Jcasp Security Frontend project.

## Technology Stack

### Core Framework
- **Next.js 16.1.1** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS v4** - Utility-first CSS framework
- **ShadCN UI** - Component library (New York style)
- **Lucide React** - Icon library
- **PostCSS** - CSS processing

### Development Tools
- **ESLint** - Code linting
- **Next.js ESLint Config** - Next.js specific linting rules

## Project Structure

```
Jcasp-security-frontend/
├── app/                    # Next.js App Router directory
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with Tailwind
├── components/            # React components
│   └── ui/                # ShadCN UI components
│       └── button.tsx     # Button component
├── lib/                   # Utility functions
│   └── utils.ts          # Utility functions (cn helper)
├── public/                # Static assets
├── Documentation/         # Project documentation
└── components.json        # ShadCN configuration
```

## Initial Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd Jcasp-security-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Configuration Files

### `package.json`
Contains project dependencies and scripts:
- `dev` - Start development server
- `build` - Build for production
- `start` - Start production server
- `lint` - Run ESLint

### `tsconfig.json`
TypeScript configuration with path aliases:
- `@/*` - Maps to project root

### `components.json`
ShadCN UI configuration:
- Style: New York
- Base color: Neutral
- CSS variables enabled
- Icon library: Lucide

### `postcss.config.mjs`
PostCSS configuration with Tailwind CSS plugin

### `next.config.ts`
Next.js configuration file

## Environment Setup

### Development Environment
- Development server runs on port 3000
- Hot module replacement enabled
- TypeScript strict mode enabled

### Build Configuration
- Production builds are optimized automatically
- Static assets are optimized
- Fonts are optimized using `next/font`

## Dependencies

### Production Dependencies
- `next` - Next.js framework
- `react` & `react-dom` - React libraries
- `@radix-ui/react-slot` - Radix UI primitives
- `class-variance-authority` - Component variant management
- `clsx` - Conditional class names
- `tailwind-merge` - Tailwind class merging utility
- `lucide-react` - Icon components

### Development Dependencies
- `tailwindcss` - Tailwind CSS framework
- `@tailwindcss/postcss` - Tailwind PostCSS plugin
- `typescript` - TypeScript compiler
- `@types/*` - TypeScript type definitions
- `eslint` - Linting tool
- `eslint-config-next` - Next.js ESLint config
- `tw-animate-css` - Tailwind animations

## Next Steps

After completing the initial setup:
1. Review the [UI Components](./02-ui-components.md) documentation
2. Set up authentication (see [Authentication](./03-authentication.md))
3. Configure API endpoints (see [API Integration](./05-api-integration.md))

