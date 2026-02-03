'use client'

import { useState } from 'react'
import MainLayout from '@/components/MainLayout'
import { generatePrompt } from '@/lib/engines/promptEngine'
import { calculateScore } from '@/lib/engines/scoringEngine'
import { createPrompt } from '@/app/actions/prompts'
import { getOrCreateUser } from '@/app/actions/users'
import ModeSwitch from '@/components/ModeSwitch'
import CopyButton from '@/components/CopyButton'
import ScoreBadge from '@/components/ScoreBadge'
import { ToolTarget, Mode, PromptBuilderData } from '@/types'
import { ArrowRight, Check } from 'lucide-react'

const STACK_OPTIONS = [
  'React', 'Vue', 'Angular', 'Next.js', 'Svelte',
  'Node.js', 'Python', 'Go', 'Rust', 'TypeScript',
  'TailwindCSS', 'Material-UI', 'Bootstrap'
]

const FEATURE_OPTIONS = [
  'User Authentication', 'File Upload', 'Real-time Chat',
  'Payment Integration', 'Search Functionality', 'Analytics',
  'Email Notifications', 'API Integration', 'Dashboard'
]

export default function BuilderPage() {
  const [step, setStep] = useState(1)
  const [mode, setMode] = useState<Mode>('professional')
  const [toolTarget, setToolTarget] = useState<ToolTarget>('generic')
  const [data, setData] = useState<PromptBuilderData>({
    projectName: '',
    goal: '',
    platform: '',
    stack: [],
    features: [],
    auth: '',
    database: '',
    style: '',
    complexity: 'medium',
    deployment: '',
  })
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [score, setScore] = useState<{ score: number; issues: string[]; suggestions: string[] } | null>(null)
  const [saving, setSaving] = useState(false)

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1)
    } else {
      generate()
    }
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const generate = () => {
    const prompt = generatePrompt(data, toolTarget, mode)
    const scoreResult = calculateScore(prompt)
    setGeneratedPrompt(prompt)
    setScore(scoreResult)
    setStep(6)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const userResult = await getOrCreateUser('user@example.com', 'Default User')
      const userId = userResult.user?.id || 'default-user'

      await createPrompt({
        userId,
        title: data.projectName || 'Untitled Prompt',
        original: JSON.stringify(data),
        optimized: generatedPrompt,
        score: score?.score || 0,
        toolTarget,
        mode,
      })
      alert('Prompt saved successfully!')
    } catch (error) {
      console.error('Error saving prompt:', error)
      alert('Failed to save prompt')
    } finally {
      setSaving(false)
    }
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Guided Prompt Builder</h1>
          <p className="text-gray-600">Build structured prompts step by step</p>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  s === step
                    ? 'bg-primary-600 text-white'
                    : s < step
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {s < step ? <Check className="w-5 h-5" /> : s}
              </div>
            ))}
          </div>
          <ModeSwitch mode={mode} onChange={setMode} />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Project Basics</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  value={data.projectName}
                  onChange={(e) => setData({ ...data, projectName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., E-commerce Platform"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Goal
                </label>
                <textarea
                  value={data.goal}
                  onChange={(e) => setData({ ...data, goal: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={4}
                  placeholder="Describe what you want to build..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Platform
                </label>
                <select
                  value={data.platform}
                  onChange={(e) => setData({ ...data, platform: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select platform</option>
                  <option value="web">Web Application</option>
                  <option value="mobile">Mobile App</option>
                  <option value="desktop">Desktop App</option>
                  <option value="api">API/Backend</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Technology Stack</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Technologies
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {STACK_OPTIONS.map((tech) => (
                    <label key={tech} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={data.stack.includes(tech)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setData({ ...data, stack: [...data.stack, tech] })
                          } else {
                            setData({ ...data, stack: data.stack.filter((s) => s !== tech) })
                          }
                        }}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-gray-700">{tech}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Complexity Level
                </label>
                <select
                  value={data.complexity}
                  onChange={(e) => setData({ ...data, complexity: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="simple">Simple</option>
                  <option value="medium">Medium</option>
                  <option value="complex">Complex</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Features & Requirements</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Features
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {FEATURE_OPTIONS.map((feature) => (
                    <label key={feature} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={data.features.includes(feature)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setData({ ...data, features: [...data.features, feature] })
                          } else {
                            setData({ ...data, features: data.features.filter((f) => f !== feature) })
                          }
                        }}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Configuration</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Authentication
                </label>
                <select
                  value={data.auth}
                  onChange={(e) => setData({ ...data, auth: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">No authentication</option>
                  <option value="OAuth">OAuth (Google, GitHub, etc.)</option>
                  <option value="Email/Password">Email/Password</option>
                  <option value="JWT">JWT Tokens</option>
                  <option value="Session-based">Session-based</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Database
                </label>
                <select
                  value={data.database}
                  onChange={(e) => setData({ ...data, database: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">No database</option>
                  <option value="PostgreSQL">PostgreSQL</option>
                  <option value="MySQL">MySQL</option>
                  <option value="MongoDB">MongoDB</option>
                  <option value="SQLite">SQLite</option>
                  <option value="Firebase">Firebase</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Design Style
                </label>
                <select
                  value={data.style}
                  onChange={(e) => setData({ ...data, style: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">No preference</option>
                  <option value="Modern Minimal">Modern Minimal</option>
                  <option value="Material Design">Material Design</option>
                  <option value="Bootstrap">Bootstrap</option>
                  <option value="Custom">Custom Design</option>
                </select>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">Deployment & Target</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deployment Target
                </label>
                <select
                  value={data.deployment}
                  onChange={(e) => setData({ ...data, deployment: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Not specified</option>
                  <option value="Vercel">Vercel</option>
                  <option value="Netlify">Netlify</option>
                  <option value="AWS">AWS</option>
                  <option value="Heroku">Heroku</option>
                  <option value="Self-hosted">Self-hosted</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  AI Tool Target
                </label>
                <select
                  value={toolTarget}
                  onChange={(e) => setToolTarget(e.target.value as ToolTarget)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="generic">Generic</option>
                  <option value="cursor">Cursor</option>
                  <option value="replit">Replit</option>
                  <option value="lovable">Lovable</option>
                </select>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Generated Prompt</h2>
                {score && <ScoreBadge score={score.score} />}
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                  {generatedPrompt}
                </pre>
              </div>
              {score && score.issues.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-900 mb-2">Issues Found:</h3>
                  <ul className="list-disc list-inside text-sm text-yellow-800 space-y-1">
                    {score.issues.map((issue, i) => (
                      <li key={i}>{issue}</li>
                    ))}
                  </ul>
                </div>
              )}
              {score && score.suggestions.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Suggestions:</h3>
                  <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
                    {score.suggestions.map((suggestion, i) => (
                      <li key={i}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex space-x-4">
                <CopyButton text={generatedPrompt} />
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Prompt'}
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            {step < 6 && (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
              >
                {step === 5 ? 'Generate' : 'Next'}
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
