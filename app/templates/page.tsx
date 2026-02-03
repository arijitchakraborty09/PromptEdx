'use client'

import { useState, useEffect } from 'react'
import MainLayout from '@/components/MainLayout'
import { defaultTemplates, getTemplatesByCategory, getTemplatesByTool } from '@/lib/engines/templateEngine'
import { getTemplates, incrementTemplateUsage } from '@/app/actions/templates'
import CopyButton from '@/components/CopyButton'
import { ToolTarget } from '@/types'
import { FileText, Search, Copy } from 'lucide-react'

export default function TemplatesPage() {
  const [templates, setTemplates] = useState(defaultTemplates)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedTool, setSelectedTool] = useState<ToolTarget | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  useEffect(() => {
    loadTemplates()
  }, [])

  const loadTemplates = async () => {
    const result = await getTemplates()
    if (result.success && result.templates.length > 0) {
      setTemplates(result.templates.map(t => ({
        id: t.id,
        name: t.name,
        description: t.description,
        category: t.category,
        toolTarget: t.toolTarget as ToolTarget,
        content: t.content,
      })))
    }
  }

  const filteredTemplates = templates.filter(t => {
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory
    const matchesTool = selectedTool === 'all' || t.toolTarget === selectedTool || t.toolTarget === 'generic'
    const matchesSearch = searchQuery === '' || 
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesTool && matchesSearch
  })

  const handleUseTemplate = async (templateId: string) => {
    await incrementTemplateUsage(templateId)
    setSelectedTemplate(templateId)
  }

  const categories = ['all', 'web', 'ai', 'backend']

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prompt Templates</h1>
          <p className="text-gray-600">Pre-built templates for common use cases</p>
        </div>

        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mr-2">Category:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mr-2">Tool:</label>
              <select
                value={selectedTool}
                onChange={(e) => setSelectedTool(e.target.value as ToolTarget | 'all')}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Tools</option>
                <option value="cursor">Cursor</option>
                <option value="replit">Replit</option>
                <option value="lovable">Lovable</option>
                <option value="generic">Generic</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className={`bg-white rounded-xl shadow-sm border-2 p-6 transition-all cursor-pointer ${
                selectedTemplate === template.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleUseTemplate(template.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{template.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded capitalize">
                      {template.category}
                    </span>
                    <span className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded capitalize">
                      {template.toolTarget}
                    </span>
                  </div>
                </div>
                <FileText className="w-5 h-5 text-gray-400" />
              </div>
              <div className="bg-gray-50 rounded-lg p-3 mb-4 max-h-32 overflow-hidden">
                <pre className="text-xs text-gray-700 font-mono whitespace-pre-wrap line-clamp-4">
                  {template.content.substring(0, 150)}...
                </pre>
              </div>
              <CopyButton
                text={template.content}
                className="w-full justify-center"
              />
            </div>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No templates found matching your criteria</p>
          </div>
        )}

        {selectedTemplate && (
          <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {templates.find(t => t.id === selectedTemplate)?.name}
            </h2>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                {templates.find(t => t.id === selectedTemplate)?.content}
              </pre>
            </div>
            <div className="mt-4">
              <CopyButton
                text={templates.find(t => t.id === selectedTemplate)?.content || ''}
                className="w-full justify-center"
              />
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
