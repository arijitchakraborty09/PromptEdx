export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidPrompt(prompt: string): boolean {
  return prompt.trim().length >= 10
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}
