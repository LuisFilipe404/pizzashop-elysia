import { createId } from '@paralleldrive/cuid2'
import { relations } from 'drizzle-orm'
import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { orders } from './orders'
import { users } from './users'

export const restaurants = pgTable('restaurants', {
  id: text().$defaultFn(() => createId()).primaryKey(),
  name: text().notNull(),
  description: text(),
  managerId: text().references(() => users.id, {
    onDelete: 'set null',
  }),
  createdAt: timestamp().$defaultFn(() => new Date()),
  updatedAt: timestamp().$defaultFn(() => new Date()),
})

export const restaurantsRelations = relations(restaurants, ({ one, many }) => ({
  manager: one(users, {
    fields: [restaurants.managerId],
    references: [users.id],
  }),
  orders: many(orders),
}))
