'use client'

import { Mode } from '@/types'

interface ModeSwitchProps {
  mode: Mode
  onChange: (mode: Mode) => void
}

export default function ModeSwitch({ mode, onChange }: ModeSwitchProps) {
  const modes: { value: Mode; label: string }[] = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'professional', label: 'Professional' },
    { value: 'production', label: 'Production' },
  ]

  return (
    <div className="flex space-x-2 bg-gray-100 rounded-lg p-1">
      {modes.map((m) => (
        <button
          key={m.value}
          onClick={() => onChange(m.value)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === m.value
              ? 'bg-white text-primary-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  )
}
