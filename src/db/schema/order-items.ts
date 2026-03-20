import { createId } from '@paralleldrive/cuid2'
import { relations } from 'drizzle-orm'
import { integer, pgTable, text } from 'drizzle-orm/pg-core'
import { orders } from './orders'
import { products } from './products'

export const ordersItems = pgTable('orders_items', {
  id: text()
    .$defaultFn(() => createId())
    .primaryKey(),
  orderId: text()
    .notNull()
    .references(() => orders.id, {
      onDelete: 'cascade',
    }),
  productId: text().references(() => products.id, {
    onDelete: 'set null',
  }),
  priceInCents: integer().notNull(),
  quantity: integer().notNull(),
})

export const orderItemsRelations = relations(ordersItems, ({ one }) => ({
  order: one(orders, {
    fields: [ordersItems.orderId],
    references: [orders.id],
  }),
  product: one(products, {
    fields: [ordersItems.productId],
    references: [products.id],
  }),
}))
