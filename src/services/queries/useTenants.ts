import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as tenantApi from '@/src/services/api/tenants';
import { CreateTenantInput, UpdateTenantInput } from '@/src/schemas/tenant.schema';

export const tenantKeys = {
  all: ['tenants'] as const,
  lists: () => [...tenantKeys.all, 'list'] as const,
  listByPG: (pgId: string) => [...tenantKeys.lists(), { pgId }] as const,
  details: () => [...tenantKeys.all, 'detail'] as const,
  detail: (id: string) => [...tenantKeys.details(), id] as const,
  byUser: (userId: string) => [...tenantKeys.all, 'user', userId] as const,
};

export function useTenants() {
  return useQuery({
    queryKey: tenantKeys.lists(),
    queryFn: tenantApi.getAllTenants,
  });
}

export function useTenantsByPG(pgId: string) {
  return useQuery({
    queryKey: tenantKeys.listByPG(pgId),
    queryFn: () => tenantApi.getTenantsByPG(pgId),
    enabled: !!pgId,
  });
}

export function useTenant(id: string) {
  return useQuery({
    queryKey: tenantKeys.detail(id),
    queryFn: () => tenantApi.getTenantById(id),
    enabled: !!id,
  });
}

export function useTenantByUser(userId: string) {
  return useQuery({
    queryKey: tenantKeys.byUser(userId),
    queryFn: () => tenantApi.getTenantByUserId(userId),
    enabled: !!userId,
  });
}

export function useCreateTenant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTenantInput) => tenantApi.createTenant(input),
    onSuccess: (_, input) => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.lists() });
      queryClient.invalidateQueries({ queryKey: tenantKeys.listByPG(input.pg_id) });
    },
  });
}

export function useUpdateTenant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTenantInput }) =>
      tenantApi.updateTenant(id, input),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: tenantKeys.lists() });
    },
  });
}

export function useVacateTenant() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, leaveDate }: { id: string; leaveDate?: string }) =>
      tenantApi.vacateTenant(id, leaveDate),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tenantKeys.all });
    },
  });
}
