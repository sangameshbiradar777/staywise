import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useAuth } from './useAuth';
import { UserRole } from '@/src/types/auth.types';
import { ROLE_ROUTES } from '@/src/constants/roles';

export function useProtectedRoute(allowedRoles?: UserRole[]) {
  const { isAuthenticated, isLoading, profile } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOwnerGroup = segments[0] === '(owner)';
    const inTenantGroup = segments[0] === '(tenant)';

    if (!isAuthenticated) {
      // Not authenticated - redirect to auth
      if (!inAuthGroup) {
        router.replace('/(auth)/welcome');
      }
      return;
    }

    // Authenticated but no profile yet
    if (!profile) {
      return;
    }

    // Authenticated but needs to select role
    if (!profile.role || profile.role === 'TENANT') {
      // Check if they're a new user who hasn't selected a role
      // For now, TENANT is default, so we allow it
    }

    // If in auth group and authenticated, redirect to appropriate home
    if (inAuthGroup) {
      const route = ROLE_ROUTES[profile.role] || '/(tenant)/';
      router.replace(route as any);
      return;
    }

    // Check role-based access
    if (allowedRoles && !allowedRoles.includes(profile.role)) {
      // User doesn't have permission - redirect to their home
      const route = ROLE_ROUTES[profile.role] || '/(tenant)/';
      router.replace(route as any);
      return;
    }

    // Additional role-based routing checks
    if (inOwnerGroup && profile.role === 'TENANT') {
      router.replace('/(tenant)/');
      return;
    }

    if (inTenantGroup && profile.role === 'OWNER') {
      router.replace('/(owner)/');
      return;
    }
  }, [isAuthenticated, isLoading, profile, segments, allowedRoles, router]);

  return { isLoading, isAuthenticated, profile };
}
