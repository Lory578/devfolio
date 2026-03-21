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
