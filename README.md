# Multi-Tenant Inventory & Order Management API

## Overview

A centralized REST API that helps small businesses manage their
products, stock levels, suppliers, purchase orders, customer orders, and
payments.

The system supports multiple shops (tenants), role-based access control,
and automated low-stock alerts. Each shop manages its own business data
securely through the API.

## Core Capabilities

-   **Multi-tenancy:** Support multiple shops while keeping each shop's
    data isolated.
-   **User and role management:** Manage shop owners and employees with
    role-based access control.
-   **Product catalog:** Organize products and categories.
-   **Inventory tracking:** Track current stock quantities and record
    every stock change.
-   **Supplier management:** Maintain supplier information and purchase
    stock from suppliers.
-   **Purchase order management:** Create and manage purchase orders and
    their line items.
-   **Sales order management:** Record customer orders and the products
    included in each sale.
-   **Alerts:** Generate low-stock notifications and other operational
    alerts.
-   **Payments and invoicing:** Maintain payment records and generate
    bills (planned for a later phase).
### **Tech Stack – Inventory & Order Management API**

| Layer             | Technology              | Purpose                               |
| ----------------- | ----------------------- | ------------------------------------- |
| Runtime           | Node.js                 | JavaScript runtime                    |
| Backend Framework | Express.js              | Build REST APIs                       |
| Language          | TypeScript              | Type safety                           |
| Database          | PostgreSQL              | Store application data                |
| ORM               | Prisma                  | Database queries and migrations       |
| Authentication    | JWT                     | User authentication                   |
| Password Hashing  | bcrypt                  | Secure password storage               |
| Validation        | Zod                     | Validate API requests                 |
| API Documentation | Swagger (OpenAPI)       | Interactive API testing               |
| Testing           | Jest + Supertest        | API and integration testing           |
| Logging           | Pino                    | Application logging                   |
| Security          | Helmet + CORS           | HTTP security and cross-origin access |
| Rate Limiting     | express-rate-limit      | Prevent API abuse                     |
| Containerization  | Docker + Docker Compose | Consistent development environment    |
| Version Control   | Git + GitHub            | Source control                        |
| CI/CD             | GitHub Actions          | Automated testing                     |

**Recommended approach:** Use TypeScript instead of plain JavaScript. You'll get better type safety, especially when handling multi-tenant access, authentication and database relationships.

## Data Model

The following tables represent the proposed core data model.

  -----------------------------------------------------------------------
  Table                               Purpose
  ----------------------------------- -----------------------------------
  `shops`                             Stores shop details and identifies
                                      each tenant.

  `users`                             Stores owner and employee accounts
                                      associated with a shop.

  `products`                          Stores product information
                                      belonging to a shop.

  `categories`                        Organizes products into categories.

  `inventory`                         Stores current stock quantities for
                                      products.

  `stock_movements`                   Records stock changes, including
                                      stock in, stock out, and
                                      adjustments.

  `suppliers`                         Stores supplier information.

  `purchase_orders`                   Stores orders placed with
                                      suppliers.

  `purchase_order_items`              Stores the products and quantities
                                      included in each purchase order.

  `sales_orders`                      Stores customer sales records.

  `sales_order_items`                 Stores the products, quantities,
                                      and relevant prices included in
                                      each sale.

  `customers`                         Stores customer details. *(Optional
                                      for the initial release.)*

  `invoices`                          Stores bills generated for sales
                                      orders.

  `payments`                          Stores payment records associated
                                      with orders or invoices.

  `notifications`                     Stores low-stock alerts and other
                                      notifications.
  -----------------------------------------------------------------------

## MVP Scope

Build the following modules first. These establish the foundation for
managing products, inventory, purchasing, and sales.

1.  **Shops and Users**
    -   Create and manage shops.
    -   Register owners and employees.
    -   Enforce tenant-level data isolation and role-based access
        control.
2.  **Products and Categories**
    -   Create, update, retrieve, and delete products.
    -   Organize products by category.
3.  **Inventory and Stock Movements**
    -   Track current stock quantities.
    -   Record stock additions, deductions, and manual adjustments.
    -   Maintain a history of inventory changes.
4.  **Suppliers**
    -   Create and manage supplier records.
    -   Associate suppliers with purchase orders.
5.  **Purchase Orders and Purchase Order Items**
    -   Create purchase orders for suppliers.
    -   Add products and quantities to each order.
    -   Track received quantities and update inventory when stock is
        received.
6.  **Sales Orders and Sales Order Items**
    -   Create sales orders.
    -   Add products and quantities to each order.
    -   Update inventory when a sale is confirmed or fulfilled,
        according to the order workflow.

## Later-Phase Modules

The following modules are part of the broader product scope but are not
required to complete the initial MVP:

-   **Customers:** Store customer details when customer-specific records
    are needed.
-   **Invoices:** Generate and manage bills for sales orders.
-   **Payments:** Record and track payments.
-   **Notifications:** Send automated low-stock alerts and other
    operational notifications.

## Important Design Considerations

-   Every shop-owned record must be scoped to its shop/tenant.
-   API authorization must verify both the user's role and the shop they
    are accessing.
-   Stock changes should be recorded in `stock_movements`; do not rely
    only on overwriting the current inventory quantity.
-   Purchase and sales order workflows should update inventory in a
    consistent, well-defined way.
-   Use database transactions for operations that modify an order and
    its related inventory records.
