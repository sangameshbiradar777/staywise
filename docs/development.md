# Development

This document covers development workflow, commits, testing, and troubleshooting.

## Getting Started

### Prerequisites

- Node.js >= 20.x
- pnpm
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator
- Supabase account

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd staywise

# Install dependencies
pnpm install

# Copy environment file
cp .env.local.example .env.local
```

### Environment Setup

Edit `.env.local` with your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the migration file: `supabase/migrations/00001_initial_schema.sql`
4. Enable Phone Auth in Authentication → Providers → Phone

### Running the App

```bash
# Start development server
pnpm start

# Run on iOS
pnpm run ios

# Run on Android
pnpm run android

# Run on Web
pnpm run web
```

## Branch Strategy

```
main          # Production-ready code
  └── develop # Integration branch
       ├── feature/add-payment-gateway
       ├── feature/push-notifications
       └── fix/auth-redirect-loop
```

## Commit Convention

Follow conventional commits format:

```
type(scope): description

feat(auth): add biometric login option
fix(payments): resolve currency formatting issue
docs(readme): update deployment section
refactor(hooks): simplify useProtectedRoute logic
```

### Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding or updating tests |
| `chore` | Maintenance tasks |

## Code Quality

### Type Checking

```bash
npx tsc --noEmit
```

### Linting

```bash
pnpm run lint
```

### Before Committing

1. Run type checking
2. Run linter
3. Test affected features manually

## Pull Request Process

1. Fork the repository
2. Create a feature branch from `develop`
3. Make your changes
4. Ensure type checking passes
5. Submit a pull request to `develop`

For major changes, please open an issue first to discuss the proposed changes.

## Testing Checklist

### Auth Flow
- [ ] Phone number validation
- [ ] OTP send and verify
- [ ] Role selection for new users
- [ ] Session persistence across app restarts
- [ ] Sign out clears all state

### Owner Flow
- [ ] Dashboard loads with stats
- [ ] Can add new PG
- [ ] Can add tenant to PG
- [ ] Payment recording works
- [ ] Profile displays correctly

### Tenant Flow
- [ ] Dashboard shows rent status
- [ ] Payment history loads
- [ ] Can create complaint
- [ ] Profile displays correctly

### RLS Policies
- [ ] Owner cannot see other owners' PGs
- [ ] Tenant cannot see other tenants' data
- [ ] Cross-user access blocked

---

## Troubleshooting

### NativeWind Styles Not Applying

Clear the Metro cache:

```bash
npx expo start --clear
```

If styles still don't apply:
1. Verify `babel.config.js` includes NativeWind preset
2. Check that `global.css` is imported in root layout
3. Ensure `nativewind-env.d.ts` exists for TypeScript support

### Supabase Auth Not Persisting

- Ensure AsyncStorage is properly configured in the Supabase client
- Check that `persistSession: true` is set in client config
- Verify the storage adapter is correctly implemented

```typescript
// src/services/supabase/client.ts
const supabase = createClient(url, key, {
  auth: {
    storage: AsyncStorage,
    persistSession: true,
  },
});
```

### Type Errors with Database Types

Regenerate types from Supabase:

```bash
npx supabase gen types typescript --project-id <your-project-id> > src/types/database.types.ts
```

### Expo Build Fails

Clear all caches and reinstall:

```bash
rm -rf node_modules
rm -rf .expo
pnpm install
npx expo start --clear
```

### Metro Bundler Issues

Reset Metro cache:

```bash
npx expo start --clear
```

Or manually delete the cache:

```bash
rm -rf $TMPDIR/metro-*
```

### React Query Cache Issues

If data seems stale or not updating:

1. Check that mutations invalidate the correct query keys
2. Verify `queryClient.invalidateQueries()` is called on success
3. Use React Query DevTools to inspect cache state

### Phone OTP Not Received

1. Check Supabase Dashboard → Authentication → Logs for errors
2. Verify phone number format includes country code
3. In development, check Supabase logs for the OTP (not sent via SMS)
4. In production, verify Twilio/SMS provider configuration

### Debug Tools

| Tool | Purpose |
|------|---------|
| React Query DevTools | Inspect cache, queries, mutations |
| Expo DevTools | Shake device or press `m` in terminal |
| Supabase Dashboard | Database queries, auth logs, RLS testing |
| Flipper | React Native debugging (optional) |
