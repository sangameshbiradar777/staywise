import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as paymentApi from '@/src/services/api/payments';
import { CreatePaymentInput } from '@/src/schemas/tenant.schema';

export const paymentKeys = {
  all: ['payments'] as const,
  lists: () => [...paymentKeys.all, 'list'] as const,
  listByPG: (pgId: string) => [...paymentKeys.lists(), { pgId }] as const,
  listByTenant: (tenantId: string) => [...paymentKeys.lists(), { tenantId }] as const,
};

export const rentCycleKeys = {
  all: ['rentCycles'] as const,
  lists: () => [...rentCycleKeys.all, 'list'] as const,
  listByPG: (pgId: string) => [...rentCycleKeys.lists(), { pgId }] as const,
  listByTenant: (tenantId: string) => [...rentCycleKeys.lists(), { tenantId }] as const,
  pending: (pgId: string) => [...rentCycleKeys.all, 'pending', pgId] as const,
};

export function usePaymentsByPG(pgId: string) {
  return useQuery({
    queryKey: paymentKeys.listByPG(pgId),
    queryFn: () => paymentApi.getPaymentsByPG(pgId),
    enabled: !!pgId,
  });
}

export function usePaymentsByTenant(tenantId: string) {
  return useQuery({
    queryKey: paymentKeys.listByTenant(tenantId),
    queryFn: () => paymentApi.getPaymentsByTenant(tenantId),
    enabled: !!tenantId,
  });
}

export function useRentCyclesByPG(pgId: string) {
  return useQuery({
    queryKey: rentCycleKeys.listByPG(pgId),
    queryFn: () => paymentApi.getRentCyclesByPG(pgId),
    enabled: !!pgId,
  });
}

export function useRentCyclesByTenant(tenantId: string) {
  return useQuery({
    queryKey: rentCycleKeys.listByTenant(tenantId),
    queryFn: () => paymentApi.getRentCyclesByTenant(tenantId),
    enabled: !!tenantId,
  });
}

export function usePendingRentCycles(pgId: string) {
  return useQuery({
    queryKey: rentCycleKeys.pending(pgId),
    queryFn: () => paymentApi.getPendingRentCycles(pgId),
    enabled: !!pgId,
  });
}

export function useCreatePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreatePaymentInput) => paymentApi.createPayment(input),
    onSuccess: (_, input) => {
      queryClient.invalidateQueries({ queryKey: paymentKeys.listByPG(input.pg_id) });
      queryClient.invalidateQueries({ queryKey: paymentKeys.listByTenant(input.tenant_id) });
      queryClient.invalidateQueries({ queryKey: rentCycleKeys.all });
    },
  });
}
