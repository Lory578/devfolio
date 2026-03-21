'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getDictionary, readLocaleFromDocument } from '@/lib/i18n'

function normalizeUsername(input: string): string {
  return input
    .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
    .replace(/^@+/, '')
    .replace(/\/+$/, '')
    .split('/')[0]
    .trim()
    .toLowerCase()
}

const suggestions = ['torvalds', 'gaearon', 'yyx990803', 'vercel']

export default function NotFound() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [mounted, setMounted] = useState(false)
  const [locale, setLocale] = useState<'fr' | 'en'>('fr')

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLocale(readLocaleFromDocument())
      setMounted(true)
    }, 0)

    return () => window.clearTimeout(timer)
  }, [])

  const dict = useMemo(() => getDictionary(locale), [locale])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalized = normalizeUsername(username)
    if (!normalized) return
    router.push(`/${normalized}`)
  }

  if (!mounted) return null

  return (
    <main className="page-shell min-h-screen px-4 py-10 sm:px-6 sm:py-14">
      <div className="relative mx-auto flex min-h-[80vh] w-full max-w-4xl items-center justify-center">
        <section className="soft-card w-full rounded-md p-6 sm:p-10">
          <p className="section-title mb-4 inline-flex rounded-md border-2 border-(--line) bg-(--bg-elevated) px-3 py-1">
            {dict.notFound.badge}
          </p>

          <h1 className="display-title text-4xl uppercase leading-[0.95] text-(--ink) sm:text-6xl">
            {dict.notFound.title}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-(--ink-soft) sm:text-base">
            {dict.notFound.description}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label className="flex flex-1 items-center rounded-md border-2 border-(--line) bg-(--bg-elevated) px-4 focus-within:border-(--brand)">
              <span className="mr-2 text-sm text-(--ink-soft)">github.com/</span>
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder={dict.notFound.placeholder}
                autoFocus
                className="w-full bg-transparent py-3 text-sm text-(--ink) outline-none placeholder:text-(--ink-soft)/70"
              />
            </label>
            <button
              type="submit"
              className="rounded-md border-2 border-(--line) bg-(--ink) px-5 py-3 text-sm font-extrabold uppercase tracking-[0.05em] text-(--bg-elevated) transition hover:-translate-y-0.5 hover:bg-(--brand)"
            >
              {dict.notFound.search}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            {suggestions.map((name) => (
              <Link
                key={name}
                href={`/${name}`}
                className="rounded-md border-2 border-(--line) bg-(--bg-elevated) px-3 py-1 text-xs text-(--ink-soft) transition hover:border-(--brand) hover:text-(--ink)"
              >
                {name}
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            <Link
              href="/"
              className="rounded-md border-2 border-(--line) bg-(--bg-elevated) px-4 py-2 font-semibold text-(--ink-soft) transition hover:border-(--brand) hover:text-(--ink)"
            >
              {dict.notFound.backHome}
            </Link>
            <span className="ink-note rounded-md px-3 py-1 text-xs text-(--ink)">{dict.notFound.tip}</span>
          </div>
        </section>
      </div>
    </main>
  )
}