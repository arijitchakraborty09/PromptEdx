import { PromptScore } from '@/types'

export function calculateScore(prompt: string): PromptScore {
  let score = 100
  const issues: string[] = []
  const suggestions: string[] = []

  const vagueWords = ['nice', 'good', 'cool', 'awesome', 'maybe', 'probably', 'kind of', 'sort of', 'something', 'stuff']
  const vagueCount = vagueWords.reduce((count, word) => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi')
    const matches = prompt.match(regex)
    return count + (matches ? matches.length : 0)
  }, 0)

  if (vagueCount > 0) {
    score -= vagueCount * 5
    issues.push(`Contains ${vagueCount} vague word(s)`)
    suggestions.push('Replace vague terms with specific requirements')
  }

  const hasStack = /stack|technology|tech|framework|library/i.test(prompt)
  if (!hasStack) {
    score -= 15
    issues.push('Missing technology stack specification')
    suggestions.push('Specify the technologies, frameworks, and libraries to use')
  }

  const hasFeatures = /feature|functionality|requirement|need/i.test(prompt)
  if (!hasFeatures) {
    score -= 15
    issues.push('Missing feature requirements')
    suggestions.push('List specific features and functionalities needed')
  }

  const hasStructure = /##|###|\*\*|list|bullet|numbered/i.test(prompt)
  if (!hasStructure) {
    score -= 10
    issues.push('Lacks structured formatting')
    suggestions.push('Use headers, lists, and formatting for clarity')
  }

  const wordCount = prompt.split(/\s+/).length
  if (wordCount < 20) {
    score -= 10
    issues.push('Prompt is too brief')
    suggestions.push('Provide more details about requirements and expectations')
  } else if (wordCount > 500) {
    score -= 5
    issues.push('Prompt may be too verbose')
    suggestions.push('Consider breaking into sections or focusing on key points')
  }

  const hasOutputs = /output|result|deliverable|build|create|generate/i.test(prompt)
  if (!hasOutputs) {
    score -= 10
    issues.push('Missing expected outputs')
    suggestions.push('Specify what should be delivered or created')
  }

  const hasContext = /context|background|purpose|goal|objective/i.test(prompt)
  if (!hasContext) {
    score -= 10
    issues.push('Missing context or goal')
    suggestions.push('Include project background and objectives')
  }

  const hasSpecifics = /\d+|\b(api|endpoint|route|component|page|function)\b/i.test(prompt)
  if (!hasSpecifics) {
    score -= 10
    issues.push('Lacks specific technical details')
    suggestions.push('Include specific technical requirements (APIs, components, etc.)')
  }

  score = Math.max(0, Math.min(100, score))

  return {
    score,
    issues,
    suggestions,
  }
}
