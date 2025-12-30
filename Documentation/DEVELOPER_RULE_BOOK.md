# Developer Rule Book & Documentation
## Jcasp Security Frontend

> **Version:** 1.0.0  
> **Last Updated:** 2024  
> **Purpose:** Comprehensive guide for developers working on the Jcasp Security Frontend project

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Naming Conventions](#naming-conventions)
4. [Creating Pages](#creating-pages)
5. [Component Guidelines](#component-guidelines)
6. [Code Style & Patterns](#code-style--patterns)
7. [Authentication & Authorization](#authentication--authorization)
8. [Styling Guidelines](#styling-guidelines)
9. [TypeScript Guidelines](#typescript-guidelines)
10. [File Organization](#file-organization)
11. [Best Practices](#best-practices)
12. [Development Workflow](#development-workflow)

---

## Project Overview

### Technology Stack

- **Framework:** Next.js 16.1.1 (App Router)
- **Language:** TypeScript 5
- **UI Library:** React 19.2.3
- **Styling:** Tailwind CSS v4
- **Component Library:** ShadCN UI (New York style)
- **Icons:** Lucide React
- **State Management:** React Hooks (useState, useEffect, custom hooks)

### Key Features

- Role-Based Access Control (RBAC) - Admin and User roles
- Protected routes with middleware
- Dashboard layouts for different user roles
- Authentication system
- Responsive design with dark mode support

---

## Project Structure

```
Jcasp-security-frontend/
├── app/                          # Next.js App Router directory
│   ├── (auth)/                   # Route group for authentication pages
│   │   ├── layout.tsx           # Auth layout wrapper
│   │   ├── login/
│   │   │   └── page.tsx         # Login page
│   │   └── register/
│   │       └── page.tsx         # Register page
│   ├── (dashboard)/              # Route group for dashboard pages
│   │   ├── layout.tsx           # Dashboard layout with sidebar
│   │   ├── admin/               # Admin-only routes
│   │   │   ├── page.tsx         # Admin dashboard home
│   │   │   ├── users/
│   │   │   │   └── page.tsx     # User management
│   │   │   ├── roles/
│   │   │   │   └── page.tsx     # Role management
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx     # Analytics page
│   │   │   └── settings/
│   │   │       └── page.tsx     # Admin settings
│   │   └── user/                # User routes (accessible by both)
│   │       ├── page.tsx         # User dashboard home
│   │       ├── profile/
│   │       │   └── page.tsx     # User profile
│   │       ├── tasks/
│   │       │   └── page.tsx     # User tasks
│   │       └── settings/
│   │           └── page.tsx     # User settings
│   ├── api/                      # API routes
│   │   └── auth/
│   │       └── route.ts         # Auth API endpoint
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page (redirects)
│   └── globals.css              # Global styles
│
├── components/                   # React components
│   ├── dashboard/               # Dashboard-specific components
│   │   ├── layout-wrapper.tsx   # Dashboard layout wrapper
│   │   ├── navbar.tsx           # Top navigation bar
│   │   ├── sidebar.tsx          # Sidebar navigation
│   │   └── role-guard.tsx       # Role-based access control
│   └── ui/                      # ShadCN UI components
│       ├── button.tsx
│       ├── input.tsx
│       ├── sidebar.tsx
│       └── ...                  # Other UI components
│
├── hooks/                       # Custom React hooks
│   ├── use-auth.ts              # Authentication hook
│   ├── use-rbac.ts              # RBAC hook
│   └── use-mobile.ts            # Mobile detection hook
│
├── lib/                         # Utility functions
│   ├── auth.ts                  # Authentication utilities
│   ├── rbac.ts                  # RBAC utilities
│   ├── constants.ts             # Application constants
│   └── utils.ts                 # General utilities (cn function)
│
├── types/                       # TypeScript type definitions
│   ├── auth.ts                  # Authentication types
│   ├── user.ts                  # User types
│   └── rbac.ts                  # RBAC types
│
├── middleware.ts                # Next.js middleware for route protection
│
├── Documentation/               # Project documentation
│   ├── README.md
│   ├── DEVELOPER_RULE_BOOK.md   # This file
│   └── modules/                 # Module-specific docs
│
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── components.json              # ShadCN UI configuration
└── next.config.ts               # Next.js configuration
```

### Directory Purpose

- **`app/`**: Contains all pages and routes using Next.js App Router
- **`components/`**: Reusable React components
- **`hooks/`**: Custom React hooks for shared logic
- **`lib/`**: Utility functions and helpers
- **`types/`**: TypeScript type definitions
- **`public/`**: Static files served at root

---

## Naming Conventions

### Files and Directories

#### Pages (`app/` directory)
- **Format:** `page.tsx` (lowercase, Next.js convention)
- **Location:** Must be in a folder matching the route
- **Example:**
  ```
  app/admin/users/page.tsx  → Route: /admin/users
  app/user/profile/page.tsx → Route: /user/profile
  ```

#### Components
- **Format:** `kebab-case.tsx` for files, `PascalCase` for component names
- **Location:** `components/` directory
- **Examples:**
  - File: `components/dashboard/navbar.tsx`
  - Component: `export function Navbar() { ... }`
  - File: `components/ui/button.tsx`
  - Component: `export function Button() { ... }`

#### Hooks
- **Format:** `use-kebab-case.ts` (file), `usePascalCase` (hook name)
- **Location:** `hooks/` directory
- **Examples:**
  - File: `hooks/use-auth.ts`
  - Hook: `export function useAuth() { ... }`
  - File: `hooks/use-rbac.ts`
  - Hook: `export function useRBAC() { ... }`

#### Utilities
- **Format:** `kebab-case.ts` (file), `camelCase` (function names)
- **Location:** `lib/` directory
- **Examples:**
  - File: `lib/auth.ts`
  - Function: `export async function login() { ... }`
  - File: `lib/utils.ts`
  - Function: `export function cn() { ... }`

#### Types
- **Format:** `kebab-case.ts` (file), `PascalCase` (type/interface names)
- **Location:** `types/` directory
- **Examples:**
  - File: `types/user.ts`
  - Interface: `export interface User { ... }`
  - File: `types/auth.ts`
  - Interface: `export interface AuthResponse { ... }`

### Code Naming

#### Variables and Functions
- **Format:** `camelCase`
- **Examples:**
  ```typescript
  const userName = 'John';
  const isAuthenticated = true;
  function getUserData() { ... }
  async function fetchUsers() { ... }
  ```

#### Constants
- **Format:** `UPPER_SNAKE_CASE`
- **Location:** `lib/constants.ts`
- **Examples:**
  ```typescript
  export const PUBLIC_ROUTES = ['/login', '/register'];
  export const DASHBOARD_ROUTES: Record<UserRole, string> = {
    admin: '/admin',
    user: '/user',
  };
  ```

#### Components
- **Format:** `PascalCase`
- **Examples:**
  ```typescript
  export function UserProfile() { ... }
  export function AdminDashboard() { ... }
  export default function LoginPage() { ... }
  ```

#### Types and Interfaces
- **Format:** `PascalCase`
- **Examples:**
  ```typescript
  export interface User { ... }
  export type UserRole = 'admin' | 'user';
  export type AuthState = { ... };
  ```

#### Route Groups (Next.js)
- **Format:** `(parentheses)` for route groups that don't affect URL
- **Examples:**
  ```
  app/(auth)/login/page.tsx      → Route: /login
  app/(dashboard)/admin/page.tsx → Route: /admin
  ```

---

## Creating Pages

### Step-by-Step Guide

#### 1. Determine the Route Structure

Decide where your page should be located based on the URL structure:

- **Admin pages:** `app/(dashboard)/admin/[page-name]/page.tsx`
- **User pages:** `app/(dashboard)/user/[page-name]/page.tsx`
- **Public pages:** `app/[page-name]/page.tsx`
- **Auth pages:** `app/(auth)/[page-name]/page.tsx`

#### 2. Create the Directory Structure

```bash
# Example: Creating an admin reports page
mkdir -p app/(dashboard)/admin/reports
```

#### 3. Create the Page File

Create `page.tsx` in the directory:

```typescript
/**
 * [Page Title] - Brief description
 */

'use client'; // Required if using hooks, state, or browser APIs

import { RoleGuard } from '@/components/dashboard/role-guard';
// Import other necessary components and hooks

export default function PageName() {
  // Component logic here

  return (
    <RoleGuard allowedRoles={['admin']}> {/* or ['user', 'admin'] */}
      <div>
        <h1 className="text-3xl font-bold mb-6">Page Title</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Page description
        </p>
        {/* Page content */}
      </div>
    </RoleGuard>
  );
}
```

### Page Template Examples

#### Admin Page Template

```typescript
/**
 * Admin [Feature] Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';
import { useAuth } from '@/hooks/use-auth';

export default function AdminFeaturePage() {
  const { user } = useAuth();

  return (
    <RoleGuard allowedRoles={['admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">Feature Name</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Description of what this page does.
        </p>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          {/* Your page content here */}
        </div>
      </div>
    </RoleGuard>
  );
}
```

#### User Page Template

```typescript
/**
 * User [Feature] Page
 */

'use client';

import { RoleGuard } from '@/components/dashboard/role-guard';
import { useAuth } from '@/hooks/use-auth';

export default function UserFeaturePage() {
  const { user } = useAuth();

  return (
    <RoleGuard allowedRoles={['user', 'admin']}>
      <div>
        <h1 className="text-3xl font-bold mb-6">Feature Name</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Description of what this page does.
        </p>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          {/* Your page content here */}
        </div>
      </div>
    </RoleGuard>
  );
}
```

#### Public Page Template

```typescript
/**
 * [Page Title]
 */

export default function PublicPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Page Title</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Page description
      </p>
      {/* Page content */}
    </div>
  );
}
```

### Important Notes for Pages

1. **Always use `'use client'`** if your page uses:
   - React hooks (useState, useEffect, etc.)
   - Browser APIs (window, document, etc.)
   - Event handlers
   - Custom hooks (useAuth, useRBAC, etc.)

2. **Protect pages with RoleGuard** for dashboard pages:
   ```typescript
   <RoleGuard allowedRoles={['admin']}>        // Admin only
   <RoleGuard allowedRoles={['user', 'admin']}> // Both roles
   ```

3. **Use consistent styling:**
   - Page title: `text-3xl font-bold mb-6`
   - Description: `text-gray-600 dark:text-gray-400 mb-8`
   - Content container: `bg-white dark:bg-gray-800 rounded-lg shadow-md p-6`

4. **Add JSDoc comments** at the top of every page file

---

## Component Guidelines

### Component Structure

```typescript
/**
 * [Component Name] - Brief description
 */

'use client'; // If needed

import { ... } from '...';

interface ComponentProps {
  // Props definition
}

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  // Hooks
  // State
  // Effects
  // Handlers
  // Render
  return (
    // JSX
  );
}
```

### Component Best Practices

1. **Single Responsibility:** Each component should do one thing well
2. **Reusability:** Make components reusable with props
3. **TypeScript:** Always type your props with interfaces
4. **Documentation:** Add JSDoc comments for complex components
5. **Naming:** Use descriptive, PascalCase names

### Component Location Rules

- **UI Components:** `components/ui/` - Generic, reusable UI elements
- **Dashboard Components:** `components/dashboard/` - Dashboard-specific components
- **Feature Components:** Create feature-specific folders if needed
  ```
  components/
    ├── ui/              # Generic UI components
    ├── dashboard/       # Dashboard components
    └── features/        # Feature-specific (if needed)
        └── users/
            └── user-card.tsx
  ```

### Example Component

```typescript
/**
 * User Card Component - Displays user information in a card format
 */

'use client';

import { User } from '@/types/user';
import { cn } from '@/lib/utils';

interface UserCardProps {
  user: User;
  className?: string;
  onClick?: () => void;
}

export function UserCard({ user, className, onClick }: UserCardProps) {
  return (
    <div
      className={cn(
        'bg-white dark:bg-gray-800 rounded-lg shadow-md p-6',
        onClick && 'cursor-pointer hover:shadow-lg transition-shadow',
        className
      )}
      onClick={onClick}
    >
      <h3 className="text-xl font-semibold mb-2">{user.name}</h3>
      <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
      <span className="inline-block mt-2 px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-sm capitalize">
        {user.role}
      </span>
    </div>
  );
}
```

---

## Code Style & Patterns

### File Header Comments

Every file should start with a JSDoc-style comment:

```typescript
/**
 * [File/Component Name] - Brief description
 * 
 * Optional additional details if needed
 */
```

### Import Order

1. React and Next.js imports
2. Third-party library imports
3. Internal imports (hooks, components, utils, types)
4. Relative imports (if any)

```typescript
// 1. React/Next.js
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// 2. Third-party
import { User as UserIcon } from 'lucide-react';

// 3. Internal - Hooks
import { useAuth } from '@/hooks/use-auth';
import { useRBAC } from '@/hooks/use-rbac';

// 4. Internal - Components
import { Button } from '@/components/ui/button';
import { RoleGuard } from '@/components/dashboard/role-guard';

// 5. Internal - Utils
import { cn } from '@/lib/utils';

// 6. Internal - Types
import { User } from '@/types/user';
```

### Function Patterns

#### Async Functions
```typescript
export async function fetchUserData(userId: string): Promise<User> {
  try {
    const response = await fetch(`/api/users/${userId}`);
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}
```

#### Event Handlers
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  // Handler logic
};

const handleClick = () => {
  // Handler logic
};
```

### Error Handling

Always handle errors appropriately:

```typescript
try {
  // Operation
} catch (error) {
  console.error('Operation failed:', error);
  // Show user-friendly error message
  setError('Something went wrong. Please try again.');
}
```

### Loading States

Always show loading states for async operations:

```typescript
const [isLoading, setIsLoading] = useState(false);

if (isLoading) {
  return <LoadingSpinner />;
}
```

---

## Authentication & Authorization

### Authentication Flow

1. User logs in via `/login` page
2. Auth token and user data stored in localStorage
3. Cookies set for middleware (`auth_token`, `user_role`)
4. User redirected to role-based dashboard

### Using Authentication

#### In Pages/Components

```typescript
import { useAuth } from '@/hooks/use-auth';

export default function MyPage() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <RedirectToLogin />;

  return <div>Welcome, {user?.name}</div>;
}
```

### Role-Based Access Control (RBAC)

#### Using RoleGuard Component

```typescript
import { RoleGuard } from '@/components/dashboard/role-guard';

// Admin only
<RoleGuard allowedRoles={['admin']}>
  <AdminContent />
</RoleGuard>

// Both admin and user
<RoleGuard allowedRoles={['user', 'admin']}>
  <UserContent />
</RoleGuard>

// With custom fallback
<RoleGuard 
  allowedRoles={['admin']}
  fallback={<div>Access Denied</div>}
>
  <AdminContent />
</RoleGuard>
```

#### Using useRBAC Hook

```typescript
import { useRBAC } from '@/hooks/use-rbac';

export default function MyComponent() {
  const { role, isAdmin, isUser, checkRouteAccess } = useRBAC();

  if (isAdmin) {
    // Show admin features
  }

  if (checkRouteAccess('/admin/users')) {
    // User can access this route
  }
}
```

### Route Protection

Routes are automatically protected by `middleware.ts`. To add new protected routes:

1. Update `lib/constants.ts`:
```typescript
export const ROUTE_ACCESS: Record<string, UserRole[]> = {
  '/admin': ['admin'],
  '/admin/users': ['admin'],
  '/user': ['user', 'admin'],
  // Add your route here
  '/admin/reports': ['admin'],
};
```

2. The middleware will automatically enforce access

---

## Styling Guidelines

### Tailwind CSS

We use Tailwind CSS v4 with utility classes.

#### Common Patterns

```typescript
// Container
className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6"

// Text
className="text-3xl font-bold mb-6"                    // Page title
className="text-gray-600 dark:text-gray-400 mb-8"      // Description
className="text-xl font-semibold mb-2"                  // Section title

// Buttons
className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"

// Grid Layouts
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"

// Flexbox
className="flex items-center justify-between gap-4"
```

### Using the `cn()` Utility

Always use `cn()` for conditional classes:

```typescript
import { cn } from '@/lib/utils';

<div className={cn(
  'base-classes',
  condition && 'conditional-classes',
  anotherCondition && 'more-classes',
  className // Allow className prop override
)}>
```

### Dark Mode

Always support dark mode using Tailwind's `dark:` prefix:

```typescript
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
```

### Responsive Design

Use Tailwind's responsive prefixes:

```typescript
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
className="text-sm md:text-base lg:text-lg"
className="p-4 md:p-6 lg:p-8"
```

### Color Scheme

- **Primary:** Blue (`bg-blue-600`, `text-blue-600`)
- **Success:** Green (`bg-green-500`, `text-green-600`)
- **Warning:** Orange (`bg-orange-500`, `text-orange-600`)
- **Error:** Red (`bg-red-500`, `text-red-600`)
- **Neutral:** Gray (`bg-gray-100`, `text-gray-600`)

---

## TypeScript Guidelines

### Type Definitions

Always define types for:
- Component props
- Function parameters and return types
- API responses
- State variables

### Type Location

- **Shared types:** `types/` directory
- **Component-specific types:** In the component file or separate file if complex

### Example Type Definitions

```typescript
// types/user.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

// In component
interface UserCardProps {
  user: User;
  onEdit?: (user: User) => void;
  className?: string;
}
```

### Type Safety

- Use `strict: true` in tsconfig.json (already enabled)
- Avoid `any` type - use `unknown` if type is truly unknown
- Use type guards when needed:
```typescript
function isUser(obj: unknown): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'email' in obj
  );
}
```

---

## File Organization

### Import Path Aliases

Use path aliases configured in `tsconfig.json`:

```typescript
// ✅ Good
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { User } from '@/types/user';

// ❌ Bad
import { Button } from '../../../components/ui/button';
```

### File Size Guidelines

- **Components:** Keep under 300 lines if possible
- **Pages:** Keep under 200 lines if possible
- **Utilities:** Keep functions focused and small
- **Split large files:** Break into smaller, focused modules

### Code Organization Within Files

1. Imports
2. Type definitions
3. Constants
4. Component/function definition
5. Exports

---

## Best Practices

### 1. Performance

- Use `'use client'` only when necessary
- Lazy load heavy components
- Optimize images with Next.js Image component
- Use React.memo for expensive components

### 2. Accessibility

- Use semantic HTML
- Add ARIA labels where needed
- Ensure keyboard navigation works
- Test with screen readers

### 3. Security

- Never expose sensitive data in client components
- Validate user input
- Use RoleGuard for protected content
- Sanitize data before rendering

### 4. Error Handling

- Always handle errors gracefully
- Show user-friendly error messages
- Log errors for debugging
- Provide fallback UI

### 5. Code Quality

- Write self-documenting code
- Add comments for complex logic
- Keep functions small and focused
- Follow DRY (Don't Repeat Yourself) principle

### 6. Testing Considerations

- Write testable code
- Separate business logic from UI
- Use dependency injection where appropriate

---

## Development Workflow

### Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd Jcasp-security-frontend
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

### Before Starting Work

1. **Read this documentation** thoroughly
2. **Review existing code** to understand patterns
3. **Check related files** before creating new ones
4. **Plan your implementation** before coding

### Creating a New Feature

1. **Plan the feature:**
   - What pages/components are needed?
   - What routes are required?
   - What permissions are needed?
   - What types/interfaces are needed?

2. **Create types first:**
   - Define interfaces in `types/`
   - Export and use consistently

3. **Create components:**
   - Start with UI components
   - Then create feature components
   - Follow naming conventions

4. **Create pages:**
   - Use appropriate template
   - Add RoleGuard if needed
   - Follow styling guidelines

5. **Add routes to constants:**
   - Update `lib/constants.ts` if needed
   - Update sidebar navigation if needed

6. **Test thoroughly:**
   - Test all user roles
   - Test responsive design
   - Test dark mode
   - Test error cases

### Code Review Checklist

Before submitting code, ensure:

- [ ] Follows naming conventions
- [ ] Has proper TypeScript types
- [ ] Includes JSDoc comments
- [ ] Uses path aliases (@/)
- [ ] Handles errors appropriately
- [ ] Shows loading states
- [ ] Supports dark mode
- [ ] Is responsive
- [ ] Uses RoleGuard for protected content
- [ ] Follows code style guidelines
- [ ] No console.logs in production code
- [ ] No commented-out code

### Common Tasks

#### Adding a New Admin Page

1. Create directory: `app/(dashboard)/admin/[feature-name]/`
2. Create `page.tsx` with admin template
3. Add route to sidebar in `components/dashboard/sidebar.tsx`
4. Update `lib/constants.ts` if needed

#### Adding a New User Page

1. Create directory: `app/(dashboard)/user/[feature-name]/`
2. Create `page.tsx` with user template
3. Add route to sidebar in `components/dashboard/sidebar.tsx`

#### Adding a New UI Component

1. Use ShadCN CLI: `npx shadcn@latest add [component-name]`
2. Or create manually in `components/ui/`
3. Follow ShadCN patterns
4. Export from component file

#### Adding a New Hook

1. Create file: `hooks/use-[feature-name].ts`
2. Export hook: `export function useFeatureName() { ... }`
3. Use TypeScript types
4. Add JSDoc comments

---

## Quick Reference

### Path Aliases

```typescript
@/components  → components/
@/hooks       → hooks/
@/lib         → lib/
@/types       → types/
```

### Common Imports

```typescript
// Hooks
import { useAuth } from '@/hooks/use-auth';
import { useRBAC } from '@/hooks/use-rbac';

// Components
import { RoleGuard } from '@/components/dashboard/role-guard';
import { Button } from '@/components/ui/button';

// Utils
import { cn } from '@/lib/utils';
import { getDashboardRoute } from '@/lib/rbac';

// Types
import { User } from '@/types/user';
import { UserRole } from '@/types/rbac';
```

### Common Patterns

```typescript
// Page with auth
'use client';
import { RoleGuard } from '@/components/dashboard/role-guard';

export default function Page() {
  return (
    <RoleGuard allowedRoles={['admin']}>
      {/* Content */}
    </RoleGuard>
  );
}

// Component with props
interface Props {
  title: string;
  className?: string;
}

export function Component({ title, className }: Props) {
  return <div className={cn('base', className)}>{title}</div>;
}
```

---

## Support & Questions

If you have questions or need clarification:

1. **Review this documentation** first
2. **Check existing code** for examples
3. **Review module documentation** in `Documentation/modules/`
4. **Ask the team** for guidance

---

## Changelog

### Version 1.0.0
- Initial developer rule book
- Comprehensive naming conventions
- Page creation guidelines
- Component guidelines
- Code style patterns

---

**Remember:** Consistency is key. Follow these guidelines to maintain code quality and make collaboration easier for everyone on the team.

