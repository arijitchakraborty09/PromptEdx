import { PromptBuilderData, ToolTarget, Mode } from '@/types'

export function generatePrompt(
  data: PromptBuilderData,
  toolTarget: ToolTarget,
  mode: Mode
): string {
  const { projectName, goal, platform, stack, features, auth, database, style, complexity, deployment } = data

  let prompt = ''

  if (mode === 'beginner') {
    prompt = `Create a ${projectName} application.\n\n`
    prompt += `Goal: ${goal}\n\n`
    prompt += `Platform: ${platform}\n`
    prompt += `Tech Stack: ${stack.join(', ')}\n`
    if (features.length > 0) {
      prompt += `Features: ${features.join(', ')}\n`
    }
    if (auth) prompt += `Authentication: ${auth}\n`
    if (database) prompt += `Database: ${database}\n`
    if (style) prompt += `Style: ${style}\n`
    prompt += `Complexity: ${complexity}\n`
    if (deployment) prompt += `Deployment: ${deployment}\n`
  } else if (mode === 'professional') {
    prompt = `Build a production-ready ${projectName} application with the following specifications:\n\n`
    prompt += `## Project Overview\n${goal}\n\n`
    prompt += `## Technical Requirements\n`
    prompt += `- Platform: ${platform}\n`
    prompt += `- Technology Stack: ${stack.join(', ')}\n`
    if (features.length > 0) {
      prompt += `- Core Features:\n${features.map(f => `  - ${f}`).join('\n')}\n`
    }
    if (auth) prompt += `- Authentication System: ${auth}\n`
    if (database) prompt += `- Database: ${database}\n`
    if (style) prompt += `- UI/UX Style: ${style}\n`
    prompt += `- Complexity Level: ${complexity}\n`
    if (deployment) prompt += `- Deployment Target: ${deployment}\n`
    prompt += `\n## Deliverables\n`
    prompt += `- Fully functional application\n`
    prompt += `- Clean, maintainable code\n`
    prompt += `- Proper error handling\n`
    prompt += `- Responsive design\n`
  } else {
    prompt = `# ${projectName}\n\n`
    prompt += `## Objective\n${goal}\n\n`
    prompt += `## Architecture\n`
    prompt += `**Platform:** ${platform}\n`
    prompt += `**Stack:** ${stack.join(' | ')}\n`
    if (auth) prompt += `**Auth:** ${auth}\n`
    if (database) prompt += `**Database:** ${database}\n`
    if (style) prompt += `**Design System:** ${style}\n`
    prompt += `**Complexity:** ${complexity}\n`
    if (deployment) prompt += `**Deployment:** ${deployment}\n\n`
    prompt += `## Features\n`
    if (features.length > 0) {
      features.forEach(f => {
        prompt += `- ${f}\n`
      })
    }
    prompt += `\n## Requirements\n`
    prompt += `- Production-grade code quality\n`
    prompt += `- Scalable architecture\n`
    prompt += `- Comprehensive error handling\n`
    prompt += `- Security best practices\n`
    prompt += `- Performance optimization\n`
    prompt += `- Full test coverage\n`
    prompt += `- Documentation\n`
  }

  if (toolTarget === 'cursor') {
    prompt += `\n\n[Generated for Cursor AI - Use best practices and modern patterns]`
  } else if (toolTarget === 'replit') {
    prompt += `\n\n[Generated for Replit - Ensure compatibility with Replit environment]`
  } else if (toolTarget === 'lovable') {
    prompt += `\n\n[Generated for Lovable - Follow Lovable's component patterns]`
  }

  return prompt
}

export function optimizePrompt(original: string, toolTarget: ToolTarget, mode: Mode): string {
  let optimized = original.trim()

  const vagueWords = ['nice', 'good', 'cool', 'awesome', 'maybe', 'probably', 'kind of', 'sort of']
  const vaguePattern = new RegExp(`\\b(${vagueWords.join('|')})\\b`, 'gi')
  
  optimized = optimized.replace(vaguePattern, '')

  if (!optimized.includes('Stack:') && !optimized.includes('Tech Stack') && !optimized.includes('Technology')) {
    optimized = `Tech Stack: [Specify technologies]\n${optimized}`
  }

  if (!optimized.includes('Features:') && !optimized.includes('Requirements:')) {
    optimized = `Features:\n- [List key features]\n\n${optimized}`
  }

  if (mode === 'professional' || mode === 'production') {
    if (!optimized.includes('##') && !optimized.includes('**')) {
      const lines = optimized.split('\n')
      optimized = lines.map((line, idx) => {
        if (idx === 0) return `## ${line}`
        if (line.trim().startsWith('-')) return line
        if (line.includes(':')) {
          const [key, value] = line.split(':')
          return `**${key.trim()}:** ${value.trim()}`
        }
        return line
      }).join('\n')
    }
  }

  if (toolTarget === 'cursor') {
    optimized += `\n\n[Optimized for Cursor AI - Include specific implementation details]`
  } else if (toolTarget === 'replit') {
    optimized += `\n\n[Optimized for Replit - Ensure Replit compatibility]`
  } else if (toolTarget === 'lovable') {
    optimized += `\n\n[Optimized for Lovable - Use Lovable component patterns]`
  }

  return optimized
}
