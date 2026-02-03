import { supabase } from '@/src/services/supabase/client';
import { Database } from '@/src/types/database.types';
import { CreateComplaintInput, UpdateComplaintInput } from '@/src/schemas/tenant.schema';

type Complaint = Database['public']['Tables']['complaints']['Row'];

export async function getComplaintsByPG(pgId: string) {
  const { data, error } = await supabase
    .from('complaints')
    .select('*, tenants(full_name, phone), rooms(room_number)')
    .eq('pg_id', pgId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getComplaintsByTenant(tenantId: string) {
  const { data, error } = await supabase
    .from('complaints')
    .select('*, rooms(room_number)')
    .eq('tenant_id', tenantId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getComplaintById(id: string) {
  const { data, error } = await supabase
    .from('complaints')
    .select('*, tenants(full_name, phone), rooms(room_number)')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createComplaint(input: CreateComplaintInput) {
  const { data, error } = await supabase
    .from('complaints')
    .insert(input)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateComplaint(id: string, input: UpdateComplaintInput) {
  const { data: { user } } = await supabase.auth.getUser();

  const updateData: any = { ...input };

  // If resolving, set resolution fields
  if (input.status === 'RESOLVED' || input.status === 'CLOSED') {
    updateData.resolved_at = new Date().toISOString();
    updateData.resolved_by = user?.id;
  }

  const { data, error } = await supabase
    .from('complaints')
    .update(updateData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getOpenComplaintsCount(pgId: string) {
  const { count, error } = await supabase
    .from('complaints')
    .select('*', { count: 'exact', head: true })
    .eq('pg_id', pgId)
    .in('status', ['OPEN', 'IN_PROGRESS']);

  if (error) throw error;
  return count || 0;
}
