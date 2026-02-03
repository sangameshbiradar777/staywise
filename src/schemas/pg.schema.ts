import { z } from 'zod';

export const createPgSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  address: z.string().min(5, 'Address is required').max(500),
  city: z.string().min(2, 'City is required').max(50),
  state: z.string().min(2, 'State is required').max(50),
  pincode: z.string().length(6, 'Pincode must be 6 digits').regex(/^[0-9]+$/, 'Invalid pincode'),
  phone: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
});

export const updatePgSchema = createPgSchema.partial();

export const createRoomSchema = z.object({
  pg_id: z.string().uuid(),
  room_number: z.string().min(1, 'Room number is required').max(20),
  room_type: z.enum(['SINGLE', 'DOUBLE', 'TRIPLE', 'DORMITORY']),
  floor: z.number().int().min(0).default(0),
  rent_amount: z.number().positive('Rent must be positive'),
  deposit_amount: z.number().min(0).default(0),
  amenities: z.array(z.string()).optional(),
});

export const updateRoomSchema = createRoomSchema.partial().omit({ pg_id: true });

export const createBedSchema = z.object({
  room_id: z.string().uuid(),
  bed_number: z.string().min(1, 'Bed number is required').max(10),
  status: z.enum(['VACANT', 'OCCUPIED', 'MAINTENANCE']).default('VACANT'),
  rent_amount: z.number().positive().optional(),
  notes: z.string().optional(),
});

export const updateBedSchema = createBedSchema.partial().omit({ room_id: true });

export type CreatePgInput = z.infer<typeof createPgSchema>;
export type UpdatePgInput = z.infer<typeof updatePgSchema>;
export type CreateRoomInput = z.infer<typeof createRoomSchema>;
export type UpdateRoomInput = z.infer<typeof updateRoomSchema>;
export type CreateBedInput = z.infer<typeof createBedSchema>;
export type UpdateBedInput = z.infer<typeof updateBedSchema>;
