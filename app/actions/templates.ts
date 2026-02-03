'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getTemplates() {
  try {
    const templates = await prisma.template.findMany({
      where: { isPublic: true },
      orderBy: { usageCount: 'desc' },
    })
    return { success: true, templates }
  } catch (error) {
    console.error('Error fetching templates:', error)
    return { success: false, templates: [] }
  }
}

export async function createTemplate(data: {
  name: string
  description: string
  category: string
  toolTarget: string
  content: string
}) {
  try {
    const template = await prisma.template.create({
      data: {
        ...data,
        isPublic: true,
      },
    })
    revalidatePath('/templates')
    return { success: true, template }
  } catch (error) {
    console.error('Error creating template:', error)
    return { success: false, error: 'Failed to create template' }
  }
}

export async function incrementTemplateUsage(id: string) {
  try {
    await prisma.template.update({
      where: { id },
      data: {
        usageCount: {
          increment: 1,
        },
      },
    })
    return { success: true }
  } catch (error) {
    console.error('Error incrementing usage:', error)
    return { success: false }
  }
}
