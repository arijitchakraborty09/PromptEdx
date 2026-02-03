'use server'

import { prisma } from '@/lib/prisma'

export async function getOrCreateUser(email: string, name?: string) {
  try {
    let user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name: name || email.split('@')[0],
        },
      })
    }

    return { success: true, user }
  } catch (error) {
    console.error('Error getting/creating user:', error)
    return { success: false, user: null }
  }
}
