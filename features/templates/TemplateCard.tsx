import CopyButton from '@/components/CopyButton'
import { FileText } from 'lucide-react'
import { ToolTarget } from '@/types'

interface TemplateCardProps {
  id: string
  name: string
  description: string
  category: string
  toolTarget: ToolTarget
  content: string
  isSelected?: boolean
  onSelect?: (id: string) => void
}

export default function TemplateCard({
  id,
  name,
  description,
  category,
  toolTarget,
  content,
  isSelected = false,
  onSelect,
}: TemplateCardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border-2 p-6 transition-all cursor-pointer ${
        isSelected
          ? 'border-primary-500 bg-primary-50'
          : 'border-gray-200 hover:border-gray-300'
      }`}
      onClick={() => onSelect?.(id)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-gray-400" />
            {name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{description}</p>
          <div className="flex items-center space-x-2">
            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded capitalize">
              {category}
            </span>
            <span className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded capitalize">
              {toolTarget}
            </span>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 rounded-lg p-3 mb-4 max-h-32 overflow-hidden">
        <pre className="text-xs text-gray-700 font-mono whitespace-pre-wrap line-clamp-4">
          {content.substring(0, 150)}...
        </pre>
      </div>
      <CopyButton text={content} className="w-full justify-center" />
    </div>
  )
}
