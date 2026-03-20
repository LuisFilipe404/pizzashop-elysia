import dayjs from 'dayjs'
import { eq } from 'drizzle-orm'
import Elysia, { t } from 'elysia'
import { db } from '../../db'
import { authLinks, restaurants } from '../../db/schema'
import { auth } from '../auth'

export const authenticateFromLink = new Elysia().use(auth).get(
  '/auth-links/authenticate',
  async ({ query, set, signUser }) => {
    const { code, redirect } = query

    const authLinkFromCode = await db.query.authLinks.findFirst({
      where: eq(authLinks.code, code),
    })

    if (!authLinkFromCode) {
      throw new Error('Auth link not found')
    }

    const daySinceAuthLinkWasCreated = dayjs().diff(
      dayjs(authLinkFromCode.createdAt),
      'days',
    )

    if (daySinceAuthLinkWasCreated > 7) {
      throw new Error('Auth link expired')
    }

    const managedRestaurant = await db.query.restaurants.findFirst({
      where: eq(restaurants.managerId, authLinkFromCode.userId),
    })

    await db.delete(authLinks).where(eq(authLinks.code, code))

    await signUser({
      sub: authLinkFromCode.userId,
      restaurantId: managedRestaurant?.id || undefined,
    })

    set.redirect = redirect
  },
  {
    query: t.Object({
      code: t.String(),
      redirect: t.String(),
    }),
  },
)
