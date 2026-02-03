import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as pgApi from '@/src/services/api/pgs';
import { CreatePgInput, UpdatePgInput } from '@/src/schemas/pg.schema';

export const pgKeys = {
  all: ['pgs'] as const,
  lists: () => [...pgKeys.all, 'list'] as const,
  list: (filters: string) => [...pgKeys.lists(), { filters }] as const,
  details: () => [...pgKeys.all, 'detail'] as const,
  detail: (id: string) => [...pgKeys.details(), id] as const,
};

export function usePGs() {
  return useQuery({
    queryKey: pgKeys.lists(),
    queryFn: pgApi.getPGs,
  });
}

export function usePG(id: string) {
  return useQuery({
    queryKey: pgKeys.detail(id),
    queryFn: () => pgApi.getPGById(id),
    enabled: !!id,
  });
}

export function usePGWithDetails(id: string) {
  return useQuery({
    queryKey: [...pgKeys.detail(id), 'details'],
    queryFn: () => pgApi.getPGWithDetails(id),
    enabled: !!id,
  });
}

export function useCreatePG() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreatePgInput) => pgApi.createPG(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pgKeys.lists() });
    },
  });
}

export function useUpdatePG() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdatePgInput }) =>
      pgApi.updatePG(id, input),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: pgKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: pgKeys.lists() });
    },
  });
}

export function useDeletePG() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => pgApi.deletePG(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pgKeys.lists() });
    },
  });
}
