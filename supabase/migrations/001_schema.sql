-- ============================================================
-- 001_schema.sql  –  Garment Retail Billing System
-- Run this in Supabase SQL Editor (Project → SQL Editor → New Query)
-- ============================================================

-- ── User Profiles (extends Supabase auth.users) ──────────────
CREATE TABLE public.user_profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT 'cashier' CHECK (role IN ('admin','manager','cashier')),
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Store Settings ────────────────────────────────────────────
CREATE TABLE public.store_settings (
  id          SERIAL PRIMARY KEY,
  store_name  TEXT NOT NULL DEFAULT 'My Garment Store',
  address     TEXT,
  phone       TEXT,
  email       TEXT,
  gst_number  TEXT,
  logo_url    TEXT,
  currency    TEXT NOT NULL DEFAULT 'INR'
);
INSERT INTO public.store_settings (store_name, address, phone, gst_number)
VALUES ('Fashion Hub', '123 Market Street, Chennai, TN 600001', '+91 98765 43210', '33AABCU9603R1ZM');

-- ── Products ──────────────────────────────────────────────────
CREATE TABLE public.products (
  id                  SERIAL PRIMARY KEY,
  name                TEXT NOT NULL,
  brand               TEXT,
  category            TEXT,
  size                TEXT NOT NULL CHECK (size IN ('XS','S','M','L','XL','XXL','Free')),
  color               TEXT,
  price               NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  gst_percent         NUMERIC(5,2) NOT NULL DEFAULT 5.00 CHECK (gst_percent >= 0),
  barcode             TEXT UNIQUE,
  stock               INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
  low_stock_threshold INT NOT NULL DEFAULT 5,
  image_url           TEXT,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_products_barcode ON public.products(barcode);
CREATE INDEX idx_products_name ON public.products USING GIN (to_tsvector('english', name));

-- ── Bills ─────────────────────────────────────────────────────
CREATE TABLE public.bills (
  id              SERIAL PRIMARY KEY,
  bill_no         TEXT UNIQUE NOT NULL,
  cashier_id      UUID NOT NULL REFERENCES auth.users(id),
  customer_name   TEXT,
  customer_phone  TEXT,
  subtotal        NUMERIC(10,2) NOT NULL,
  discount        NUMERIC(10,2) NOT NULL DEFAULT 0,
  gst_amount      NUMERIC(10,2) NOT NULL,
  total_amount    NUMERIC(10,2) NOT NULL,
  payment_mode    TEXT NOT NULL CHECK (payment_mode IN ('cash','upi','card')),
  payment_ref     TEXT,
  status          TEXT NOT NULL DEFAULT 'paid' CHECK (status IN ('paid','refunded')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_bills_created_at ON public.bills(created_at);
CREATE INDEX idx_bills_cashier ON public.bills(cashier_id);

-- ── Bill Items ────────────────────────────────────────────────
CREATE TABLE public.bill_items (
  id            SERIAL PRIMARY KEY,
  bill_id       INT NOT NULL REFERENCES public.bills(id) ON DELETE CASCADE,
  product_id    INT NOT NULL REFERENCES public.products(id),
  product_name  TEXT NOT NULL,
  size          TEXT NOT NULL,
  color         TEXT,
  qty           INT NOT NULL CHECK (qty > 0),
  unit_price    NUMERIC(10,2) NOT NULL,
  gst_percent   NUMERIC(5,2) NOT NULL,
  gst_amount    NUMERIC(10,2) NOT NULL,
  subtotal      NUMERIC(10,2) NOT NULL
);

-- ── Stock Movements ───────────────────────────────────────────
CREATE TABLE public.stock_movements (
  id          SERIAL PRIMARY KEY,
  product_id  INT NOT NULL REFERENCES public.products(id),
  type        TEXT NOT NULL CHECK (type IN ('in','out','adjustment')),
  qty         INT NOT NULL,
  reason      TEXT,
  reference   TEXT,
  created_by  UUID NOT NULL REFERENCES auth.users(id),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_stock_movements_product ON public.stock_movements(product_id);

-- ── Auto-update updated_at on products ───────────────────────
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$;
CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ── Auto-create profile on signup ────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.user_profiles (id, name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'cashier')
  );
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
