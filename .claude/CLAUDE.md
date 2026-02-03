# Claude Code Instructions for StayWise

## Project Overview

StayWise is a React Native mobile app for PG (Paying Guest) rental management. It uses Expo with file-based routing, Supabase for backend, and TanStack Query for state management.

## Key Architecture Patterns

### File-Based Routing (Expo Router)
- Routes are defined by file structure in `app/`
- Parentheses `()` create route groups: `(auth)`, `(owner)`, `(tenant)`
- Each group has a `_layout.tsx` for navigation configuration
- Protected routes use `useProtectedRoute` hook in layouts

### Data Flow
```
Component → React Query Hook → API Function → Supabase
                ↓
           Cache Update
```

### State Management
- **Server state**: TanStack Query (no Redux/Zustand)
- **Auth state**: AuthProvider context
- **Form state**: react-hook-form with Zod validation
- **UI state**: Local component state only

## Code Patterns to Follow

### When creating components:
```typescript
// Always use named exports and interface for props
interface CardProps {
  title: string;
  children: ReactNode;
}

export function Card({ title, children }: CardProps) {
  return (
    <View className="bg-white rounded-xl p-4 shadow-sm">
      <Text className="text-lg font-semibold text-secondary-900">{title}</Text>
      {children}
    </View>
  );
}
```

### When creating API functions:
```typescript
// Place in src/services/api/
export async function getItems() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('items')
    .select('*')
    .eq('owner_id', user.id);

  if (error) throw error;
  return data;
}
```

### When creating React Query hooks:
```typescript
// Place in src/services/queries/
// Always define query key factory
export const itemKeys = {
  all: ['items'] as const,
  lists: () => [...itemKeys.all, 'list'] as const,
  detail: (id: string) => [...itemKeys.all, 'detail', id] as const,
};

export function useItems() {
  return useQuery({
    queryKey: itemKeys.lists(),
    queryFn: api.getItems,
  });
}

// Always invalidate cache on mutations
export function useCreateItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: itemKeys.lists() });
    },
  });
}
```

### When creating forms:
```typescript
// Define schema in src/schemas/
const itemSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  amount: z.number().positive('Amount must be positive'),
});

// Use in component
const { control, handleSubmit } = useForm({
  resolver: zodResolver(itemSchema),
});
```

### Import Aliases

Always use the `@/` alias for imports from `src/`:

```typescript
// ✅ Correct
import { Button } from '@/src/components/ui';
import { useAuth } from '@/src/hooks';
import { supabase } from '@/src/services/supabase/client';

// ❌ Avoid relative paths
import { Button } from '../../../components/ui';
```

### Error Handling

```typescript
// In API functions - throw errors for React Query to catch
export async function createItem(input: CreateItemInput) {
  const { data, error } = await supabase.from('items').insert(input).select().single();
  if (error) throw new Error(error.message);
  return data;
}

// In components - handle via mutation callbacks
const mutation = useCreateItem();
mutation.mutate(data, {
  onSuccess: () => router.back(),
  onError: (error) => Alert.alert('Error', error.message),
});
```

## Styling Rules

- Use NativeWind (Tailwind) classes exclusively
- No inline styles or StyleSheet.create
- Color palette: `primary-*`, `secondary-*`, `success-*`, `warning-*`, `danger-*`
- Common patterns:
  - Cards: `bg-white rounded-xl p-4 shadow-sm`
  - Buttons: `bg-primary-600 py-3 px-6 rounded-lg`
  - Text: `text-secondary-900` (dark), `text-secondary-500` (muted)

## Important Files

| File | Purpose |
|------|---------|
| `app/_layout.tsx` | Root layout with providers - modify carefully |
| `src/providers/AuthProvider.tsx` | Auth state management |
| `src/services/supabase/client.ts` | Supabase client config |
| `tailwind.config.js` | Theme and color definitions |
| `supabase/migrations/` | Database schema - requires migration for changes |

## Commands

```bash
pnpm install          # Install dependencies
pnpm start            # Start Expo dev server
pnpm run ios          # Run on iOS simulator
pnpm run android      # Run on Android emulator
npx tsc --noEmit      # Type check
npx expo start --clear # Clear Metro cache
```

## Environment Variables

Required in `.env.local`:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Never commit `.env.local`. Use `.env.local.example` as template.

## Ask First

Before making these changes, confirm with the user:
- Database schema changes (requires migration)
- Adding new dependencies
- Modifying auth flow or RLS policies
- Changes to `app/_layout.tsx` (root layout)
- Changes to `src/providers/AuthProvider.tsx`

## Do Not

- Use `any` type - use `unknown` or proper types
- Skip Zod validation on user inputs
- Create inline styles - use NativeWind classes
- Modify database schema without creating a migration
- Store secrets in code - use environment variables
- Use service role key in client code
- Skip loading/error states in data-fetching components
- Use emojis in code, comments, or commit messages

## File Locations

| What | Where |
|------|-------|
| New screen | `app/(group)/screen-name.tsx` |
| New component | `src/components/ui/` or `src/components/shared/` |
| New hook | `src/hooks/` |
| New API function | `src/services/api/` |
| New query hook | `src/services/queries/` |
| New schema | `src/schemas/` |
| New type | `src/types/` or co-located with usage |

## User Roles

Three roles with different access:
- **OWNER**: Full CRUD on their PGs, rooms, tenants, payments
- **MANAGER**: Delegated access to specific PGs
- **TENANT**: Read own data, create complaints

RLS policies enforce this at database level - don't rely solely on UI restrictions.
