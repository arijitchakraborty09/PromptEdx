export interface AnalyticsData {
  totalPrompts: number
  averageScore: number
  promptsThisWeek: number
  totalVersions: number
  scoreDistribution: {
    excellent: number
    good: number
    fair: number
    poor: number
  }
}

export function calculateAnalytics(prompts: any[]): AnalyticsData {
  const totalPrompts = prompts.length

  const averageScore =
    totalPrompts > 0
      ? Math.round(
          prompts.reduce((sum, p) => sum + p.score, 0) / totalPrompts
        )
      : 0

  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const promptsThisWeek = prompts.filter(
    (p) => new Date(p.createdAt) > weekAgo
  ).length

  const totalVersions = prompts.reduce(
    (sum, p) => sum + (p.versions?.length || 0),
    0
  )

  const scoreDistribution = {
    excellent: prompts.filter((p) => p.score >= 80).length,
    good: prompts.filter((p) => p.score >= 60 && p.score < 80).length,
    fair: prompts.filter((p) => p.score >= 40 && p.score < 60).length,
    poor: prompts.filter((p) => p.score < 40).length,
  }

  return {
    totalPrompts,
    averageScore,
    promptsThisWeek,
    totalVersions,
    scoreDistribution,
  }
}
