'use client'

import { useState, useEffect } from 'react'
import MainLayout from '@/components/MainLayout'
import { getPrompts, deletePrompt } from '@/app/actions/prompts'
import { getOrCreateUser } from '@/app/actions/users'
import ScoreBadge from '@/components/ScoreBadge'
import CopyButton from '@/components/CopyButton'
import { Trash2, Eye, Clock } from 'lucide-react'

export default function HistoryPage() {
  const [prompts, setPrompts] = useState<any[]>([])
  const [selectedPrompt, setSelectedPrompt] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPrompts()
  }, [])

  const loadPrompts = async () => {
    setLoading(true)
    try {
      const userResult = await getOrCreateUser('user@example.com', 'Default User')
      const userId = userResult.user?.id || 'default-user'
      const result = await getPrompts(userId)
      if (result.success) {
        setPrompts(result.prompts || [])
      }
    } catch (error) {
      console.error('Error loading prompts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this prompt?')) {
      await deletePrompt(id)
      loadPrompts()
      if (selectedPrompt?.id === id) {
        setSelectedPrompt(null)
      }
    }
  }

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-600">Loading...</p>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prompt History</h1>
          <p className="text-gray-600">View and manage all your saved prompts</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <h2 className="font-semibold text-gray-900 mb-4">All Prompts ({prompts.length})</h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {prompts.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">No prompts yet</p>
                ) : (
                  prompts.map((prompt) => (
                    <div
                      key={prompt.id}
                      onClick={() => setSelectedPrompt(prompt)}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedPrompt?.id === prompt.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm">{prompt.title}</h3>
                      <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                        {typeof prompt.original === 'string' ? prompt.original.substring(0, 80) : '...'}
                      </p>
                      <div className="flex items-center justify-between">
                        <ScoreBadge score={prompt.score} size="sm" />
                        <span className="text-xs text-gray-500">
                          {new Date(prompt.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedPrompt ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedPrompt.title}</h2>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {new Date(selectedPrompt.createdAt).toLocaleString()}
                      </span>
                      <span className="capitalize">{selectedPrompt.toolTarget}</span>
                      <span className="capitalize">{selectedPrompt.mode}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ScoreBadge score={selectedPrompt.score} />
                    <button
                      onClick={() => handleDelete(selectedPrompt.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Original</h3>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                        {typeof selectedPrompt.original === 'string' 
                          ? selectedPrompt.original 
                          : JSON.stringify(selectedPrompt.original, null, 2)}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Optimized</h3>
                    <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
                      <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                        {selectedPrompt.optimized}
                      </pre>
                    </div>
                    <div className="mt-2">
                      <CopyButton text={selectedPrompt.optimized} />
                    </div>
                  </div>

                  {selectedPrompt.versions && selectedPrompt.versions.length > 1 && (
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Versions ({selectedPrompt.versions.length})
                      </h3>
                      <div className="space-y-3">
                        {selectedPrompt.versions.map((version: any, idx: number) => (
                          <div
                            key={version.id}
                            className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700">
                                Version {version.version}
                              </span>
                              <span className="text-xs text-gray-500">
                                {new Date(version.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <ScoreBadge score={version.score} size="sm" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Select a prompt to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
