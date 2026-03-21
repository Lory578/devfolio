'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const THEME_KEY = 'devfolio_theme'

interface Props {
  lightLabel: string
  darkLabel: string
}

function detectTheme(): Theme {
  const saved = window.localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export default function ThemeToggle({ lightLabel, darkLabel }: Props) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const initial = detectTheme()
    setTheme(initial)
    applyTheme(initial)
  }, [])

  function updateTheme(nextTheme: Theme) {
    setTheme(nextTheme)
    window.localStorage.setItem(THEME_KEY, nextTheme)
    applyTheme(nextTheme)
  }

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => updateTheme('light')}
        className={`rounded-md border-2 px-2.5 py-1 text-xs font-bold transition ${
          theme === 'light'
            ? 'border-(--line) bg-(--ink) text-(--bg-elevated)'
            : 'border-(--line) bg-(--bg-elevated) text-(--ink-soft)'
        }`}
      >
        {lightLabel}
      </button>
      <button
        type="button"
        onClick={() => updateTheme('dark')}
        className={`rounded-md border-2 px-2.5 py-1 text-xs font-bold transition ${
          theme === 'dark'
            ? 'border-(--line) bg-(--ink) text-(--bg-elevated)'
            : 'border-(--line) bg-(--bg-elevated) text-(--ink-soft)'
        }`}
      >
        {darkLabel}
      </button>
    </div>
  )
}
