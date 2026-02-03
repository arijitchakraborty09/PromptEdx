'use client'

import { useState } from 'react'
import MainLayout from '@/components/MainLayout'
import { optimizePrompt } from '@/lib/engines/promptEngine'
import { calculateScore } from '@/lib/engines/scoringEngine'
import { createPrompt } from '@/app/actions/prompts'
import { getOrCreateUser } from '@/app/actions/users'
import ModeSwitch from '@/components/ModeSwitch'
import CopyButton from '@/components/CopyButton'
import ScoreBadge from '@/components/ScoreBadge'
import { ToolTarget, Mode } from '@/types'
import { Sparkles, ArrowRight } from 'lucide-react'

export default function OptimizerPage() {
  const [original, setOriginal] = useState('')
  const [optimized, setOptimized] = useState('')
  const [mode, setMode] = useState<Mode>('professional')
  const [toolTarget, setToolTarget] = useState<ToolTarget>('generic')
  const [originalScore, setOriginalScore] = useState<{ score: number; issues: string[]; suggestions: string[] } | null>(null)
  const [optimizedScore, setOptimizedScore] = useState<{ score: number; issues: string[]; suggestions: string[] } | null>(null)
  const [saving, setSaving] = useState(false)

  const handleOptimize = () => {
    if (!original.trim()) return

    const originalScoreResult = calculateScore(original)
    setOriginalScore(originalScoreResult)

    const optimizedText = optimizePrompt(original, toolTarget, mode)
    setOptimized(optimizedText)

    const optimizedScoreResult = calculateScore(optimizedText)
    setOptimizedScore(optimizedScoreResult)
  }

  const handleSave = async () => {
    if (!optimized) return
    setSaving(true)
    try {
      const userResult = await getOrCreateUser('user@example.com', 'Default User')
      const userId = userResult.user?.id || 'default-user'

      await createPrompt({
        userId,
        title: 'Optimized Prompt',
        original,
        optimized,
        score: optimizedScore?.score || 0,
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
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prompt Optimizer</h1>
          <p className="text-gray-600">Transform messy prompts into structured, high-performance versions</p>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Target Tool:</label>
            <select
              value={toolTarget}
              onChange={(e) => setToolTarget(e.target.value as ToolTarget)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="generic">Generic</option>
              <option value="cursor">Cursor</option>
              <option value="replit">Replit</option>
              <option value="lovable">Lovable</option>
            </select>
          </div>
          <ModeSwitch mode={mode} onChange={setMode} />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Original Prompt</h2>
              {originalScore && <ScoreBadge score={originalScore.score} size="sm" />}
            </div>
            <textarea
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              className="w-full h-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
              placeholder="Paste your messy or unstructured prompt here..."
            />
            {originalScore && originalScore.issues.length > 0 && (
              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-yellow-900 mb-1">Issues:</p>
                <ul className="text-xs text-yellow-800 space-y-1">
                  {originalScore.issues.slice(0, 3).map((issue, i) => (
                    <li key={i}>• {issue}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Optimized Prompt</h2>
              {optimizedScore && <ScoreBadge score={optimizedScore.score} size="sm" />}
            </div>
            <div className="w-full h-64 bg-gray-50 border border-gray-300 rounded-lg p-4 overflow-auto">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                {optimized || 'Optimized prompt will appear here...'}
              </pre>
            </div>
            {optimizedScore && optimizedScore.score > (originalScore?.score || 0) && (
              <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-green-900">
                  Score improved by {optimizedScore.score - (originalScore?.score || 0)} points!
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Comparison</h2>
            {originalScore && optimizedScore && (
              <div className="flex items-center space-x-4">
                <div className="text-sm">
                  <span className="text-gray-600">Before: </span>
                  <span className="font-semibold">{originalScore.score}/100</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
                <div className="text-sm">
                  <span className="text-gray-600">After: </span>
                  <span className="font-semibold text-green-600">{optimizedScore.score}/100</span>
                </div>
              </div>
            )}
          </div>

          {originalScore && optimizedScore && (
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Original Issues</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  {originalScore.issues.map((issue, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Optimized Improvements</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  {optimizedScore.suggestions.map((suggestion, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-center space-x-4 mt-6">
          <button
            onClick={handleOptimize}
            disabled={!original.trim()}
            className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Optimize Prompt
          </button>
          {optimized && (
            <>
              <CopyButton text={optimized} />
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
