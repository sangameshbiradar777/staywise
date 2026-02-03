import { supabase } from '@/src/services/supabase/client';
import { Database } from '@/src/types/database.types';
import { CreatePaymentInput } from '@/src/schemas/tenant.schema';

type Payment = Database['public']['Tables']['payments']['Row'];
type RentCycle = Database['public']['Tables']['rent_cycles']['Row'];

export async function getPaymentsByPG(pgId: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*, tenants(full_name, phone)')
    .eq('pg_id', pgId)
    .order('payment_date', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPaymentsByTenant(tenantId: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('tenant_id', tenantId)
    .order('payment_date', { ascending: false });

  if (error) throw error;
  return data;
}

export async function createPayment(input: CreatePaymentInput) {
  const { data: { user } } = await supabase.auth.getUser();

  const paymentData = {
    ...input,
    recorded_by: user?.id,
  };

  const { data, error } = await supabase
    .from('payments')
    .insert(paymentData)
    .select()
    .single();

  if (error) throw error;

  // Update rent cycle if provided
  if (input.rent_cycle_id) {
    await updateRentCyclePayment(input.rent_cycle_id, input.amount);
  }

  return data;
}

export async function getRentCyclesByTenant(tenantId: string) {
  const { data, error } = await supabase
    .from('rent_cycles')
    .select('*')
    .eq('tenant_id', tenantId)
    .order('cycle_month', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getRentCyclesByPG(pgId: string) {
  const { data, error } = await supabase
    .from('rent_cycles')
    .select('*, tenants(full_name, phone)')
    .eq('pg_id', pgId)
    .order('cycle_month', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPendingRentCycles(pgId: string) {
  const { data, error } = await supabase
    .from('rent_cycles')
    .select('*, tenants(full_name, phone)')
    .eq('pg_id', pgId)
    .in('status', ['PENDING', 'PARTIAL', 'OVERDUE'])
    .order('due_date');

  if (error) throw error;
  return data;
}

async function updateRentCyclePayment(rentCycleId: string, amount: number) {
  // Get current rent cycle
  const { data: cycle, error: fetchError } = await supabase
    .from('rent_cycles')
    .select('*')
    .eq('id', rentCycleId)
    .single();

  if (fetchError) throw fetchError;

  const newAmountPaid = (cycle.amount_paid || 0) + amount;
  let newStatus: 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE' = 'PENDING';

  if (newAmountPaid >= cycle.rent_amount) {
    newStatus = 'PAID';
  } else if (newAmountPaid > 0) {
    newStatus = 'PARTIAL';
  }

  const { error } = await supabase
    .from('rent_cycles')
    .update({
      amount_paid: newAmountPaid,
      status: newStatus,
    })
    .eq('id', rentCycleId);

  if (error) throw error;
}
