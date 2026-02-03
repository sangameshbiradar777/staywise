// Database types - Generated from Supabase schema
// Run `npx supabase gen types typescript` to regenerate after schema changes

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'OWNER' | 'MANAGER' | 'TENANT';
export type RoomType = 'SINGLE' | 'DOUBLE' | 'TRIPLE' | 'DORMITORY';
export type BedStatus = 'VACANT' | 'OCCUPIED' | 'MAINTENANCE';
export type TenantStatus = 'ACTIVE' | 'NOTICE_PERIOD' | 'VACATED';
export type ComplaintStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type PaymentStatus = 'PENDING' | 'PARTIAL' | 'PAID' | 'OVERDUE';
export type PaymentMethod = 'CASH' | 'UPI' | 'BANK_TRANSFER' | 'CARD' | 'OTHER';
export type ExpenseCategory = 'MAINTENANCE' | 'UTILITIES' | 'CLEANING' | 'SUPPLIES' | 'REPAIRS' | 'OTHER';

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          phone: string;
          full_name: string | null;
          email: string | null;
          avatar_url: string | null;
          role: UserRole;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          phone: string;
          full_name?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          role?: UserRole;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          phone?: string;
          full_name?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          role?: UserRole;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      pgs: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          address: string;
          city: string;
          state: string;
          pincode: string;
          phone: string | null;
          email: string | null;
          total_rooms: number;
          total_beds: number;
          occupied_beds: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          address: string;
          city: string;
          state: string;
          pincode: string;
          phone?: string | null;
          email?: string | null;
          total_rooms?: number;
          total_beds?: number;
          occupied_beds?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          name?: string;
          address?: string;
          city?: string;
          state?: string;
          pincode?: string;
          phone?: string | null;
          email?: string | null;
          total_rooms?: number;
          total_beds?: number;
          occupied_beds?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      rooms: {
        Row: {
          id: string;
          pg_id: string;
          room_number: string;
          room_type: RoomType;
          floor: number;
          total_beds: number;
          occupied_beds: number;
          rent_amount: number;
          deposit_amount: number;
          amenities: string[] | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          pg_id: string;
          room_number: string;
          room_type?: RoomType;
          floor?: number;
          total_beds?: number;
          occupied_beds?: number;
          rent_amount: number;
          deposit_amount?: number;
          amenities?: string[] | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          pg_id?: string;
          room_number?: string;
          room_type?: RoomType;
          floor?: number;
          total_beds?: number;
          occupied_beds?: number;
          rent_amount?: number;
          deposit_amount?: number;
          amenities?: string[] | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      beds: {
        Row: {
          id: string;
          room_id: string;
          bed_number: string;
          status: BedStatus;
          rent_amount: number | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          room_id: string;
          bed_number: string;
          status?: BedStatus;
          rent_amount?: number | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          room_id?: string;
          bed_number?: string;
          status?: BedStatus;
          rent_amount?: number | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      tenants: {
        Row: {
          id: string;
          user_id: string | null;
          pg_id: string;
          room_id: string | null;
          bed_id: string | null;
          full_name: string;
          phone: string;
          email: string | null;
          emergency_contact: string | null;
          emergency_contact_name: string | null;
          id_proof_type: string | null;
          id_proof_number: string | null;
          address: string | null;
          rent_amount: number;
          deposit_amount: number;
          deposit_paid: number;
          join_date: string;
          leave_date: string | null;
          notice_date: string | null;
          rent_due_day: number;
          status: TenantStatus;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          pg_id: string;
          room_id?: string | null;
          bed_id?: string | null;
          full_name: string;
          phone: string;
          email?: string | null;
          emergency_contact?: string | null;
          emergency_contact_name?: string | null;
          id_proof_type?: string | null;
          id_proof_number?: string | null;
          address?: string | null;
          rent_amount: number;
          deposit_amount?: number;
          deposit_paid?: number;
          join_date?: string;
          leave_date?: string | null;
          notice_date?: string | null;
          rent_due_day?: number;
          status?: TenantStatus;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          pg_id?: string;
          room_id?: string | null;
          bed_id?: string | null;
          full_name?: string;
          phone?: string;
          email?: string | null;
          emergency_contact?: string | null;
          emergency_contact_name?: string | null;
          id_proof_type?: string | null;
          id_proof_number?: string | null;
          address?: string | null;
          rent_amount?: number;
          deposit_amount?: number;
          deposit_paid?: number;
          join_date?: string;
          leave_date?: string | null;
          notice_date?: string | null;
          rent_due_day?: number;
          status?: TenantStatus;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      rent_cycles: {
        Row: {
          id: string;
          tenant_id: string;
          pg_id: string;
          cycle_month: string;
          rent_amount: number;
          due_date: string;
          amount_paid: number;
          status: PaymentStatus;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          pg_id: string;
          cycle_month: string;
          rent_amount: number;
          due_date: string;
          amount_paid?: number;
          status?: PaymentStatus;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          pg_id?: string;
          cycle_month?: string;
          rent_amount?: number;
          due_date?: string;
          amount_paid?: number;
          status?: PaymentStatus;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      payments: {
        Row: {
          id: string;
          tenant_id: string;
          pg_id: string;
          rent_cycle_id: string | null;
          amount: number;
          payment_method: PaymentMethod;
          payment_date: string;
          transaction_id: string | null;
          receipt_number: string | null;
          notes: string | null;
          recorded_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          pg_id: string;
          rent_cycle_id?: string | null;
          amount: number;
          payment_method?: PaymentMethod;
          payment_date?: string;
          transaction_id?: string | null;
          receipt_number?: string | null;
          notes?: string | null;
          recorded_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          pg_id?: string;
          rent_cycle_id?: string | null;
          amount?: number;
          payment_method?: PaymentMethod;
          payment_date?: string;
          transaction_id?: string | null;
          receipt_number?: string | null;
          notes?: string | null;
          recorded_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      expenses: {
        Row: {
          id: string;
          pg_id: string;
          category: ExpenseCategory;
          amount: number;
          description: string;
          expense_date: string;
          vendor_name: string | null;
          receipt_url: string | null;
          recorded_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          pg_id: string;
          category: ExpenseCategory;
          amount: number;
          description: string;
          expense_date?: string;
          vendor_name?: string | null;
          receipt_url?: string | null;
          recorded_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          pg_id?: string;
          category?: ExpenseCategory;
          amount?: number;
          description?: string;
          expense_date?: string;
          vendor_name?: string | null;
          receipt_url?: string | null;
          recorded_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      complaints: {
        Row: {
          id: string;
          tenant_id: string;
          pg_id: string;
          room_id: string | null;
          title: string;
          description: string;
          category: string | null;
          status: ComplaintStatus;
          priority: number;
          resolution_notes: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          pg_id: string;
          room_id?: string | null;
          title: string;
          description: string;
          category?: string | null;
          status?: ComplaintStatus;
          priority?: number;
          resolution_notes?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          pg_id?: string;
          room_id?: string | null;
          title?: string;
          description?: string;
          category?: string | null;
          status?: ComplaintStatus;
          priority?: number;
          resolution_notes?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          body: string;
          type: string;
          data: Json | null;
          is_read: boolean;
          read_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          body: string;
          type: string;
          data?: Json | null;
          is_read?: boolean;
          read_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          body?: string;
          type?: string;
          data?: Json | null;
          is_read?: boolean;
          read_at?: string | null;
          created_at?: string;
        };
      };
      pg_managers: {
        Row: {
          id: string;
          pg_id: string;
          user_id: string;
          permissions: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          pg_id: string;
          user_id: string;
          permissions?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          pg_id?: string;
          user_id?: string;
          permissions?: Json;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      user_owns_pg: {
        Args: { pg_uuid: string };
        Returns: boolean;
      };
      user_manages_pg: {
        Args: { pg_uuid: string };
        Returns: boolean;
      };
      user_is_tenant_of_pg: {
        Args: { pg_uuid: string };
        Returns: boolean;
      };
      user_has_pg_access: {
        Args: { pg_uuid: string };
        Returns: boolean;
      };
      get_user_tenant_id: {
        Args: { pg_uuid: string };
        Returns: string;
      };
    };
    Enums: {
      user_role: UserRole;
      room_type: RoomType;
      bed_status: BedStatus;
      tenant_status: TenantStatus;
      complaint_status: ComplaintStatus;
      payment_status: PaymentStatus;
      payment_method: PaymentMethod;
      expense_category: ExpenseCategory;
    };
  };
}
