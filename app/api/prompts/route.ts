import { NextRequest, NextResponse } from 'next/server'
import { getPrompts } from '@/app/actions/prompts'
import { getOrCreateUser } from '@/app/actions/users'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const email = searchParams.get('email') || 'user@example.com'

    const userResult = await getOrCreateUser(email, 'Default User')
    const userId = userResult.user?.id || 'default-user'

    const result = await getPrompts(userId)

    if (!result.success) {
      return NextResponse.json(
        { error: 'Failed to fetch prompts' },
        { status: 500 }
      )
    }

    return NextResponse.json({ prompts: result.prompts })
  } catch (error) {
    console.error('Error in GET /api/prompts:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
