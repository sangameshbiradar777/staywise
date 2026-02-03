import { z } from 'zod';

export const createTenantSchema = z.object({
  pg_id: z.string().uuid(),
  room_id: z.string().uuid().optional(),
  bed_id: z.string().uuid().optional(),
  full_name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  phone: z.string().min(10, 'Phone must be at least 10 digits').max(15),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  emergency_contact: z.string().optional(),
  emergency_contact_name: z.string().optional(),
  id_proof_type: z.string().optional(),
  id_proof_number: z.string().optional(),
  address: z.string().optional(),
  rent_amount: z.number().positive('Rent must be positive'),
  deposit_amount: z.number().min(0).default(0),
  deposit_paid: z.number().min(0).default(0),
  join_date: z.string().optional(),
  rent_due_day: z.number().int().min(1).max(28).default(1),
  notes: z.string().optional(),
});

export const updateTenantSchema = createTenantSchema.partial().omit({ pg_id: true });

export const createComplaintSchema = z.object({
  pg_id: z.string().uuid(),
  tenant_id: z.string().uuid(),
  room_id: z.string().uuid().optional(),
  title: z.string().min(5, 'Title must be at least 5 characters').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().optional(),
  priority: z.number().int().min(1).max(5).default(1),
});

export const updateComplaintSchema = z.object({
  status: z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED']).optional(),
  resolution_notes: z.string().optional(),
  priority: z.number().int().min(1).max(5).optional(),
});

export const createPaymentSchema = z.object({
  tenant_id: z.string().uuid(),
  pg_id: z.string().uuid(),
  rent_cycle_id: z.string().uuid().optional(),
  amount: z.number().positive('Amount must be positive'),
  payment_method: z.enum(['CASH', 'UPI', 'BANK_TRANSFER', 'CARD', 'OTHER']).default('CASH'),
  payment_date: z.string().optional(),
  transaction_id: z.string().optional(),
  notes: z.string().optional(),
});

export type CreateTenantInput = z.infer<typeof createTenantSchema>;
export type UpdateTenantInput = z.infer<typeof updateTenantSchema>;
export type CreateComplaintInput = z.infer<typeof createComplaintSchema>;
export type UpdateComplaintInput = z.infer<typeof updateComplaintSchema>;
export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
