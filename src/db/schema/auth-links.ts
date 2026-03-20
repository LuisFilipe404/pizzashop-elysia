import { createId } from '@paralleldrive/cuid2'
import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'
import { users } from './users'

export const authLinks = pgTable('auth_links', {
  id: text()
    .$defaultFn(() => createId())
    .primaryKey(),
  code: text().notNull().unique(),
  userId: text()
    .references(() => users.id, {
      onDelete: 'cascade',
    })
    .notNull(),
  createdAt: timestamp().notNull().defaultNow(),
})
