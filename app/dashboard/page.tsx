import MainLayout from '@/components/MainLayout'
import { getOrCreateUser } from '@/app/actions/users'
import { getPrompts } from '@/app/actions/prompts'
import Link from 'next/link'
import { ArrowRight, TrendingUp, FileText, Clock } from 'lucide-react'
import ScoreBadge from '@/components/ScoreBadge'

export default async function DashboardPage() {
  const defaultUserId = 'default-user'
  const userResult = await getOrCreateUser('user@example.com', 'Default User')
  const userId = userResult.user?.id || defaultUserId

  const promptsResult = await getPrompts(userId)
  const prompts = promptsResult.prompts || []

  const avgScore = prompts.length > 0
    ? Math.round(prompts.reduce((sum, p) => sum + p.score, 0) / prompts.length)
    : 0

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Overview of your prompt engineering activity</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Prompts</span>
              <FileText className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{prompts.length}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Average Score</span>
              <TrendingUp className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{avgScore}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">This Week</span>
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {prompts.filter(p => {
                const weekAgo = new Date()
                weekAgo.setDate(weekAgo.getDate() - 7)
                return new Date(p.createdAt) > weekAgo
              }).length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Versions</span>
              <FileText className="w-5 h-5 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {prompts.reduce((sum, p) => sum + (p.versions?.length || 0), 0)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Prompts</h2>
            <Link
              href="/history"
              className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
            >
              View All
              <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>

          {prompts.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No prompts yet</p>
              <Link
                href="/builder"
                className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Create Your First Prompt
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {prompts.slice(0, 5).map((prompt) => (
                <Link
                  key={prompt.id}
                  href={`/history?prompt=${prompt.id}`}
                  className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{prompt.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{prompt.original.substring(0, 100)}...</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <span>{new Date(prompt.createdAt).toLocaleDateString()}</span>
                        <span className="capitalize">{prompt.toolTarget}</span>
                        <span className="capitalize">{prompt.mode}</span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <ScoreBadge score={prompt.score} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
