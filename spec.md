# TECHNICAL SPECIFICATION
## Garment Retail Billing & Inventory Management System

---

## 1. Project Overview

A full-stack retail billing POS system for garment stores built with Next.js (frontend), Node.js + Express (backend), and MySQL (database). Supports role-based access, real-time inventory tracking by size/color, GST-compliant invoicing, and sales reports.

---

## 2. Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | Next.js 14 (App Router), Tailwind CSS |
| Backend    | Node.js + Express.js              |
| Database   | MySQL 8.x                         |
| Auth       | JWT (access token + refresh token)|
| PDF        | pdfkit or jsPDF                   |
| Deployment | Vercel (frontend), Render (backend), PlanetScale/Railway (MySQL) |

---

## 3. Roles & Permissions

| Feature              | Admin | Manager | Cashier |
|----------------------|-------|---------|---------|
| Login                | ✅    | ✅      | ✅      |
| Dashboard            | ✅    | ✅      | ✅      |
| Add/Edit/Delete Product | ✅ | ✅      | ❌      |
| View Products        | ✅    | ✅      | ✅      |
| Create Bill          | ✅    | ✅      | ✅      |
| View All Bills       | ✅    | ✅      | Own only|
| Inventory Management | ✅    | ✅      | ❌      |
| Reports              | ✅    | ✅      | ❌      |
| User Management      | ✅    | ❌      | ❌      |

---

## 4. Database Schema

### 4.1 users
```sql
CREATE TABLE users (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,       -- bcrypt hashed
  role        ENUM('admin','manager','cashier') NOT NULL DEFAULT 'cashier',
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4.2 products
```sql
CREATE TABLE products (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(200) NOT NULL,
  brand       VARCHAR(100),
  category    VARCHAR(100),
  size        ENUM('XS','S','M','L','XL','XXL','Free') NOT NULL,
  color       VARCHAR(50),
  price       DECIMAL(10,2) NOT NULL,
  gst_percent DECIMAL(5,2) NOT NULL DEFAULT 5.00,
  barcode     VARCHAR(50) UNIQUE,
  stock       INT NOT NULL DEFAULT 0,
  low_stock_threshold INT DEFAULT 5,
  image_url   VARCHAR(500),
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 4.3 bills
```sql
CREATE TABLE bills (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  bill_no       VARCHAR(20) UNIQUE NOT NULL,  -- e.g. BILL-20260513-001
  cashier_id    INT NOT NULL,
  customer_name VARCHAR(150),
  customer_phone VARCHAR(15),
  subtotal      DECIMAL(10,2) NOT NULL,
  discount      DECIMAL(10,2) DEFAULT 0.00,
  gst_amount    DECIMAL(10,2) NOT NULL,
  total_amount  DECIMAL(10,2) NOT NULL,
  payment_mode  ENUM('cash','upi','card') NOT NULL,
  payment_ref   VARCHAR(100),                 -- UPI transaction ID
  status        ENUM('paid','refunded') DEFAULT 'paid',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cashier_id) REFERENCES users(id)
);
```

### 4.4 bill_items
```sql
CREATE TABLE bill_items (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  bill_id     INT NOT NULL,
  product_id  INT NOT NULL,
  product_name VARCHAR(200) NOT NULL,        -- snapshot at time of sale
  size        VARCHAR(10) NOT NULL,
  color       VARCHAR(50),
  qty         INT NOT NULL,
  unit_price  DECIMAL(10,2) NOT NULL,
  gst_percent DECIMAL(5,2) NOT NULL,
  gst_amount  DECIMAL(10,2) NOT NULL,
  subtotal    DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (bill_id) REFERENCES bills(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

### 4.5 stock_movements
```sql
CREATE TABLE stock_movements (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  product_id  INT NOT NULL,
  type        ENUM('in','out','adjustment') NOT NULL,
  qty         INT NOT NULL,
  reason      VARCHAR(255),
  reference   VARCHAR(100),                  -- bill_no for 'out' type
  created_by  INT NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (created_by) REFERENCES users(id)
);
```

### 4.6 store_settings
```sql
CREATE TABLE store_settings (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  store_name  VARCHAR(200) NOT NULL,
  address     TEXT,
  phone       VARCHAR(20),
  email       VARCHAR(150),
  gst_number  VARCHAR(20),
  logo_url    VARCHAR(500),
  currency    VARCHAR(10) DEFAULT 'INR'
);
```

---

## 5. API Endpoints

Base URL: `/api/v1`

### 5.1 Auth
```
POST   /auth/login          - Login, returns JWT
POST   /auth/logout         - Invalidate token
POST   /auth/refresh        - Refresh access token
GET    /auth/me             - Get current user profile
```

### 5.2 Users (Admin only)
```
GET    /users               - List all users
POST   /users               - Create user
PUT    /users/:id           - Update user
DELETE /users/:id           - Deactivate user
```

### 5.3 Products
```
GET    /products            - List products (with search, filter, pagination)
GET    /products/:id        - Get single product
GET    /products/barcode/:code - Get product by barcode
POST   /products            - Create product (Admin/Manager)
PUT    /products/:id        - Update product (Admin/Manager)
DELETE /products/:id        - Soft delete product (Admin)
```

### 5.4 Bills
```
POST   /bills               - Create bill + auto-deduct stock
GET    /bills               - List bills (with date range filter)
GET    /bills/:id           - Get bill detail
GET    /bills/:id/pdf       - Download invoice PDF
```

### 5.5 Inventory
```
GET    /inventory           - List products with stock levels
POST   /inventory/adjust    - Manual stock adjustment (Admin/Manager)
GET    /inventory/movements - Stock movement log
GET    /inventory/low-stock - Products below threshold
```

### 5.6 Reports
```
GET    /reports/daily?date=YYYY-MM-DD         - Daily sales report
GET    /reports/monthly?year=YYYY&month=MM    - Monthly sales report
GET    /reports/product-wise?from=&to=        - Per-product sales
GET    /reports/summary?from=&to=             - Revenue summary
```

### 5.7 Store Settings (Admin)
```
GET    /settings            - Get store settings
PUT    /settings            - Update store settings
```

---

## 6. Frontend Screens

### 6.1 Auth
- `/login` — Email + password form, role-aware redirect after login

### 6.2 Dashboard `/dashboard`
- Cards: Today's Sales Total, Total Products, Low Stock Count, Total Bills Today
- Chart: Last 7 days revenue (bar chart)
- Table: Recent 10 transactions (bill_no, cashier, amount, payment mode, time)
- Low stock alert panel (product name, size, current stock)

### 6.3 Billing Screen `/billing`
- Search bar: search by product name or scan/type barcode
- Product results grid with Add button
- Cart panel (right side):
  - Line items: product name, size, color, qty spinner, unit price, GST, subtotal
  - Remove item button
  - Discount input (flat or %)
  - GST breakdown (per item)
  - Grand total
- Customer info: name, phone (optional)
- Payment mode selector: Cash / UPI / Card
- UPI ref field (conditional)
- Generate Bill button → confirmation modal → print/PDF option

### 6.4 Products `/products`
- Searchable, filterable table (by brand, size, color, category)
- Add Product modal/drawer form
- Edit Product inline
- Delete with confirmation
- Barcode display per product

### 6.5 Inventory `/inventory`
- Stock table: product, size, color, current stock, threshold, status badge
- Stock In / Adjustment button per row
- Movement history drawer
- Export to CSV

### 6.6 Reports `/reports`
- Tab: Daily / Monthly / Product-wise / Summary
- Date range picker
- Summary stats cards
- Data table
- Export to PDF / CSV

### 6.7 Invoice (printable)
- Store logo + name + address + GST number
- Bill number, date, cashier name
- Customer info
- Itemized product list with qty, rate, GST%, GST amount, subtotal
- Total, discount, GST total, grand total
- Payment mode
- "Thank you" footer
- Print-optimized CSS

### 6.8 Settings `/settings` (Admin)
- Store details form
- User management table

---

## 7. Business Logic

### 7.1 Bill Number Generation
Format: `BILL-YYYYMMDD-NNN` (daily sequential, resets each day)

### 7.2 GST Calculation (per item)
```
gst_amount = (unit_price × qty) × (gst_percent / 100)
subtotal   = (unit_price × qty) + gst_amount
```

### 7.3 Bill Total
```
subtotal     = sum of all item subtotals (inclusive of GST)
discount     = flat amount or percentage of subtotal
total_amount = subtotal - discount
```

### 7.4 Stock Deduction
- On bill creation: deduct qty from `products.stock` + insert `stock_movements` row (type=out, reference=bill_no) — wrapped in a DB transaction.
- If any product has insufficient stock, reject the entire bill with a 400 error listing the out-of-stock items.

### 7.5 Low Stock Alert
- Dashboard and inventory page flag products where `stock <= low_stock_threshold`.

---

## 8. Security

- Passwords hashed with bcrypt (cost factor 12)
- JWT access token: 15 min expiry
- JWT refresh token: 7 day expiry, stored in httpOnly cookie
- All protected routes require `Authorization: Bearer <token>` header
- Role middleware enforces permission table (Section 3)
- Input validation with Zod (backend) and React Hook Form + Zod (frontend)
- SQL via parameterized queries (no raw string interpolation)
- Rate limiting on `/auth/login` (10 req/min)

---

## 9. Demo Data (seed script)

- 3 users: admin, manager, cashier
- 50+ garment products across brands (Peter England, Van Heusen, Levis, H&M, Zara), categories (shirts, trousers, jeans, t-shirts, kurta), sizes (S–XXL), colors (10+)
- 30 sample bills across last 30 days
- Corresponding stock movements

---

## 10. Project Structure

```
retail_billing_POS/
├── frontend/                    # Next.js app
│   ├── app/
│   │   ├── (auth)/login/
│   │   ├── (app)/
│   │   │   ├── dashboard/
│   │   │   ├── billing/
│   │   │   ├── products/
│   │   │   ├── inventory/
│   │   │   ├── reports/
│   │   │   └── settings/
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                  # shadcn/ui components
│   │   ├── billing/
│   │   ├── invoice/
│   │   └── charts/
│   ├── lib/
│   │   ├── api.ts               # axios instance + interceptors
│   │   └── auth.ts
│   └── middleware.ts            # Next.js route protection
│
├── backend/                     # Express app
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── roles.js
│   │   ├── services/
│   │   │   ├── billing.js
│   │   │   └── pdf.js
│   │   ├── db/
│   │   │   ├── connection.js
│   │   │   └── migrations/
│   │   └── app.js
│   └── package.json
│
├── prd.md
└── spec.md
```

---

## 11. Non-Functional Requirements

| Requirement      | Target                              |
|------------------|-------------------------------------|
| Billing response | < 2 seconds end-to-end              |
| UI               | Responsive (desktop primary, tablet secondary) |
| Availability     | 99.5% uptime                        |
| Browser support  | Chrome, Edge, Firefox (latest 2 versions) |

---

## 12. Out of Scope (v1)

- Mobile app
- Barcode scanner hardware integration
- Thermal printer support
- Multi-store management
- Cloud sync / offline mode
- AI sales insights
