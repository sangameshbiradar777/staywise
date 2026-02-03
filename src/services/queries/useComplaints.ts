import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as complaintApi from '@/src/services/api/complaints';
import { CreateComplaintInput, UpdateComplaintInput } from '@/src/schemas/tenant.schema';

export const complaintKeys = {
  all: ['complaints'] as const,
  lists: () => [...complaintKeys.all, 'list'] as const,
  listByPG: (pgId: string) => [...complaintKeys.lists(), { pgId }] as const,
  listByTenant: (tenantId: string) => [...complaintKeys.lists(), { tenantId }] as const,
  details: () => [...complaintKeys.all, 'detail'] as const,
  detail: (id: string) => [...complaintKeys.details(), id] as const,
  openCount: (pgId: string) => [...complaintKeys.all, 'openCount', pgId] as const,
};

export function useComplaintsByPG(pgId: string) {
  return useQuery({
    queryKey: complaintKeys.listByPG(pgId),
    queryFn: () => complaintApi.getComplaintsByPG(pgId),
    enabled: !!pgId,
  });
}

export function useComplaintsByTenant(tenantId: string) {
  return useQuery({
    queryKey: complaintKeys.listByTenant(tenantId),
    queryFn: () => complaintApi.getComplaintsByTenant(tenantId),
    enabled: !!tenantId,
  });
}

export function useComplaint(id: string) {
  return useQuery({
    queryKey: complaintKeys.detail(id),
    queryFn: () => complaintApi.getComplaintById(id),
    enabled: !!id,
  });
}

export function useOpenComplaintsCount(pgId: string) {
  return useQuery({
    queryKey: complaintKeys.openCount(pgId),
    queryFn: () => complaintApi.getOpenComplaintsCount(pgId),
    enabled: !!pgId,
  });
}

export function useCreateComplaint() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateComplaintInput) => complaintApi.createComplaint(input),
    onSuccess: (_, input) => {
      queryClient.invalidateQueries({ queryKey: complaintKeys.listByPG(input.pg_id) });
      queryClient.invalidateQueries({ queryKey: complaintKeys.listByTenant(input.tenant_id) });
      queryClient.invalidateQueries({ queryKey: complaintKeys.openCount(input.pg_id) });
    },
  });
}

export function useUpdateComplaint() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateComplaintInput }) =>
      complaintApi.updateComplaint(id, input),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: complaintKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: complaintKeys.lists() });
    },
  });
}
