import { supabase } from '@/src/services/supabase/client';
import { Database } from '@/src/types/database.types';
import { CreateTenantInput, UpdateTenantInput } from '@/src/schemas/tenant.schema';

type Tenant = Database['public']['Tables']['tenants']['Row'];

export async function getTenantsByPG(pgId: string) {
  const { data, error } = await supabase
    .from('tenants')
    .select('*, rooms(*), beds(*)')
    .eq('pg_id', pgId)
    .neq('status', 'VACATED')
    .order('full_name');

  if (error) throw error;
  return data;
}

export async function getTenantById(id: string) {
  const { data, error } = await supabase
    .from('tenants')
    .select('*, rooms(*), beds(*), pgs(*)')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function getTenantByUserId(userId: string) {
  const { data, error } = await supabase
    .from('tenants')
    .select('*, rooms(*), beds(*), pgs(*)')
    .eq('user_id', userId)
    .neq('status', 'VACATED')
    .single();

  if (error) throw error;
  return data;
}

export async function createTenant(input: CreateTenantInput) {
  const { data, error } = await supabase
    .from('tenants')
    .insert(input)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateTenant(id: string, input: UpdateTenantInput) {
  const { data, error } = await supabase
    .from('tenants')
    .update(input)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function vacateTenant(id: string, leaveDate?: string) {
  const { data, error } = await supabase
    .from('tenants')
    .update({
      status: 'VACATED',
      leave_date: leaveDate || new Date().toISOString().split('T')[0],
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getAllTenants() {
  const { data, error } = await supabase
    .from('tenants')
    .select('*, rooms(*), beds(*), pgs(*)')
    .neq('status', 'VACATED')
    .order('full_name');

  if (error) throw error;
  return data;
}
