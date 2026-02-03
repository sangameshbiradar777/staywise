-- StayWise Initial Schema Migration
-- PG Rental Management App

-- ============================================
-- ENUMS
-- ============================================

CREATE TYPE user_role AS ENUM ('OWNER', 'MANAGER', 'TENANT');
CREATE TYPE room_type AS ENUM ('SINGLE', 'DOUBLE', 'TRIPLE', 'DORMITORY');
CREATE TYPE bed_status AS ENUM ('VACANT', 'OCCUPIED', 'MAINTENANCE');
CREATE TYPE tenant_status AS ENUM ('ACTIVE', 'NOTICE_PERIOD', 'VACATED');
CREATE TYPE complaint_status AS ENUM ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED');
CREATE TYPE payment_status AS ENUM ('PENDING', 'PARTIAL', 'PAID', 'OVERDUE');
CREATE TYPE payment_method AS ENUM ('CASH', 'UPI', 'BANK_TRANSFER', 'CARD', 'OTHER');
CREATE TYPE expense_category AS ENUM ('MAINTENANCE', 'UTILITIES', 'CLEANING', 'SUPPLIES', 'REPAIRS', 'OTHER');

-- ============================================
-- TABLES
-- ============================================

-- Users table (extends auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    phone VARCHAR(15) NOT NULL UNIQUE,
    full_name VARCHAR(100),
    email VARCHAR(255),
    avatar_url TEXT,
    role user_role NOT NULL DEFAULT 'TENANT',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- PGs (Paying Guest properties)
CREATE TABLE pgs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(50) NOT NULL,
    state VARCHAR(50) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    phone VARCHAR(15),
    email VARCHAR(255),
    total_rooms INTEGER DEFAULT 0,
    total_beds INTEGER DEFAULT 0,
    occupied_beds INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rooms within PGs
CREATE TABLE rooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pg_id UUID NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
    room_number VARCHAR(20) NOT NULL,
    room_type room_type NOT NULL DEFAULT 'SINGLE',
    floor INTEGER DEFAULT 0,
    total_beds INTEGER NOT NULL DEFAULT 1,
    occupied_beds INTEGER DEFAULT 0,
    rent_amount DECIMAL(10, 2) NOT NULL,
    deposit_amount DECIMAL(10, 2) DEFAULT 0,
    amenities TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pg_id, room_number)
);

-- Beds within rooms
CREATE TABLE beds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
    bed_number VARCHAR(10) NOT NULL,
    status bed_status NOT NULL DEFAULT 'VACANT',
    rent_amount DECIMAL(10, 2),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(room_id, bed_number)
);

-- Tenants
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    pg_id UUID NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
    room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
    bed_id UUID REFERENCES beds(id) ON DELETE SET NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(255),
    emergency_contact VARCHAR(15),
    emergency_contact_name VARCHAR(100),
    id_proof_type VARCHAR(50),
    id_proof_number VARCHAR(50),
    address TEXT,
    rent_amount DECIMAL(10, 2) NOT NULL,
    deposit_amount DECIMAL(10, 2) DEFAULT 0,
    deposit_paid DECIMAL(10, 2) DEFAULT 0,
    join_date DATE NOT NULL DEFAULT CURRENT_DATE,
    leave_date DATE,
    notice_date DATE,
    rent_due_day INTEGER DEFAULT 1 CHECK (rent_due_day >= 1 AND rent_due_day <= 28),
    status tenant_status NOT NULL DEFAULT 'ACTIVE',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Rent cycles (monthly tracking)
CREATE TABLE rent_cycles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    pg_id UUID NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
    cycle_month DATE NOT NULL, -- First day of the month
    rent_amount DECIMAL(10, 2) NOT NULL,
    due_date DATE NOT NULL,
    amount_paid DECIMAL(10, 2) DEFAULT 0,
    status payment_status NOT NULL DEFAULT 'PENDING',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(tenant_id, cycle_month)
);

-- Payments
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    pg_id UUID NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
    rent_cycle_id UUID REFERENCES rent_cycles(id) ON DELETE SET NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method payment_method NOT NULL DEFAULT 'CASH',
    payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
    transaction_id VARCHAR(100),
    receipt_number VARCHAR(50),
    notes TEXT,
    recorded_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Expenses
CREATE TABLE expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pg_id UUID NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
    category expense_category NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    description TEXT NOT NULL,
    expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
    vendor_name VARCHAR(100),
    receipt_url TEXT,
    recorded_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Complaints
CREATE TABLE complaints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    pg_id UUID NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
    room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50),
    status complaint_status NOT NULL DEFAULT 'OPEN',
    priority INTEGER DEFAULT 1 CHECK (priority >= 1 AND priority <= 5),
    resolution_notes TEXT,
    resolved_at TIMESTAMPTZ,
    resolved_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    body TEXT NOT NULL,
    type VARCHAR(50) NOT NULL,
    data JSONB,
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- PG Managers (junction table for manager access)
CREATE TABLE pg_managers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pg_id UUID NOT NULL REFERENCES pgs(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    permissions JSONB DEFAULT '{"can_edit": true, "can_collect_payment": true, "can_manage_tenants": true}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pg_id, user_id)
);

-- ============================================
-- INDEXES
-- ============================================

-- Users
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_role ON users(role);

-- PGs
CREATE INDEX idx_pgs_owner_id ON pgs(owner_id);
CREATE INDEX idx_pgs_city ON pgs(city);
CREATE INDEX idx_pgs_is_active ON pgs(is_active);

-- Rooms
CREATE INDEX idx_rooms_pg_id ON rooms(pg_id);
CREATE INDEX idx_rooms_room_type ON rooms(room_type);

-- Beds
CREATE INDEX idx_beds_room_id ON beds(room_id);
CREATE INDEX idx_beds_status ON beds(status);

-- Tenants
CREATE INDEX idx_tenants_pg_id ON tenants(pg_id);
CREATE INDEX idx_tenants_user_id ON tenants(user_id);
CREATE INDEX idx_tenants_status ON tenants(status);
CREATE INDEX idx_tenants_phone ON tenants(phone);

-- Rent cycles
CREATE INDEX idx_rent_cycles_tenant_id ON rent_cycles(tenant_id);
CREATE INDEX idx_rent_cycles_pg_id ON rent_cycles(pg_id);
CREATE INDEX idx_rent_cycles_status ON rent_cycles(status);
CREATE INDEX idx_rent_cycles_cycle_month ON rent_cycles(cycle_month);

-- Payments
CREATE INDEX idx_payments_tenant_id ON payments(tenant_id);
CREATE INDEX idx_payments_pg_id ON payments(pg_id);
CREATE INDEX idx_payments_payment_date ON payments(payment_date);

-- Expenses
CREATE INDEX idx_expenses_pg_id ON expenses(pg_id);
CREATE INDEX idx_expenses_category ON expenses(category);
CREATE INDEX idx_expenses_expense_date ON expenses(expense_date);

-- Complaints
CREATE INDEX idx_complaints_tenant_id ON complaints(tenant_id);
CREATE INDEX idx_complaints_pg_id ON complaints(pg_id);
CREATE INDEX idx_complaints_status ON complaints(status);

-- Notifications
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

-- PG Managers
CREATE INDEX idx_pg_managers_pg_id ON pg_managers(pg_id);
CREATE INDEX idx_pg_managers_user_id ON pg_managers(user_id);

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Check if user owns a PG
CREATE OR REPLACE FUNCTION user_owns_pg(pg_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM pgs
        WHERE id = pg_uuid
        AND owner_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user manages a PG
CREATE OR REPLACE FUNCTION user_manages_pg(pg_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM pg_managers
        WHERE pg_id = pg_uuid
        AND user_id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user is tenant of a PG
CREATE OR REPLACE FUNCTION user_is_tenant_of_pg(pg_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM tenants
        WHERE pg_id = pg_uuid
        AND user_id = auth.uid()
        AND status != 'VACATED'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user has access to PG (owner, manager, or tenant)
CREATE OR REPLACE FUNCTION user_has_pg_access(pg_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN user_owns_pg(pg_uuid) OR user_manages_pg(pg_uuid) OR user_is_tenant_of_pg(pg_uuid);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get user's tenant record for a PG
CREATE OR REPLACE FUNCTION get_user_tenant_id(pg_uuid UUID)
RETURNS UUID AS $$
DECLARE
    tenant_uuid UUID;
BEGIN
    SELECT id INTO tenant_uuid FROM tenants
    WHERE pg_id = pg_uuid
    AND user_id = auth.uid()
    AND status != 'VACATED'
    LIMIT 1;
    RETURN tenant_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE pgs ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE beds ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE rent_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE pg_managers ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------
-- Users Policies
-- ----------------------------------------

-- Users can read their own profile
CREATE POLICY "Users can read own profile"
    ON users FOR SELECT
    USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
    ON users FOR UPDATE
    USING (auth.uid() = id);

-- Allow insert during signup (via trigger/function)
CREATE POLICY "Allow insert for authenticated users"
    ON users FOR INSERT
    WITH CHECK (auth.uid() = id);

-- Owners can view tenants in their PGs
CREATE POLICY "Owners can view tenants in their PGs"
    ON users FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM tenants t
            JOIN pgs p ON t.pg_id = p.id
            WHERE t.user_id = users.id
            AND p.owner_id = auth.uid()
        )
    );

-- ----------------------------------------
-- PGs Policies
-- ----------------------------------------

-- Owners can do everything with their PGs
CREATE POLICY "Owners have full access to own PGs"
    ON pgs FOR ALL
    USING (owner_id = auth.uid());

-- Managers can view PGs they manage
CREATE POLICY "Managers can view managed PGs"
    ON pgs FOR SELECT
    USING (user_manages_pg(id));

-- Tenants can view their PG
CREATE POLICY "Tenants can view their PG"
    ON pgs FOR SELECT
    USING (user_is_tenant_of_pg(id));

-- ----------------------------------------
-- Rooms Policies
-- ----------------------------------------

-- Owners have full access to rooms in their PGs
CREATE POLICY "Owners have full access to rooms"
    ON rooms FOR ALL
    USING (user_owns_pg(pg_id));

-- Managers can view and update rooms
CREATE POLICY "Managers can view rooms"
    ON rooms FOR SELECT
    USING (user_manages_pg(pg_id));

CREATE POLICY "Managers can update rooms"
    ON rooms FOR UPDATE
    USING (user_manages_pg(pg_id));

-- Tenants can view rooms in their PG
CREATE POLICY "Tenants can view rooms"
    ON rooms FOR SELECT
    USING (user_is_tenant_of_pg(pg_id));

-- ----------------------------------------
-- Beds Policies
-- ----------------------------------------

-- Owners have full access to beds in their PGs
CREATE POLICY "Owners have full access to beds"
    ON beds FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM rooms r
            WHERE r.id = beds.room_id
            AND user_owns_pg(r.pg_id)
        )
    );

-- Managers can view and update beds
CREATE POLICY "Managers can view beds"
    ON beds FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM rooms r
            WHERE r.id = beds.room_id
            AND user_manages_pg(r.pg_id)
        )
    );

CREATE POLICY "Managers can update beds"
    ON beds FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM rooms r
            WHERE r.id = beds.room_id
            AND user_manages_pg(r.pg_id)
        )
    );

-- Tenants can view beds in their PG
CREATE POLICY "Tenants can view beds"
    ON beds FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM rooms r
            WHERE r.id = beds.room_id
            AND user_is_tenant_of_pg(r.pg_id)
        )
    );

-- ----------------------------------------
-- Tenants Policies
-- ----------------------------------------

-- Owners have full access to tenants in their PGs
CREATE POLICY "Owners have full access to tenants"
    ON tenants FOR ALL
    USING (user_owns_pg(pg_id));

-- Managers can view and update tenants
CREATE POLICY "Managers can view tenants"
    ON tenants FOR SELECT
    USING (user_manages_pg(pg_id));

CREATE POLICY "Managers can update tenants"
    ON tenants FOR UPDATE
    USING (user_manages_pg(pg_id));

-- Tenants can view their own record
CREATE POLICY "Tenants can view own record"
    ON tenants FOR SELECT
    USING (user_id = auth.uid());

-- ----------------------------------------
-- Rent Cycles Policies
-- ----------------------------------------

-- Owners have full access
CREATE POLICY "Owners have full access to rent cycles"
    ON rent_cycles FOR ALL
    USING (user_owns_pg(pg_id));

-- Managers can view and update
CREATE POLICY "Managers can view rent cycles"
    ON rent_cycles FOR SELECT
    USING (user_manages_pg(pg_id));

CREATE POLICY "Managers can update rent cycles"
    ON rent_cycles FOR UPDATE
    USING (user_manages_pg(pg_id));

-- Tenants can view their own rent cycles
CREATE POLICY "Tenants can view own rent cycles"
    ON rent_cycles FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM tenants t
            WHERE t.id = rent_cycles.tenant_id
            AND t.user_id = auth.uid()
        )
    );

-- ----------------------------------------
-- Payments Policies
-- ----------------------------------------

-- Owners have full access
CREATE POLICY "Owners have full access to payments"
    ON payments FOR ALL
    USING (user_owns_pg(pg_id));

-- Managers can view and insert payments
CREATE POLICY "Managers can view payments"
    ON payments FOR SELECT
    USING (user_manages_pg(pg_id));

CREATE POLICY "Managers can insert payments"
    ON payments FOR INSERT
    WITH CHECK (user_manages_pg(pg_id));

-- Tenants can view their own payments
CREATE POLICY "Tenants can view own payments"
    ON payments FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM tenants t
            WHERE t.id = payments.tenant_id
            AND t.user_id = auth.uid()
        )
    );

-- ----------------------------------------
-- Expenses Policies
-- ----------------------------------------

-- Owners have full access
CREATE POLICY "Owners have full access to expenses"
    ON expenses FOR ALL
    USING (user_owns_pg(pg_id));

-- Managers can view and insert expenses
CREATE POLICY "Managers can view expenses"
    ON expenses FOR SELECT
    USING (user_manages_pg(pg_id));

CREATE POLICY "Managers can insert expenses"
    ON expenses FOR INSERT
    WITH CHECK (user_manages_pg(pg_id));

-- ----------------------------------------
-- Complaints Policies
-- ----------------------------------------

-- Owners have full access
CREATE POLICY "Owners have full access to complaints"
    ON complaints FOR ALL
    USING (user_owns_pg(pg_id));

-- Managers can view and update complaints
CREATE POLICY "Managers can view complaints"
    ON complaints FOR SELECT
    USING (user_manages_pg(pg_id));

CREATE POLICY "Managers can update complaints"
    ON complaints FOR UPDATE
    USING (user_manages_pg(pg_id));

-- Tenants can view and create their own complaints
CREATE POLICY "Tenants can view own complaints"
    ON complaints FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM tenants t
            WHERE t.id = complaints.tenant_id
            AND t.user_id = auth.uid()
        )
    );

CREATE POLICY "Tenants can create complaints"
    ON complaints FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM tenants t
            WHERE t.id = tenant_id
            AND t.user_id = auth.uid()
            AND t.status != 'VACATED'
        )
    );

-- ----------------------------------------
-- Notifications Policies
-- ----------------------------------------

-- Users can only access their own notifications
CREATE POLICY "Users can view own notifications"
    ON notifications FOR SELECT
    USING (user_id = auth.uid());

CREATE POLICY "Users can update own notifications"
    ON notifications FOR UPDATE
    USING (user_id = auth.uid());

-- System can insert notifications (via service role)
CREATE POLICY "Allow notification inserts"
    ON notifications FOR INSERT
    WITH CHECK (true);

-- ----------------------------------------
-- PG Managers Policies
-- ----------------------------------------

-- Owners can manage managers for their PGs
CREATE POLICY "Owners can manage PG managers"
    ON pg_managers FOR ALL
    USING (user_owns_pg(pg_id));

-- Managers can view their own manager record
CREATE POLICY "Managers can view own record"
    ON pg_managers FOR SELECT
    USING (user_id = auth.uid());

-- ============================================
-- TRIGGERS
-- ============================================

-- Update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to all relevant tables
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_pgs_updated_at
    BEFORE UPDATE ON pgs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_rooms_updated_at
    BEFORE UPDATE ON rooms
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_beds_updated_at
    BEFORE UPDATE ON beds
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_tenants_updated_at
    BEFORE UPDATE ON tenants
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_rent_cycles_updated_at
    BEFORE UPDATE ON rent_cycles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_payments_updated_at
    BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_expenses_updated_at
    BEFORE UPDATE ON expenses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_complaints_updated_at
    BEFORE UPDATE ON complaints
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================
-- FUNCTIONS FOR APP
-- ============================================

-- Create user profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO users (id, phone, role)
    VALUES (
        NEW.id,
        NEW.phone,
        'TENANT'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Update PG bed counts when bed status changes
CREATE OR REPLACE FUNCTION update_pg_bed_counts()
RETURNS TRIGGER AS $$
DECLARE
    v_pg_id UUID;
    v_total_beds INTEGER;
    v_occupied_beds INTEGER;
BEGIN
    -- Get pg_id from room
    SELECT pg_id INTO v_pg_id FROM rooms WHERE id = COALESCE(NEW.room_id, OLD.room_id);

    -- Count beds
    SELECT
        COUNT(*),
        COUNT(*) FILTER (WHERE status = 'OCCUPIED')
    INTO v_total_beds, v_occupied_beds
    FROM beds b
    JOIN rooms r ON b.room_id = r.id
    WHERE r.pg_id = v_pg_id;

    -- Update PG
    UPDATE pgs SET
        total_beds = v_total_beds,
        occupied_beds = v_occupied_beds
    WHERE id = v_pg_id;

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_pg_beds_on_bed_change
    AFTER INSERT OR UPDATE OR DELETE ON beds
    FOR EACH ROW EXECUTE FUNCTION update_pg_bed_counts();

-- Update room bed counts
CREATE OR REPLACE FUNCTION update_room_bed_counts()
RETURNS TRIGGER AS $$
DECLARE
    v_room_id UUID;
    v_total_beds INTEGER;
    v_occupied_beds INTEGER;
BEGIN
    v_room_id := COALESCE(NEW.room_id, OLD.room_id);

    SELECT
        COUNT(*),
        COUNT(*) FILTER (WHERE status = 'OCCUPIED')
    INTO v_total_beds, v_occupied_beds
    FROM beds
    WHERE room_id = v_room_id;

    UPDATE rooms SET
        total_beds = v_total_beds,
        occupied_beds = v_occupied_beds
    WHERE id = v_room_id;

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_room_beds_on_bed_change
    AFTER INSERT OR UPDATE OR DELETE ON beds
    FOR EACH ROW EXECUTE FUNCTION update_room_bed_counts();
