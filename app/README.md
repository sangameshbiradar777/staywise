# App Routing & Authentication

This document covers the Expo Router file-based routing and authentication flow.

## Routing Structure

StayWise uses [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation:

```
app/
├── _layout.tsx              # Root layout (providers, fonts)
├── index.tsx                # Entry point (auth redirect)
├── +not-found.tsx           # 404 screen
│
├── (auth)/                  # Authentication routes (public)
│   ├── _layout.tsx          # Auth stack layout
│   ├── welcome.tsx          # Landing screen
│   ├── phone-login.tsx      # Phone number input
│   ├── verify-otp.tsx       # OTP verification
│   └── select-role.tsx      # Role selection (new users)
│
├── (owner)/                 # Owner routes (protected)
│   ├── _layout.tsx          # Owner stack with auth guard
│   └── (tabs)/              # Tab navigator
│       ├── _layout.tsx      # Tab bar configuration
│       ├── index.tsx        # Dashboard
│       ├── pgs.tsx          # PG list
│       ├── tenants.tsx      # Tenant list
│       ├── payments.tsx     # Payment history
│       └── profile.tsx      # User profile
│
├── (tenant)/                # Tenant routes (protected)
│   ├── _layout.tsx          # Tenant stack with auth guard
│   └── (tabs)/              # Tab navigator
│       ├── _layout.tsx      # Tab bar configuration
│       ├── index.tsx        # Home/Dashboard
│       ├── payments.tsx     # Payment history
│       ├── complaints.tsx   # Complaints list
│       └── profile.tsx      # User profile
│
└── (modals)/                # Modal routes
    ├── _layout.tsx          # Modal presentation config
    ├── add-pg.tsx           # Add PG form
    └── add-tenant.tsx       # Add tenant form
```

## Route Groups

Parentheses `()` create route groups that don't affect the URL:

| Group | Purpose | Access |
|-------|---------|--------|
| `(auth)` | Authentication screens | Public |
| `(owner)` | Owner/manager dashboard | Protected (OWNER, MANAGER) |
| `(tenant)` | Tenant dashboard | Protected (TENANT) |
| `(modals)` | Modal screens | Context-dependent |

## Authentication Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Welcome   │────►│ Phone Login │────►│ Verify OTP  │────►│ Select Role │
│   Screen    │     │   Screen    │     │   Screen    │     │   Screen    │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
                          │                    │                    │
                          ▼                    ▼                    ▼
                    Supabase OTP         Verify Token         Update Profile
                    signInWithOtp()      verifyOtp()          updateUserRole()
                          │                    │                    │
                          └────────────────────┴────────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │ Role-based Home │
                                    │  Owner/Tenant   │
                                    └─────────────────┘
```

## Using Auth in Components

```typescript
import { useAuth } from '@/src/hooks/useAuth';

function MyComponent() {
  const {
    user,           // Supabase user object
    profile,        // Extended user profile from users table
    isAuthenticated,
    isLoading,
    signOut,
  } = useAuth();

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Redirect href="/(auth)/welcome" />;

  return <Text>Welcome, {profile?.full_name}</Text>;
}
```

## Protected Routes

Routes are protected using the `useProtectedRoute` hook in layout files:

```typescript
// app/(owner)/_layout.tsx
import { Stack } from 'expo-router';
import { useProtectedRoute } from '@/src/hooks/useProtectedRoute';
import { LoadingSpinner } from '@/src/components/shared';

export default function OwnerLayout() {
  // Only allow OWNER and MANAGER roles
  const { isLoading } = useProtectedRoute(['OWNER', 'MANAGER']);

  if (isLoading) return <LoadingSpinner fullScreen />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
```

```typescript
// app/(tenant)/_layout.tsx
export default function TenantLayout() {
  const { isLoading } = useProtectedRoute(['TENANT']);

  if (isLoading) return <LoadingSpinner fullScreen />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
```

## Navigation Patterns

### Programmatic Navigation

```typescript
import { router } from 'expo-router';

// Navigate to a screen
router.push('/(owner)/pgs');

// Navigate and replace (no back)
router.replace('/(auth)/welcome');

// Go back
router.back();

// Open modal
router.push('/(modals)/add-pg');
```

### Link Component

```typescript
import { Link } from 'expo-router';

<Link href="/(owner)/pgs">View PGs</Link>
```

## Layout Hierarchy

```
_layout.tsx (Root)
├── Providers (Auth, Query, etc.)
└── Slot
    ├── (auth)/_layout.tsx
    │   └── Stack Navigator
    ├── (owner)/_layout.tsx
    │   └── (tabs)/_layout.tsx
    │       └── Tab Navigator
    └── (tenant)/_layout.tsx
        └── (tabs)/_layout.tsx
            └── Tab Navigator
```

## Modal Configuration

Modals use transparent presentation:

```typescript
// app/(modals)/_layout.tsx
export default function ModalLayout() {
  return (
    <Stack
      screenOptions={{
        presentation: 'modal',
        headerShown: false,
      }}
    />
  );
}
```
