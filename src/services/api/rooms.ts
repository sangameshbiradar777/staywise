import { supabase } from '@/src/services/supabase/client';
import { Database } from '@/src/types/database.types';
import { CreateRoomInput, UpdateRoomInput } from '@/src/schemas/pg.schema';

type Room = Database['public']['Tables']['rooms']['Row'];

export async function getRoomsByPG(pgId: string) {
  const { data, error } = await supabase
    .from('rooms')
    .select('*, beds(*)')
    .eq('pg_id', pgId)
    .eq('is_active', true)
    .order('room_number');

  if (error) throw error;
  return data;
}

export async function getRoomById(id: string) {
  const { data, error } = await supabase
    .from('rooms')
    .select('*, beds(*)')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

export async function createRoom(input: CreateRoomInput) {
  const { data, error } = await supabase
    .from('rooms')
    .insert(input)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateRoom(id: string, input: UpdateRoomInput) {
  const { data, error } = await supabase
    .from('rooms')
    .update(input)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteRoom(id: string) {
  const { error } = await supabase
    .from('rooms')
    .update({ is_active: false })
    .eq('id', id);

  if (error) throw error;
}
