'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createPrompt(data: {
  userId: string
  title: string
  original: string
  optimized: string
  score: number
  toolTarget: string
  mode: string
}) {
  try {
    const prompt = await prisma.prompt.create({
      data: {
        ...data,
        versions: {
          create: {
            original: data.original,
            optimized: data.optimized,
            score: data.score,
            toolTarget: data.toolTarget,
            mode: data.mode,
            version: 1,
          },
        },
      },
    })
    revalidatePath('/history')
    revalidatePath('/dashboard')
    return { success: true, prompt }
  } catch (error) {
    console.error('Error creating prompt:', error)
    return { success: false, error: 'Failed to create prompt' }
  }
}

export async function getPrompts(userId: string) {
  try {
    const prompts = await prisma.prompt.findMany({
      where: { userId },
      include: {
        versions: {
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    })
    return { success: true, prompts }
  } catch (error) {
    console.error('Error fetching prompts:', error)
    return { success: false, prompts: [] }
  }
}

export async function getPrompt(id: string) {
  try {
    const prompt = await prisma.prompt.findUnique({
      where: { id },
      include: {
        versions: {
          orderBy: { createdAt: 'desc' },
        },
      },
    })
    return { success: true, prompt }
  } catch (error) {
    console.error('Error fetching prompt:', error)
    return { success: false, prompt: null }
  }
}

export async function updatePrompt(
  id: string,
  data: {
    optimized?: string
    score?: number
    toolTarget?: string
    mode?: string
  }
) {
  try {
    const prompt = await prisma.prompt.findUnique({
      where: { id },
      include: { versions: true },
    })

    if (!prompt) {
      return { success: false, error: 'Prompt not found' }
    }

    const newVersion = prompt.versions.length + 1

    await prisma.prompt.update({
      where: { id },
      data: {
        ...data,
        versions: {
          create: {
            original: prompt.original,
            optimized: data.optimized || prompt.optimized,
            score: data.score || prompt.score,
            toolTarget: data.toolTarget || prompt.toolTarget,
            mode: data.mode || prompt.mode,
            version: newVersion,
          },
        },
      },
    })

    revalidatePath('/history')
    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Error updating prompt:', error)
    return { success: false, error: 'Failed to update prompt' }
  }
}

export async function deletePrompt(id: string) {
  try {
    await prisma.prompt.delete({
      where: { id },
    })
    revalidatePath('/history')
    revalidatePath('/dashboard')
    return { success: true }
  } catch (error) {
    console.error('Error deleting prompt:', error)
    return { success: false, error: 'Failed to delete prompt' }
  }
}
