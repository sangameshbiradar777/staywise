# StayWise

A mobile application for PG (Paying Guest) rental management built with Expo and Supabase.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Expo](https://expo.dev) (SDK 54) |
| Routing | [expo-router](https://docs.expo.dev/router/introduction/) |
| Backend | [Supabase](https://supabase.com) |
| Data Fetching | [TanStack Query](https://tanstack.com/query) |
| Forms | [react-hook-form](https://react-hook-form.com) + [Zod](https://zod.dev) |
| Styling | [NativeWind](https://nativewind.dev) |

## Quick Start

```bash
# Install dependencies
pnpm install

# Copy environment file and add your Supabase credentials
cp .env.local.example .env.local

# Start development server
pnpm start
```

## Project Structure

```
staywise/
├── app/                    # Expo Router - File-based routing
│   ├── (auth)/             # Authentication screens
│   ├── (owner)/            # Owner dashboard & tabs
│   ├── (tenant)/           # Tenant dashboard & tabs
│   └── (modals)/           # Modal screens
├── src/
│   ├── components/         # UI components
│   ├── hooks/              # Custom React hooks
│   ├── providers/          # Context providers
│   ├── services/           # API & React Query hooks
│   ├── schemas/            # Zod validation schemas
│   └── types/              # TypeScript definitions
├── supabase/
│   └── migrations/         # Database migrations
└── docs/                   # Documentation
```

## Documentation

| Document | Description |
|----------|-------------|
| [AGENTS.md](AGENTS.md) | Instructions for AI coding agents |
| [.claude/CLAUDE.md](.claude/CLAUDE.md) | Claude Code specific instructions |
| [docs/architecture.md](docs/architecture.md) | High-level architecture and data flow |
| [docs/database.md](docs/database.md) | Schema, ERD, RLS policies, enums |
| [docs/development.md](docs/development.md) | Workflow, commits, testing, troubleshooting |
| [docs/deployment.md](docs/deployment.md) | EAS build, environment variables |
| [app/README.md](app/README.md) | Routing structure and authentication flow |
| [src/README.md](src/README.md) | Component guidelines, naming conventions, styling |
| [src/services/README.md](src/services/README.md) | API layer and state management patterns |

## License

Proprietary - All rights reserved.
