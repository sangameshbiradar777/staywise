# Architecture

This document describes the high-level architecture of StayWise.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Mobile App                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                    Expo Router                       │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │   │
│  │  │    Auth     │  │    Owner    │  │   Tenant    │  │   │
│  │  │   Routes    │  │   Routes    │  │   Routes    │  │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              React Query + Providers                 │   │
│  │  ┌──────────────┐  ┌──────────────┐                 │   │
│  │  │ AuthProvider │  │QueryProvider │                 │   │
│  │  └──────────────┘  └──────────────┘                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                           │                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                   Service Layer                      │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │   │
│  │  │   API    │  │ Queries  │  │ Supabase │          │   │
│  │  │Functions │  │  Hooks   │  │  Client  │          │   │
│  │  └──────────┘  └──────────┘  └──────────┘          │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       Supabase                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Auth   │  │ Postgres │  │   RLS    │  │ Storage  │   │
│  │  (OTP)   │  │    DB    │  │ Policies │  │ (future) │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

```
User Action → Component → React Query Hook → API Function → Supabase
     ↑                                                          │
     └──────────────────── Cache Update ←───────────────────────┘
```

## Layer Responsibilities

| Layer | Responsibility |
|-------|----------------|
| **Expo Router** | File-based navigation, route groups, layouts |
| **Providers** | Auth state, React Query client, global context |
| **Service Layer** | Data fetching, caching, mutations |
| **Supabase** | Authentication, database, real-time subscriptions |

## Key Design Decisions

1. **File-based routing** - Expo Router maps file structure to navigation
2. **Server state with React Query** - No Redux/Zustand needed for data
3. **RLS for authorization** - Database-level security, not just app-level
4. **Separation of concerns** - API functions separate from React Query hooks
