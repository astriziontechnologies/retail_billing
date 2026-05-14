-- ============================================================
-- 002_rls.sql  –  Row Level Security Policies
-- ============================================================

ALTER TABLE public.user_profiles    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bills            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bill_items       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_movements  ENABLE ROW LEVEL SECURITY;

-- Helper: get caller's role
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS TEXT LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT role FROM public.user_profiles WHERE id = auth.uid();
$$;

-- ── user_profiles ─────────────────────────────────────────────
CREATE POLICY "users: own profile" ON public.user_profiles
  FOR SELECT USING (id = auth.uid());
CREATE POLICY "admin: all profiles" ON public.user_profiles
  FOR ALL USING (public.get_my_role() = 'admin');

-- ── store_settings ────────────────────────────────────────────
CREATE POLICY "all: read settings" ON public.store_settings
  FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "admin: edit settings" ON public.store_settings
  FOR ALL USING (public.get_my_role() = 'admin');

-- ── products ──────────────────────────────────────────────────
CREATE POLICY "all: read products" ON public.products
  FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "admin/manager: manage products" ON public.products
  FOR ALL USING (public.get_my_role() IN ('admin','manager'));

-- ── bills ─────────────────────────────────────────────────────
CREATE POLICY "cashier: own bills" ON public.bills
  FOR SELECT USING (
    cashier_id = auth.uid() OR public.get_my_role() IN ('admin','manager')
  );
CREATE POLICY "all: create bills" ON public.bills
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "admin: update bills" ON public.bills
  FOR UPDATE USING (public.get_my_role() = 'admin');

-- ── bill_items ────────────────────────────────────────────────
CREATE POLICY "all: read bill_items" ON public.bill_items
  FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "all: insert bill_items" ON public.bill_items
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- ── stock_movements ───────────────────────────────────────────
CREATE POLICY "all: read movements" ON public.stock_movements
  FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "all: insert movements" ON public.stock_movements
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
