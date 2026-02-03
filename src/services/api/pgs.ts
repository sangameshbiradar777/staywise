import { supabase } from '@/src/services/supabase/client';
import { Database } from '@/src/types/database.types';
import { CreatePgInput, UpdatePgInput } from '@/src/schemas/pg.schema';

type PG = Database['public']['Tables']['pgs']['Row'];
type PGInsert = Database['public']['Tables']['pgs']['Insert'];

export async function getPGs() {
  const { data, error } = await supabase
    .from('pgs')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function getPGById(id: string) {
  const { data, error } = await supabase
    .from('pgs')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createPG(input: CreatePgInput) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const pgData: PGInsert = {
    ...input,
    owner_id: user.id,
  };

  const { data, error } = await supabase
    .from('pgs')
    .insert(pgData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updatePG(id: string, input: UpdatePgInput) {
  const { data, error } = await supabase
    .from('pgs')
    .update(input)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deletePG(id: string) {
  const { error } = await supabase
    .from('pgs')
    .update({ is_active: false })
    .eq('id', id);

  if (error) throw error;
}

export async function getPGWithDetails(id: string) {
  const { data, error } = await supabase
    .from('pgs')
    .select(`
      *,
      rooms (
        *,
        beds (*)
      )
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}
