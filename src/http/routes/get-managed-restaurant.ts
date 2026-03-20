import { eq } from 'drizzle-orm'
import Elysia from 'elysia'
import { db } from '../../db'
import { users } from '../../db/schema'
import { auth } from '../auth'

export const getManagedRestaurant = new Elysia()
  .use(auth)
  .get('/managed-restaurant', async ({ getCurrentUser }) => {
    const { restaurantId } = await getCurrentUser()

    if (!restaurantId) {
      throw new Error('User is not a manager')
    }

    const restaurant = await db.query.users.findFirst({
      where: eq(users.id, restaurantId),
    })

    if (!restaurant) {
      throw new Error('Restaurant not found')
    }

    return restaurant
  })
