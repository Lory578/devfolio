'use client'

import { useEffect, useState } from 'react'
import { Locale, getDictionary } from '@/lib/i18n'

interface Props {
  username: string
  locale: Locale
}

export default function ShareBox({ username, locale }: Props) {
  const dict = getDictionary(locale)
  const [copied, setCopied] = useState(false)
  const [url, setUrl] = useState(`https://devfolio-git.vercel.app/${username}`)

  useEffect(() => {
    setUrl(`${window.location.origin}/${username}`)
  }, [username])

  const handleCopy = () => {
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-10 rounded-md border-2 border-(--line) bg-(--bg-elevated) p-4">
      <p className="section-title mb-2">
        {dict.share.title}
      </p>
      <div className="flex items-center gap-2">
        <code className="flex-1 truncate rounded-md border-2 border-(--line) bg-(--bg) px-3 py-2 text-sm text-(--ink-soft)">
          {url}
        </code>
        <button
          id="onboarding-copy"
          onClick={handleCopy}
          className={`shrink-0 rounded-md border-2 px-4 py-2 text-xs font-bold uppercase tracking-[0.04em] transition-all ${
            copied
              ? 'border-(--line) bg-(--brand-soft) text-(--brand)'
              : 'border-(--line) bg-(--ink) text-(--bg-elevated) hover:border-(--brand) hover:bg-(--brand)'
          }`}
        >
          {copied ? dict.share.copied : dict.share.copy}
        </button>
      </div>
      <p className="mt-2 text-xs text-(--ink-soft)">
        {dict.share.hint}
      </p>
    </div>
  )
}