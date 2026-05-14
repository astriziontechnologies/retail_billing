📄 PRODUCT REQUIREMENTS DOCUMENT (PRD)
🧾 Retail Billing System – Garments Industry
1. 📌 Product Title
Garment Retail Billing & Inventory Management System

2. 🎯 Purpose
To build a scalable retail billing system tailored for garment stores that enables fast billing, real-time inventory tracking (size/color-wise), and business insights through reports.

3. 👥 Target Users
Shop Owner (Admin)

Billing Staff (Cashier)

Store Manager

4. 🎯 Goals
Reduce billing time

Maintain accurate inventory

Enable GST-compliant invoicing

Provide sales insights

Support future mobile expansion

5. 🧩 Core Features
5.1 Authentication & Roles
Login (Admin / Staff)

Role-based access

5.2 Dashboard
Today’s sales

Total products

Low stock alerts

Recent transactions

5.3 Product Management
Fields:

Product Name

Brand

Size (S, M, L, XL)

Color

Price

GST %

Barcode

Stock quantity

Features:

Add / Edit / Delete

Search & filter

5.4 Billing Module (Core)
Product search (name/barcode)

Add multiple items

Quantity selection

Auto GST calculation

Discount support

Total calculation

Payment modes (Cash / UPI)

Generate bill

5.5 Invoice System
Printable invoice

PDF download

Fields:

Store details

GST number

Product list

Total amount

5.6 Inventory Management
Stock in/out

Low stock alerts

Size-wise tracking

Auto stock deduction after billing

5.7 Reports
Daily sales

Monthly sales

Product-wise sales

Revenue summary

6. 🔁 User Flow
Login → Dashboard → Billing Screen → Add Products → Generate Bill → Invoice → Reports
7. 🏗️ System Architecture
High-Level Architecture
Client (Browser)
     ↓
Frontend (Next.js)
     ↓
API Layer (REST)
     ↓
Backend (Node.js + Express)
     ↓
Database (MySQL)
Layer Responsibilities
Frontend
UI screens

User interaction

API calls

Backend
Business logic

Billing calculations

Authentication

Stock updates

Database
Store products, users, bills, reports

8. 🗄️ Database Schema
Products
id
name
brand
size
color
price
gst
stock
barcode
Bills
id
bill_no
date
total_amount
payment_mode
Bill_Items
id
bill_id
product_id
qty
price
subtotal
Users
id
name
role
password
9. 🔐 Security Requirements
JWT authentication

Role-based authorization

Input validation

Secure API endpoints

10. ⚙️ Non-Functional Requirements
Fast response (<2 seconds billing)

Scalable architecture

Responsive UI

High availability

11. ☁️ Deployment
Frontend: Vercel

Backend: Render / VPS

Database: MySQL (cloud/local)

12. 📱 Future Scope
Mobile app (React Native)

Barcode scanner integration

Thermal printer support

Multi-store management

Cloud sync

AI-based sales insights

13. 📊 Demo Data Requirements
50+ garments

Multiple sizes & colors

Sample invoices

Pre-filled reports

14. 🎤 Demo Flow
Login

Dashboard overview

Add product

Billing process

Generate invoice

Show reports

Explain architecture

Explain scalability

15. 🚀 Key Selling Points
Fast billing system

Real-time inventory tracking

GST-ready invoices

Scalable architecture

Mobile-ready backend

16. 🧠 Final Pitch Line
“This system is designed as a scalable, API-driven retail platform that supports seamless expansion into mobile applications and multi-store environments.”