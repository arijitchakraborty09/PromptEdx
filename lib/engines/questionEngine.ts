import { ClarifyingQuestion } from '@/types'

export function generateQuestions(prompt: string): ClarifyingQuestion[] {
  const questions: ClarifyingQuestion[] = []

  if (!/stack|technology|tech|framework/i.test(prompt)) {
    questions.push({
      id: 'stack',
      question: 'What technology stack would you like to use?',
      field: 'stack',
      options: ['React + Node.js', 'Vue + Python', 'Next.js + TypeScript', 'Angular + .NET', 'Other'],
    })
  }

  if (!/feature|functionality|requirement/i.test(prompt)) {
    questions.push({
      id: 'features',
      question: 'What are the main features you need?',
      field: 'features',
    })
  }

  if (!/auth|authentication|login|user/i.test(prompt)) {
    questions.push({
      id: 'auth',
      question: 'Do you need user authentication?',
      field: 'auth',
      options: ['Yes - OAuth', 'Yes - Email/Password', 'Yes - JWT', 'No authentication needed'],
    })
  }

  if (!/database|db|storage|data/i.test(prompt)) {
    questions.push({
      id: 'database',
      question: 'What database do you prefer?',
      field: 'database',
      options: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Firebase', 'No database'],
    })
  }

  if (!/style|design|ui|ux|theme/i.test(prompt)) {
    questions.push({
      id: 'style',
      question: 'What design style do you prefer?',
      field: 'style',
      options: ['Modern Minimal', 'Material Design', 'Bootstrap', 'Custom', 'No preference'],
    })
  }

  if (!/deploy|hosting|server|production/i.test(prompt)) {
    questions.push({
      id: 'deployment',
      question: 'Where will you deploy this?',
      field: 'deployment',
      options: ['Vercel', 'Netlify', 'AWS', 'Heroku', 'Self-hosted', 'Not sure'],
    })
  }

  if (questions.length === 0) {
    questions.push({
      id: 'complexity',
      question: 'What is the complexity level?',
      field: 'complexity',
      options: ['Simple', 'Medium', 'Complex', 'Enterprise'],
    })
  }

  return questions
}
