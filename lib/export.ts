export function exportPromptAsJSON(prompt: any): string {
  return JSON.stringify(
    {
      title: prompt.title,
      original: prompt.original,
      optimized: prompt.optimized,
      score: prompt.score,
      toolTarget: prompt.toolTarget,
      mode: prompt.mode,
      createdAt: prompt.createdAt,
      versions: prompt.versions?.map((v: any) => ({
        version: v.version,
        optimized: v.optimized,
        score: v.score,
        createdAt: v.createdAt,
      })),
    },
    null,
    2
  )
}

export function exportPromptAsMarkdown(prompt: any): string {
  let markdown = `# ${prompt.title}\n\n`
  markdown += `**Score:** ${prompt.score}/100\n`
  markdown += `**Tool Target:** ${prompt.toolTarget}\n`
  markdown += `**Mode:** ${prompt.mode}\n`
  markdown += `**Created:** ${new Date(prompt.createdAt).toLocaleString()}\n\n`
  markdown += `## Original Prompt\n\n${prompt.original}\n\n`
  markdown += `## Optimized Prompt\n\n${prompt.optimized}\n\n`

  if (prompt.versions && prompt.versions.length > 1) {
    markdown += `## Version History\n\n`
    prompt.versions.forEach((v: any, idx: number) => {
      markdown += `### Version ${v.version}\n\n`
      markdown += `**Score:** ${v.score}/100\n`
      markdown += `**Created:** ${new Date(v.createdAt).toLocaleString()}\n\n`
    })
  }

  return markdown
}

export function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
