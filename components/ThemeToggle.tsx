'use client'

import { useState } from 'react'

type Theme = 'light' | 'dark'

const THEME_KEY = 'devfolio_theme'

interface Props {
  lightLabel: string
  darkLabel: string
}

function detectTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const saved = window.localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export default function ThemeToggle({ lightLabel, darkLabel }: Props) {
  const [theme, setTheme] = useState<Theme>(() => detectTheme())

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
        <span className="mr-1 inline-block align-middle" aria-hidden="true">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="4" strokeWidth="2" />
            <path strokeWidth="2" strokeLinecap="round" d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
          </svg>
        </span>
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
        <span className="mr-1 inline-block align-middle" aria-hidden="true">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z" />
          </svg>
        </span>
        {darkLabel}
      </button>
    </div>
  )
}
