import { UserRole } from '@/src/types/auth.types';

export const ROLES = {
  OWNER: 'OWNER' as UserRole,
  MANAGER: 'MANAGER' as UserRole,
  TENANT: 'TENANT' as UserRole,
} as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  OWNER: 'Property Owner',
  MANAGER: 'Manager',
  TENANT: 'Tenant',
};

export const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  OWNER: 'I own or manage PG properties',
  MANAGER: 'I manage PG properties for an owner',
  TENANT: 'I am staying at a PG',
};

export const ROLE_ROUTES: Record<UserRole, string> = {
  OWNER: '/(owner)/',
  MANAGER: '/(owner)/', // Managers use owner routes with limited access
  TENANT: '/(tenant)/',
};
