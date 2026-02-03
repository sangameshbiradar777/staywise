# Services & State Management

This document covers the API layer, React Query hooks, and state management patterns.

## Directory Structure

```
services/
├── supabase/
│   ├── client.ts      # Supabase client initialization
│   └── auth.ts        # Auth-specific functions
│
├── api/               # Raw data access functions
│   ├── pgs.ts         # getPGs(), createPG(), updatePG()
│   ├── rooms.ts       # Room operations
│   ├── tenants.ts     # Tenant operations
│   ├── payments.ts    # Payment operations
│   ├── complaints.ts  # Complaint operations
│   └── index.ts       # Barrel export
│
└── queries/           # React Query wrappers
    ├── usePGs.ts      # usePGs(), useCreatePG(), etc.
    ├── useTenants.ts  # useTenants(), useCreateTenant()
    ├── usePayments.ts # Payment queries
    ├── useComplaints.ts # Complaint queries/mutations
    └── index.ts       # Barrel export
```

## State Management Strategy

### Server State (React Query)

All server data is managed through [TanStack Query](https://tanstack.com/query) (React Query). This handles:
- Caching
- Background refetching
- Optimistic updates
- Loading/error states

### Client State

Minimal client state. Most UI state is local to components. Auth state is managed in `AuthProvider`.

## API Function Pattern

Raw API functions in `services/api/` interact directly with Supabase:

```typescript
// src/services/api/pgs.ts
import { supabase } from '@/src/services/supabase/client';
import { CreatePgInput } from '@/src/schemas/pg.schema';

export async function getPGs() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('pgs')
    .select('*')
    .eq('owner_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function createPG(input: CreatePgInput) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('pgs')
    .insert({ ...input, owner_id: user.id })
    .select()
    .single();

  if (error) throw error;
  return data;
}
```

## React Query Hook Pattern

Query hooks in `services/queries/` wrap API functions with React Query:

```typescript
// src/services/queries/usePGs.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as pgApi from '@/src/services/api/pgs';

// Query keys for cache management
export const pgKeys = {
  all: ['pgs'] as const,
  lists: () => [...pgKeys.all, 'list'] as const,
  list: (filters: string) => [...pgKeys.lists(), { filters }] as const,
  details: () => [...pgKeys.all, 'detail'] as const,
  detail: (id: string) => [...pgKeys.details(), id] as const,
};

// Query hook
export function usePGs() {
  return useQuery({
    queryKey: pgKeys.lists(),
    queryFn: pgApi.getPGs,
  });
}

// Single item query
export function usePG(id: string) {
  return useQuery({
    queryKey: pgKeys.detail(id),
    queryFn: () => pgApi.getPG(id),
    enabled: !!id,
  });
}

// Mutation hook
export function useCreatePG() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: pgApi.createPG,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pgKeys.lists() });
    },
  });
}
```

## Usage in Components

### Fetching Data

```typescript
import { usePGs, usePG } from '@/src/services/queries';

function PGList() {
  const { data: pgs, isLoading, error } = usePGs();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error.message} />;

  return (
    <FlatList
      data={pgs}
      renderItem={({ item }) => <PGCard pg={item} />}
    />
  );
}
```

### Mutations

```typescript
import { useCreatePG } from '@/src/services/queries';

function AddPGForm() {
  const createPG = useCreatePG();

  const onSubmit = (data: CreatePgInput) => {
    createPG.mutate(data, {
      onSuccess: () => router.back(),
      onError: (error) => Alert.alert('Error', error.message),
    });
  };

  return (
    <Form onSubmit={onSubmit}>
      {/* Form fields */}
      <Button
        onPress={handleSubmit(onSubmit)}
        loading={createPG.isPending}
      >
        Create PG
      </Button>
    </Form>
  );
}
```

## Query Key Structure

Consistent key structure enables efficient cache invalidation:

```typescript
// Invalidate all PG queries
queryClient.invalidateQueries({ queryKey: pgKeys.all });

// Invalidate only lists
queryClient.invalidateQueries({ queryKey: pgKeys.lists() });

// Invalidate specific PG
queryClient.invalidateQueries({ queryKey: pgKeys.detail(pgId) });
```

## Best Practices

1. **Keep API functions pure** - No React hooks in `services/api/`
2. **Use query keys consistently** - Define key factories per entity
3. **Handle errors in components** - Let React Query surface errors
4. **Invalidate on mutations** - Keep cache in sync with server
5. **Use `enabled` option** - Prevent queries with missing dependencies
