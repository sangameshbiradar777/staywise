# Source Code Guide

This document covers component guidelines, naming conventions, and styling for the `src/` directory.

## Directory Structure

```
src/
├── components/
│   ├── ui/           # Primitive UI components
│   ├── layout/       # Page structure components
│   ├── forms/        # Form-specific inputs
│   └── shared/       # App-wide utilities
├── hooks/            # Custom React hooks
├── providers/        # Context providers
├── services/         # API and data layer (see services/README.md)
├── schemas/          # Zod validation schemas
├── constants/        # App constants
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## Component Guidelines

### Component Types

| Type | Location | Purpose |
|------|----------|---------|
| **UI Components** | `components/ui/` | Stateless, reusable primitives (Button, Input, Card) |
| **Layout Components** | `components/layout/` | Page structure (ScreenContainer, FullBleedScreen) |
| **Form Components** | `components/forms/` | Form-specific inputs (PhoneInput, OTPInput) |
| **Shared Components** | `components/shared/` | App-wide utilities (LoadingSpinner, EmptyState) |
| **Screen Components** | `app/` | Route screens with business logic |

### Component Template

```typescript
// src/components/ui/Button.tsx
import { Pressable, Text, ActivityIndicator } from 'react-native';
import { ReactNode } from 'react';

interface ButtonProps {
  onPress: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  onPress,
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
}: ButtonProps) {
  // Implementation
}
```

## Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `Button.tsx`, `PhoneInput.tsx` |
| Hooks | camelCase with `use` prefix | `useAuth.ts`, `usePGs.ts` |
| Utilities | camelCase | `formatters.ts` |
| Types | PascalCase with suffix | `AuthContextType`, `UserProfile` |
| Schemas | camelCase with suffix | `phoneLoginSchema` |
| Constants | SCREAMING_SNAKE_CASE | `USER_ROLES`, `API_ENDPOINTS` |

## Styling with NativeWind

StayWise uses [NativeWind](https://nativewind.dev) for Tailwind CSS styling in React Native.

### Basic Usage

```tsx
<View className="flex-1 bg-secondary-50 px-4">
  <Text className="text-2xl font-bold text-secondary-900">
    Hello World
  </Text>
</View>
```

### Custom Theme

Defined in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',
        600: '#2563eb',
        // ...
      },
      secondary: { /* slate colors */ },
      success: { /* green colors */ },
      warning: { /* amber colors */ },
      danger: { /* red colors */ },
    },
  },
}
```

### Color Usage

| Color | Usage |
|-------|-------|
| `primary-*` | Primary actions, links, active states |
| `secondary-*` | Text, backgrounds, borders |
| `success-*` | Success states, positive indicators |
| `warning-*` | Warnings, pending states |
| `danger-*` | Errors, destructive actions |

### Common Patterns

```tsx
// Cards
<View className="bg-white rounded-xl p-4 shadow-sm">

// Buttons
<Pressable className="bg-primary-600 py-3 px-6 rounded-lg">

// Text hierarchy
<Text className="text-xl font-semibold text-secondary-900">Title</Text>
<Text className="text-sm text-secondary-500">Subtitle</Text>

// Spacing
<View className="space-y-4">  {/* Vertical spacing */}
<View className="gap-2">      {/* Flex gap */}
```

## Validation Schemas

Located in `src/schemas/`, using [Zod](https://zod.dev):

```typescript
// src/schemas/auth.schema.ts
import { z } from 'zod';

export const phoneLoginSchema = z.object({
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  countryCode: z.string().default('+91'),
});

export type PhoneLoginInput = z.infer<typeof phoneLoginSchema>;
```

## Type Definitions

- `database.types.ts` - Auto-generated Supabase types
- `auth.types.ts` - Authentication-related types

Keep types close to where they're used. Only put shared types in `src/types/`.
