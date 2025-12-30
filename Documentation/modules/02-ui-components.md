# Module 02: UI Components

## Overview

This module covers the UI component system built with ShadCN UI and Tailwind CSS.

## ShadCN UI Configuration

The project uses ShadCN UI with the following configuration:
- **Style**: New York
- **Base Color**: Neutral
- **CSS Variables**: Enabled
- **Icon Library**: Lucide React
- **TypeScript**: Enabled
- **React Server Components**: Enabled

## Component Structure

### Location
All UI components are located in `components/ui/`

### Available Components

#### Button Component
- **Location**: `components/ui/button.tsx`
- **Variants**: Multiple button variants supported
- **Sizes**: Configurable button sizes
- **Usage**: Can be used as a button or as a child component

## Utility Functions

### `cn()` Function
Located in `lib/utils.ts`, this function combines `clsx` and `tailwind-merge` to:
- Merge Tailwind CSS classes
- Handle conditional classes
- Resolve class conflicts

**Usage Example:**
```typescript
import { cn } from "@/lib/utils"

<button className={cn(
  "base-classes",
  condition && "conditional-classes",
  className
)}>
```

## Path Aliases

The project uses TypeScript path aliases configured in `tsconfig.json`:
- `@/components` - Components directory
- `@/lib` - Utility functions
- `@/components/ui` - UI components
- `@/hooks` - Custom React hooks

## Styling Guidelines

### Tailwind CSS v4
The project uses Tailwind CSS v4 with:
- PostCSS integration
- CSS-based configuration (no `tailwind.config.js`)
- Theme customization via CSS variables in `globals.css`

### CSS Variables
Custom CSS variables are defined in `app/globals.css`:
- `--background` - Background color
- `--foreground` - Text color
- `--font-geist-sans` - Sans-serif font
- `--font-geist-mono` - Monospace font

### Dark Mode
Dark mode is supported through:
- CSS media queries (`prefers-color-scheme: dark`)
- Tailwind dark mode classes (`dark:` prefix)

## Adding New Components

### Using ShadCN CLI
To add new ShadCN components:
```bash
npx shadcn@latest add [component-name]
```

### Manual Component Creation
1. Create component file in `components/ui/`
2. Use the `cn()` utility for class merging
3. Follow ShadCN UI patterns and conventions
4. Export component with proper TypeScript types

## Component Best Practices

1. **TypeScript**: Always use proper TypeScript types
2. **Accessibility**: Follow WCAG guidelines
3. **Responsive Design**: Use Tailwind responsive classes
4. **Dark Mode**: Support both light and dark themes
5. **Reusability**: Create reusable, composable components

## Icons

Icons are provided by **Lucide React**. To use icons:
```typescript
import { IconName } from "lucide-react"

<IconName className="w-4 h-4" />
```

## Next Steps

- Review component usage in the application
- Add more ShadCN components as needed
- Customize theme colors and styles
- Implement custom components for specific use cases

