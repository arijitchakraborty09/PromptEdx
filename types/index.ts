export type ToolTarget = 'cursor' | 'replit' | 'lovable' | 'generic'

export type Mode = 'beginner' | 'professional' | 'production'

export interface PromptBuilderData {
  projectName: string
  goal: string
  platform: string
  stack: string[]
  features: string[]
  auth: string
  database: string
  style: string
  complexity: string
  deployment: string
}

export interface PromptScore {
  score: number
  issues: string[]
  suggestions: string[]
}

export interface ClarifyingQuestion {
  id: string
  question: string
  field: string
  options?: string[]
}
