import Link from 'next/link'
import ScoreBadge from '@/components/ScoreBadge'
import { formatDate } from '@/utils/format'
import { FileText, Clock } from 'lucide-react'

interface PromptCardProps {
  id: string
  title: string
  original: string
  score: number
  createdAt: Date | string
  toolTarget: string
  mode: string
}

export default function PromptCard({
  id,
  title,
  original,
  score,
  createdAt,
  toolTarget,
  mode,
}: PromptCardProps) {
  return (
    <Link
      href={`/history?prompt=${id}`}
      className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900 flex items-center">
          <FileText className="w-4 h-4 mr-2 text-gray-400" />
          {title}
        </h3>
        <ScoreBadge score={score} size="sm" />
      </div>
      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
        {typeof original === 'string' ? original.substring(0, 100) : '...'}
      </p>
      <div className="flex items-center space-x-4 text-xs text-gray-500">
        <span className="flex items-center">
          <Clock className="w-3 h-3 mr-1" />
          {formatDate(createdAt)}
        </span>
        <span className="capitalize">{toolTarget}</span>
        <span className="capitalize">{mode}</span>
      </div>
    </Link>
  )
}
