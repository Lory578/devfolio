'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { LOCALE_COOKIE, Locale } from '@/lib/i18n'

interface Props {
  currentLocale: Locale
  label: string
}

export default function LanguageSwitcher({ currentLocale, label }: Props) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  function setLocale(nextLocale: Locale) {
    if (nextLocale === currentLocale) return

    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`

    startTransition(() => {
      router.refresh()
    })
  }

  return (
    <div className="flex items-center gap-1.5">
      <span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-md border-2 border-(--line) text-(--ink-soft)">
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m4 0c0 4.418-3.582 8-8 8m13-5h3m-1.5-1.5v3m-7.95 7a17.94 17.94 0 01-3.05-5.5M12 12a17.94 17.94 0 003.05 5.5M12 12a17.94 17.94 0 01-3.05 5.5" />
        </svg>
      </span>
      <span className="text-xs uppercase tracking-[0.04em] text-(--ink-soft)">{label}</span>
      <button
        type="button"
        disabled={pending}
        onClick={() => setLocale('fr')}
        className={`rounded-md border-2 px-2.5 py-1 text-xs font-bold transition ${
          currentLocale === 'fr'
            ? 'border-(--line) bg-(--ink) text-(--bg-elevated)'
            : 'border-(--line) bg-(--bg-elevated) text-(--ink-soft)'
        }`}
      >
        FR
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => setLocale('en')}
        className={`rounded-md border-2 px-2.5 py-1 text-xs font-bold transition ${
          currentLocale === 'en'
            ? 'border-(--line) bg-(--ink) text-(--bg-elevated)'
            : 'border-(--line) bg-(--bg-elevated) text-(--ink-soft)'
        }`}
      >
        EN
      </button>
    </div>
  )
}
