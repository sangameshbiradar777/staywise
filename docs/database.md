# Database Schema

This document describes the Supabase database schema for StayWise.

## Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    users    │       │     pgs     │       │    rooms    │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │──┐    │ id (PK)     │──┐    │ id (PK)     │
│ phone       │  │    │ owner_id(FK)│◄─┘    │ pg_id (FK)  │◄─┐
│ full_name   │  │    │ name        │       │ room_number │  │
│ role        │  │    │ address     │       │ room_type   │  │
│ ...         │  │    │ city        │       │ rent_amount │  │
└─────────────┘  │    │ ...         │       │ ...         │  │
                 │    └─────────────┘       └─────────────┘  │
                 │           │                     │          │
                 │           │              ┌──────┴──────┐   │
                 │           │              │             │   │
                 │           ▼              ▼             │   │
                 │    ┌─────────────┐ ┌─────────────┐    │   │
                 │    │   tenants   │ │    beds     │    │   │
                 │    ├─────────────┤ ├─────────────┤    │   │
                 └───►│ user_id(FK) │ │ id (PK)     │    │   │
                      │ pg_id (FK)  │◄┤ room_id(FK) │────┘   │
                      │ room_id(FK) │ │ bed_number  │        │
                      │ bed_id (FK) │ │ status      │        │
                      │ full_name   │ └─────────────┘        │
                      │ rent_amount │                        │
                      │ ...         │                        │
                      └─────────────┘                        │
                             │                               │
              ┌──────────────┼──────────────┐               │
              │              │              │               │
              ▼              ▼              ▼               │
       ┌───────────┐  ┌───────────┐  ┌───────────┐         │
       │rent_cycles│  │ payments  │  │complaints │         │
       ├───────────┤  ├───────────┤  ├───────────┤         │
       │ id (PK)   │  │ id (PK)   │  │ id (PK)   │         │
       │tenant_id  │  │tenant_id  │  │tenant_id  │         │
       │ pg_id     │  │ pg_id     │  │ pg_id     │─────────┘
       │cycle_month│  │ amount    │  │ title     │
       │ status    │  │ method    │  │ status    │
       └───────────┘  └───────────┘  └───────────┘
```

## Tables Overview

| Table | Description | Owner Access | Tenant Access |
|-------|-------------|--------------|---------------|
| `users` | User profiles linked to auth.users | Own profile | Own profile |
| `pgs` | PG properties | Full CRUD | Read own PG |
| `rooms` | Rooms within PGs | Full CRUD | Read |
| `beds` | Individual beds | Full CRUD | Read |
| `tenants` | Tenant records | Full CRUD | Read own |
| `rent_cycles` | Monthly rent tracking | Full CRUD | Read own |
| `payments` | Payment records | Full CRUD | Read own |
| `complaints` | Tenant complaints | Full CRUD | Create + Read own |
| `pg_managers` | Manager access junction | Full CRUD | - |
| `notifications` | User notifications | - | Own only |

## Enums

```sql
user_role: OWNER | MANAGER | TENANT
room_type: SINGLE | DOUBLE | TRIPLE | DORMITORY
bed_status: VACANT | OCCUPIED | MAINTENANCE
tenant_status: ACTIVE | NOTICE_PERIOD | VACATED
payment_status: PENDING | PARTIAL | PAID | OVERDUE
payment_method: CASH | UPI | BANK_TRANSFER | CARD | OTHER
complaint_status: OPEN | IN_PROGRESS | RESOLVED | CLOSED
expense_category: MAINTENANCE | UTILITIES | CLEANING | SUPPLIES | REPAIRS | OTHER
```

## Row Level Security (RLS)

All tables have RLS enabled. Access is determined by:

1. **Ownership**: `user_owns_pg(pg_id)` - User is the PG owner
2. **Management**: `user_manages_pg(pg_id)` - User is a manager
3. **Tenancy**: `user_is_tenant_of_pg(pg_id)` - User is an active tenant

### Example Policies

```sql
-- Tenants can only see their own records
CREATE POLICY "Tenants can view own record"
    ON tenants FOR SELECT
    USING (user_id = auth.uid());

-- Owners can manage their PGs
CREATE POLICY "Owners can manage own PGs"
    ON pgs FOR ALL
    USING (owner_id = auth.uid());
```

## Migrations

Database migrations are located in `supabase/migrations/`. Run them in order via the Supabase SQL Editor:

1. `00001_initial_schema.sql` - Initial tables, enums, and RLS policies

## Regenerating Types

After schema changes, regenerate TypeScript types:

```bash
npx supabase gen types typescript --project-id <your-project-id> > src/types/database.types.ts
```
