#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/67691cb50ac19b56117a8e865bd32ca0d1af9659070bb22f11c4e2dff2c344ae/contract';
import endContract from '../../snapshots/67691cb50ac19b56117a8e865bd32ca0d1af9659070bb22f11c4e2dff2c344ae/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'categories',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'inventory',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('productId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('quantityAvailable', 'numeric', {
            notNull: true,
            default: lit('0'),
            codecRef: { codecId: 'pg/numeric@1' },
          }),
          col('quantityReserved', 'numeric', {
            notNull: true,
            default: lit('0'),
            codecRef: { codecId: 'pg/numeric@1' },
          }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'inventory_non_negative_quantities_10857801',
            sql`"quantityAvailable" >= 0 AND "quantityReserved" >= 0`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'payments',
        columns: [
          col('amount', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('paymentMethod', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('purchaseOrderId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('salesOrderId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('transactionReference', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'payments_exactly_one_order_e9a30880',
            sql`("salesOrderId" IS NULL) <> ("purchaseOrderId" IS NULL)`,
          ),
          checkExpression(
            'payments_paymentMethod_check_5d6046dd',
            sql`"paymentMethod" IN ('CASH', 'CARD', 'UPI', 'BANK_TRANSFER')`,
          ),
          checkExpression('payments_positive_amount_ed0d10ac', sql`"amount" > 0`),
          checkExpression(
            'payments_status_check_eb2dfa4f',
            sql`"status" IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'products',
        columns: [
          col('categoryId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('costPrice', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('isActive', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('lowStockThreshold', 'numeric', {
            notNull: true,
            default: lit('10'),
            codecRef: { codecId: 'pg/numeric@1' },
          }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sellingPrice', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('sku', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('unit', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'products_valid_prices_and_threshold_17266c2b',
            sql`"costPrice" >= 0 AND "sellingPrice" >= 0 AND "lowStockThreshold" >= 0`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'purchase_order_items',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('productId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('purchaseOrderId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('quantityOrdered', 'numeric', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1' },
          }),
          col('quantityReceived', 'numeric', {
            notNull: true,
            default: lit('0'),
            codecRef: { codecId: 'pg/numeric@1' },
          }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('subtotal', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('unitCost', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'purchase_order_items_valid_quantities_and_amounts_44046e0c',
            sql`"quantityOrdered" > 0 AND "quantityReceived" >= 0 AND "quantityReceived" <= "quantityOrdered" AND "unitCost" >= 0 AND "subtotal" >= 0`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'purchase_orders',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdBy', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('expectedDelivery', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('orderNumber', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('orderedAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('DRAFT'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('supplierId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('totalAmount', 'numeric', {
            notNull: true,
            default: lit('0'),
            codecRef: { codecId: 'pg/numeric@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'purchase_orders_status_check_c7a22ea6',
            sql`"status" IN ('DRAFT', 'PLACED', 'PARTIALLY_RECEIVED', 'RECEIVED', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'sales_order_items',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('productId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('quantity', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('salesOrderId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('subtotal', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('unitPrice', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'sales_order_items_valid_quantities_and_amounts_c7db9884',
            sql`"quantity" > 0 AND "unitPrice" >= 0 AND "subtotal" >= 0`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'sales_orders',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdBy', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('orderNumber', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('paymentStatus', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDING'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('totalAmount', 'numeric', {
            notNull: true,
            default: lit('0'),
            codecRef: { codecId: 'pg/numeric@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'sales_orders_paymentStatus_check_63066287',
            sql`"paymentStatus" IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED')`,
          ),
          checkExpression(
            'sales_orders_status_check_7d2ee7b5',
            sql`"status" IN ('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'shop_memberships',
        columns: [
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('joinedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('role', 'text', {
            notNull: true,
            default: lit('EMPLOYEE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'shop_memberships_role_check_a86a14c2',
            sql`"role" IN ('SHOP_OWNER', 'MANAGER', 'EMPLOYEE')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'shops',
        columns: [
          col('address', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'stock_movement_references',
        columns: [
          col('purchaseOrderId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('salesOrderId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('stockMovementId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['stockMovementId']),
          checkExpression(
            'stock_movement_reference_exactly_one_order_48c66283',
            sql`("purchaseOrderId" IS NULL) <> ("salesOrderId" IS NULL)`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'stock_movements',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdBy', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('movementType', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('productId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('quantity', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'stock_movements_movementType_check_b59502cc',
            sql`"movementType" IN ('STOCK_IN', 'STOCK_OUT', 'ADJUSTMENT', 'RETURN')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'suppliers',
        columns: [
          col('address', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('phone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('shopId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'categories',
        constraint: 'categories_id_shopId_key',
        columns: ['id', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'categories',
        constraint: 'categories_shopId_name_key',
        columns: ['shopId', 'name'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'inventory',
        constraint: 'inventory_productId_shopId_key',
        columns: ['productId', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'products',
        constraint: 'products_id_shopId_key',
        columns: ['id', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'products',
        constraint: 'products_shopId_sku_key',
        columns: ['shopId', 'sku'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'purchase_orders',
        constraint: 'purchase_orders_id_shopId_key',
        columns: ['id', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'purchase_orders',
        constraint: 'purchase_orders_shopId_orderNumber_key',
        columns: ['shopId', 'orderNumber'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'sales_orders',
        constraint: 'sales_orders_id_shopId_key',
        columns: ['id', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'sales_orders',
        constraint: 'sales_orders_shopId_orderNumber_key',
        columns: ['shopId', 'orderNumber'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'shop_memberships',
        constraint: 'shop_memberships_shopId_userId_key',
        columns: ['shopId', 'userId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'stock_movement_references',
        constraint: 'stock_movement_references_stockMovementId_shopId_key',
        columns: ['stockMovementId', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'stock_movements',
        constraint: 'stock_movements_id_shopId_key',
        columns: ['id', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'suppliers',
        constraint: 'suppliers_id_shopId_key',
        columns: ['id', 'shopId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'users',
        constraint: 'users_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'categories',
        index: 'categories_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inventory',
        index: 'inventory_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'payments',
        index: 'payments_purchaseOrderId_shopId_idx_3b5e4361',
        columns: ['purchaseOrderId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'payments',
        index: 'payments_salesOrderId_shopId_idx_86451eba',
        columns: ['salesOrderId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'payments',
        index: 'payments_shopId_createdAt_idx_c878da8e',
        columns: ['shopId', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'payments',
        index: 'payments_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_categoryId_shopId_idx_d62077f1',
        columns: ['categoryId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'purchase_order_items',
        index: 'purchase_order_items_productId_shopId_idx_6e83265e',
        columns: ['productId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'purchase_order_items',
        index: 'purchase_order_items_purchaseOrderId_shopId_idx_3b5e4361',
        columns: ['purchaseOrderId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'purchase_orders',
        index: 'purchase_orders_shopId_createdBy_idx_42a57d2d',
        columns: ['shopId', 'createdBy'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'purchase_orders',
        index: 'purchase_orders_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'purchase_orders',
        index: 'purchase_orders_supplierId_shopId_idx_d3336cc9',
        columns: ['supplierId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sales_order_items',
        index: 'sales_order_items_productId_shopId_idx_6e83265e',
        columns: ['productId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sales_order_items',
        index: 'sales_order_items_salesOrderId_shopId_idx_86451eba',
        columns: ['salesOrderId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sales_orders',
        index: 'sales_orders_shopId_createdBy_idx_42a57d2d',
        columns: ['shopId', 'createdBy'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'sales_orders',
        index: 'sales_orders_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'shop_memberships',
        index: 'shop_memberships_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'shop_memberships',
        index: 'shop_memberships_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'stock_movement_references',
        index: 'stock_movement_references_purchaseOrderId_shopId_idx_3b5e4361',
        columns: ['purchaseOrderId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'stock_movement_references',
        index: 'stock_movement_references_salesOrderId_shopId_idx_86451eba',
        columns: ['salesOrderId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'stock_movement_references',
        index: 'stock_movement_references_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'stock_movements',
        index: 'stock_movements_productId_shopId_idx_6e83265e',
        columns: ['productId', 'shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'stock_movements',
        index: 'stock_movements_shopId_createdBy_idx_42a57d2d',
        columns: ['shopId', 'createdBy'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'stock_movements',
        index: 'stock_movements_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'stock_movements',
        index: 'stock_movements_shopId_productId_createdAt_idx_7ee5a9d4',
        columns: ['shopId', 'productId', 'createdAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'suppliers',
        index: 'suppliers_shopId_idx_e9207c6b',
        columns: ['shopId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'categories',
        foreignKey: {
          name: 'categories_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventory',
        foreignKey: {
          name: 'inventory_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inventory',
        foreignKey: {
          name: 'inventory_productId_shopId_fkey',
          columns: ['productId', 'shopId'],
          references: { schema: 'public', table: 'products', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'payments',
        foreignKey: {
          name: 'payments_purchaseOrderId_shopId_fkey',
          columns: ['purchaseOrderId', 'shopId'],
          references: { schema: 'public', table: 'purchase_orders', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'payments',
        foreignKey: {
          name: 'payments_salesOrderId_shopId_fkey',
          columns: ['salesOrderId', 'shopId'],
          references: { schema: 'public', table: 'sales_orders', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'payments',
        foreignKey: {
          name: 'payments_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'products',
        foreignKey: {
          name: 'products_categoryId_shopId_fkey',
          columns: ['categoryId', 'shopId'],
          references: { schema: 'public', table: 'categories', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'products',
        foreignKey: {
          name: 'products_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'purchase_order_items',
        foreignKey: {
          name: 'purchase_order_items_productId_shopId_fkey',
          columns: ['productId', 'shopId'],
          references: { schema: 'public', table: 'products', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'purchase_order_items',
        foreignKey: {
          name: 'purchase_order_items_purchaseOrderId_shopId_fkey',
          columns: ['purchaseOrderId', 'shopId'],
          references: { schema: 'public', table: 'purchase_orders', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'purchase_orders',
        foreignKey: {
          name: 'purchase_orders_shopId_createdBy_fkey',
          columns: ['shopId', 'createdBy'],
          references: {
            schema: 'public',
            table: 'shop_memberships',
            columns: ['shopId', 'userId'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'purchase_orders',
        foreignKey: {
          name: 'purchase_orders_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'purchase_orders',
        foreignKey: {
          name: 'purchase_orders_supplierId_shopId_fkey',
          columns: ['supplierId', 'shopId'],
          references: { schema: 'public', table: 'suppliers', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'sales_order_items',
        foreignKey: {
          name: 'sales_order_items_productId_shopId_fkey',
          columns: ['productId', 'shopId'],
          references: { schema: 'public', table: 'products', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'sales_order_items',
        foreignKey: {
          name: 'sales_order_items_salesOrderId_shopId_fkey',
          columns: ['salesOrderId', 'shopId'],
          references: { schema: 'public', table: 'sales_orders', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'sales_orders',
        foreignKey: {
          name: 'sales_orders_shopId_createdBy_fkey',
          columns: ['shopId', 'createdBy'],
          references: {
            schema: 'public',
            table: 'shop_memberships',
            columns: ['shopId', 'userId'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'sales_orders',
        foreignKey: {
          name: 'sales_orders_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'shop_memberships',
        foreignKey: {
          name: 'shop_memberships_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'shop_memberships',
        foreignKey: {
          name: 'shop_memberships_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'stock_movement_references',
        foreignKey: {
          name: 'stock_movement_references_purchaseOrderId_shopId_fkey',
          columns: ['purchaseOrderId', 'shopId'],
          references: { schema: 'public', table: 'purchase_orders', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'stock_movement_references',
        foreignKey: {
          name: 'stock_movement_references_salesOrderId_shopId_fkey',
          columns: ['salesOrderId', 'shopId'],
          references: { schema: 'public', table: 'sales_orders', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'stock_movement_references',
        foreignKey: {
          name: 'stock_movement_references_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'stock_movement_references',
        foreignKey: {
          name: 'stock_movement_references_stockMovementId_shopId_fkey',
          columns: ['stockMovementId', 'shopId'],
          references: { schema: 'public', table: 'stock_movements', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'stock_movements',
        foreignKey: {
          name: 'stock_movements_productId_shopId_fkey',
          columns: ['productId', 'shopId'],
          references: { schema: 'public', table: 'products', columns: ['id', 'shopId'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'stock_movements',
        foreignKey: {
          name: 'stock_movements_shopId_createdBy_fkey',
          columns: ['shopId', 'createdBy'],
          references: {
            schema: 'public',
            table: 'shop_memberships',
            columns: ['shopId', 'userId'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'stock_movements',
        foreignKey: {
          name: 'stock_movements_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'suppliers',
        foreignKey: {
          name: 'suppliers_shopId_fkey',
          columns: ['shopId'],
          references: { schema: 'public', table: 'shops', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
