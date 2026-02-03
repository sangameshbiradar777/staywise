# Deployment

This document covers deploying StayWise to production.

## Expo Application Services (EAS)

### Initial Setup

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure project
eas build:configure
```

### Building

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both platforms
eas build --platform all
```

### Submitting to Stores

```bash
# Submit to App Store
eas submit --platform ios

# Submit to Google Play
eas submit --platform android
```

## Environment Variables in EAS

Set secrets in Expo dashboard or via CLI:

```bash
eas secret:create --name EXPO_PUBLIC_SUPABASE_URL --value "https://your-project.supabase.co"
eas secret:create --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value "your-anon-key"
```

## Supabase Production Setup

1. **Create a new Supabase project** for production (separate from development)

2. **Run migrations**
   - Go to SQL Editor in Supabase Dashboard
   - Execute `supabase/migrations/00001_initial_schema.sql`

3. **Enable Phone Auth**
   - Navigate to Authentication → Providers → Phone
   - Enable and configure with production SMS provider (Twilio recommended)

4. **Update environment variables**
   - Set production Supabase URL and anon key in EAS secrets

## Build Profiles

Configure different build profiles in `eas.json`:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal"
    },
    "production": {}
  }
}
```

## Pre-deployment Checklist

- [ ] All environment variables set in EAS
- [ ] Production Supabase project created
- [ ] Migrations applied to production database
- [ ] Phone auth enabled with production SMS provider
- [ ] App icons and splash screen configured
- [ ] Bundle identifier/package name set correctly
