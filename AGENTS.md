# AGENTS.md

Instructions for AI coding agents working on StayWise.

## Tech Stack

- **Framework**: Expo SDK 54 with expo-router (file-based routing)
- **Language**: TypeScript (strict mode)
- **Backend**: Supabase (Postgres + Auth + RLS)
- **State**: TanStack Query v5 (server state), minimal client state
- **Forms**: react-hook-form + Zod validation
- **Styling**: NativeWind (Tailwind CSS for React Native)

## Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm start

# Run on platforms
pnpm run ios
pnpm run android
pnpm run web

# Type checking
npx tsc --noEmit

# Clear Metro cache (if styles/bundling issues)
npx expo start --clear
```

## Project Structure

```
app/                    # Expo Router screens (file = route)
├── (auth)/             # Public auth screens
├── (owner)/            # Protected owner routes
├── (tenant)/           # Protected tenant routes
└── (modals)/           # Modal screens

src/
├── components/ui/      # Reusable UI primitives
├── components/forms/   # Form inputs
├── components/shared/  # App-wide utilities
├── hooks/              # Custom React hooks
├── providers/          # Context providers
├── services/api/       # Raw Supabase functions
├── services/queries/   # React Query hooks
├── schemas/            # Zod validation schemas
└── types/              # TypeScript definitions

supabase/migrations/    # Database migrations
```

## Code Style

### Components
```typescript
// Named exports, props interface above component
interface ButtonProps {
  onPress: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export function Button({ onPress, children, variant = 'primary' }: ButtonProps) {
  return (
    <Pressable className="bg-primary-600 py-3 px-6 rounded-lg" onPress={onPress}>
      <Text className="text-white font-semibold">{children}</Text>
    </Pressable>
  );
}
```

### React Query Hooks
```typescript
// Query key factories for cache management
export const pgKeys = {
  all: ['pgs'] as const,
  lists: () => [...pgKeys.all, 'list'] as const,
  detail: (id: string) => [...pgKeys.all, 'detail', id] as const,
};

// Always invalidate on mutations
export function useCreatePG() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: pgApi.createPG,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: pgKeys.lists() }),
  });
}
```

### Naming Conventions
| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `Button.tsx`, `PhoneInput.tsx` |
| Hooks | camelCase + `use` | `useAuth.ts`, `usePGs.ts` |
| Schemas | camelCase + Schema | `phoneLoginSchema` |
| Types | PascalCase | `UserProfile`, `AuthContextType` |

## Testing

Manual testing checklist before PRs:

### Auth Flow
- Phone number validation works
- OTP verification completes
- Role selection redirects correctly
- Session persists across app restart

### Data Operations
- CRUD operations reflect in UI immediately
- React Query cache invalidates properly
- RLS policies block cross-user access

## Git Workflow

### Branch Naming
```
feature/add-payment-gateway
fix/auth-redirect-loop
docs/update-readme
```

### Commit Messages
```
feat(auth): add biometric login option
fix(payments): resolve currency formatting
refactor(hooks): simplify useProtectedRoute
```

## Boundaries

### Always Do
- Use TypeScript strict mode
- Validate forms with Zod schemas
- Invalidate React Query cache after mutations
- Use NativeWind classes for styling (no inline styles)
- Handle loading and error states in components

### Ask First
- Database schema changes (requires migration)
- Adding new dependencies
- Modifying auth flow or RLS policies
- Changes to `app/_layout.tsx` (root layout)

### Never Do
- Commit `.env.local` or any secrets
- Disable TypeScript strict checks
- Use `any` type (use `unknown` if needed)
- Skip Zod validation on user inputs
- Bypass RLS with service role key in client code
- Use emojis in code, comments, or commit messages

## Documentation

- [docs/architecture.md](docs/architecture.md) - System design
- [docs/database.md](docs/database.md) - Schema and RLS
- [docs/development.md](docs/development.md) - Workflow guide
- [app/README.md](app/README.md) - Routing and auth
- [src/README.md](src/README.md) - Components and styling
- [src/services/README.md](src/services/README.md) - API patterns
