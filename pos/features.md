---
title: "POS Features | Retail POS and Restaurant POS"
source: "/pos/features.html"
canonical: "https://zenventora.in/pos/features.html"
robots: "index,follow"
last_reviewed: "2026-12-24"
---

# POS Features | Retail POS and Restaurant POS

POS features

# Detailed workflows for Retail and Restaurant businesses.

This guide reflects modules visible in the current POS application and supporting API code. Feature availability depends on business mode, role permissions and configuration.

Some optional modules and production integrations still require release QA.

[Retail features](#retail)[Restaurant features](#restaurant) Feature map MODE BASED Shared Billing and accounts Retail Stock and purchases Restaurant Tables and kitchen Optional Configurable modules

Shared foundation

## Core operations available across both business modes.

### Billing and sales

Search products by name, SKU or barcode; build bills; apply discounts and configured taxes; record full or partial payments; and create invoice records.

### Product catalogue

Manage categories, product names, SKU/barcode references, selling and purchase prices, tax rates and stock thresholds.

### Customer and supplier records

Maintain business contacts, transaction history, opening balances, payments, advances and ledger views subject to permissions.

### Returns and refunds

Record full or partial returns with a link to the original sale and corresponding stock/payment outcomes.

### Payments, receipts and sharing

Record cash, UPI, card, bank transfer and other payment methods; support partial balances; print receipts; and share bill information through WhatsApp actions. UPI QR display assists payment, but staff must verify the credit before recording settlement.

### Cash shifts and closing

Track opening cash, cash-in/out movements, expected closing cash, counted cash and the difference for each shift.

### CSV import and export

Map columns, preview and validate imported records, and export available business records and accounting summaries.

### Tax and localisation

Configure country, currency, time zone, tax mode and product tax rates. GST tools include rate and HSN summaries plus journal-style export foundations; tax-provider integrations and full jurisdiction compliance remain separate work.

### Customer CRM and feedback

Use customer profile notes, birthday/anniversary details, inactive-customer follow-up suggestions and feedback ratings/comments linked to completed bills.

### Loyalty and coupons

The billing code includes configurable loyalty points and coupon reservations/redemptions. Availability depends on the organisation's settings and release configuration.

Business mode 01

## Retail POS – products, stock and supplier operations.

Retail mode focuses on shop billing and inventory-led business workflows. Restaurant-only modules are not shown in this mode.

### Retail billing

Create sales bills from product search, apply discounts and configured taxes, record payment and keep invoice history.

### Stock management

Review stock balances, record adjustments and inspect stock movement history. Low-stock information helps identify products that need attention.

### Purchases and suppliers

Record purchases, maintain supplier details, track supplier balances and process purchase returns.

### Customer and supplier ledgers

Review opening balances, invoices, payments, advances, returns and refunds. Supplier ledger access is owner-only in the current permission model.

### GST and accounting exports

Use available GST summaries and accounting export foundations to review sales and purchase data. This is not a claim of integrated tax filing or e-invoicing.

### Optional retail inventory tools

The codebase includes batch/expiry tracking, expiry alerts, purchase orders and inter-store transfers. These are optional/configuration-dependent tools and remain subject to release verification; they are not advertised as universally enabled.

Business mode 02

## Restaurant POS – tables, orders and kitchen coordination.

Restaurant mode adds its own operational modules for dine-in, takeaway and delivery workflows.

### Table management

Maintain restaurant tables, open table sessions, attach saved orders and track table status.

### Order lifecycle

Add menu products and options to saved orders, bill from order snapshots, record partial payments and release tables after settlement.

### KOT and kitchen display

Send sequential kitchen order tickets, track preparation states and print KOTs, including cancellation tickets with a recorded reason.

### Takeaway and delivery

Create and manage orders outside dine-in table service, with order types and configured charges.

### Reservations and token display

Use reservation records and a token display workflow for restaurant operations.

### Menu variants and add-ons

Configure menu options, variants and add-on groups for products used in restaurant orders.

### Recipes and raw materials

Maintain ingredient/raw-material records and recipes that connect menu products to restaurant inventory workflows.

### Service, packing and delivery charges

Configure service-charge and packing/delivery amounts with their respective tax rates, where enabled.

### Public digital QR menu

Enable a public read-only menu link and QR code for guests to view menu information. This is a display menu, not customer QR table ordering.

### Restaurant reports

Use restaurant-specific reports alongside the shared sales and operational summaries.

Optional and release-dependent

## Some capabilities need owner activation or further release checks.

### Advanced reports

The codebase includes optional reports for profitability, staff performance, discounts, voided/cancelled bills, dues and cash book. The feature is disabled by default and requires owner activation.

### Audit history

Owner-only audit history is present for important business changes. Full release verification and coverage remain part of the production-readiness work.

### Retail inventory upgrades

Batch/expiry tracking, expiry alerts, purchase orders and inter-store transfers are optional tools; do not assume they are enabled for every account.

Not advertised as released: multi-outlet management, offline billing/reconciliation, customer QR table ordering, live paid subscription activation, full tax-provider/e-invoicing integrations, complete authorization coverage, backup/recovery and full end-to-end production QA remain planned or release-gate work.

## Choose the POS workflow that fits your business.

Tell us whether you run a retail shop or a restaurant and discuss the right setup with the ZenVentora team.

[Check demo availability →](demo.html)

---

Source page: [https://zenventora.in/pos/features.html](https://zenventora.in/pos/features.html)


<!-- HTML heading parity -->
## Page structure

- POS features
- One POS foundation. Two business-specific workflows.
- Shared foundation
- Core operations in one workspace.
- Billing and sales
- Products and catalogue
- Customers and suppliers
- Payments and receipts
- Returns and cash shifts
- Reports and exports
- Retail POS for product, stock and supplier operations.
- Product catalogue and barcode lookup
- Stock management
- Purchases and suppliers
- Customer and supplier ledgers
- GST and accounting exports
- Cash shifts
- Restaurant POS for tables, orders and kitchen coordination.
- Tables and open orders
- Order lifecycle
- KOT and kitchen workflow
- Takeaway and delivery
- Variants, add-ons and recipes
- Reservations, tokens and reports
- Choose the POS workflow that fits your business.
- Products
- Services
- Solutions
- Company
- Contact
- Follow ZenVentora


## Updated page structure

- Want to plan your POS setup?
- Products
- Services
- Solutions
- Company
- Contact
- Follow ZenVentora


## Visual workflow map

Business setup → Select Retail or Restaurant mode → Run the relevant operations → Maintain records → Review business activity.

This is a conceptual workflow illustration, not a screenshot of the live POS application. Module availability depends on business mode, plan entitlement, staff permissions and the current application build.


## One POS foundation. Two business workflows.

### Choose a mode

### Run operations

### Review activity
