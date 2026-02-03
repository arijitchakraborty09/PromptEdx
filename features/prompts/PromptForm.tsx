'use client'

import { useState } from 'react'
import Input from '@/components/Input'
import Textarea from '@/components/Textarea'
import Select from '@/components/Select'
import Button from '@/components/Button'
import { ToolTarget, Mode } from '@/types'

interface PromptFormProps {
  onSubmit: (data: {
    title: string
    original: string
    toolTarget: ToolTarget
    mode: Mode
  }) => void
  initialData?: {
    title: string
    original: string
    toolTarget: ToolTarget
    mode: Mode
  }
  loading?: boolean
}

export default function PromptForm({
  onSubmit,
  initialData,
  loading = false,
}: PromptFormProps) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [original, setOriginal] = useState(initialData?.original || '')
  const [toolTarget, setToolTarget] = useState<ToolTarget>(
    initialData?.toolTarget || 'generic'
  )
  const [mode, setMode] = useState<Mode>(initialData?.mode || 'professional')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ title, original, toolTarget, mode })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Prompt Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a title for this prompt"
        required
      />
      <Textarea
        label="Original Prompt"
        value={original}
        onChange={(e) => setOriginal(e.target.value)}
        placeholder="Enter your prompt here..."
        rows={8}
        required
      />
      <div className="grid md:grid-cols-2 gap-4">
        <Select
          label="Tool Target"
          value={toolTarget}
          onChange={(e) => setToolTarget(e.target.value as ToolTarget)}
        >
          <option value="generic">Generic</option>
          <option value="cursor">Cursor</option>
          <option value="replit">Replit</option>
          <option value="lovable">Lovable</option>
        </Select>
        <Select
          label="Mode"
          value={mode}
          onChange={(e) => setMode(e.target.value as Mode)}
        >
          <option value="beginner">Beginner</option>
          <option value="professional">Professional</option>
          <option value="production">Production</option>
        </Select>
      </div>
      <Button type="submit" disabled={loading || !title || !original}>
        {loading ? 'Processing...' : 'Optimize Prompt'}
      </Button>
    </form>
  )
}
