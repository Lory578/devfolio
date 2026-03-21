import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getDictionary, LOCALE_COOKIE, resolveLocale } from '@/lib/i18n'

function normalizeUsername(input: string): string {
  return input
    .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
    .replace(/^@+/, '')
    .replace(/\/+$/, '')
    .split('/')[0]
    .trim()
    .toLowerCase()
}

export default async function Home() {
  const cookieStore = await cookies()
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value)
  const dict = getDictionary(locale)

  async function handleSearch(formData: FormData) {
    'use server'
    const raw = formData.get('username')?.toString() ?? ''
    const username = normalizeUsername(raw)
    if (username) redirect(`/${username}`)
  }

  return (
    <main className="page-shell min-h-screen px-4 py-10 sm:px-6 sm:py-14">
      <div className="relative mx-auto w-full max-w-6xl">
        <div className="float-in grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="soft-card rounded-md p-7 sm:p-10 lg:p-12">
            <p className="section-title mb-5">{dict.home.workshop}</p>
            <h1 className="display-title max-w-2xl text-5xl uppercase leading-[0.94] text-(--ink) sm:text-7xl">
              {dict.home.titleA}
              <br />
              {dict.home.titleB}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-(--ink-soft) sm:text-lg">
              {dict.home.description}
            </p>

            <form action={handleSearch} className="mt-8">
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="flex flex-1 items-center rounded-md border-2 border-(--line) bg-(--bg-elevated) px-4 focus-within:border-(--brand) transition-colors">
                  <span className="mr-2 text-sm text-(--ink-soft)">github.com/</span>
                  <input
                    id="onboarding-username"
                    type="text"
                    name="username"
                    placeholder={dict.home.placeholder}
                    autoFocus
                    required
                    className="w-full bg-transparent py-3.5 text-sm text-(--ink) outline-none placeholder:text-(--ink-soft)/70"
                  />
                </div>
                <button
                  id="onboarding-generate"
                  type="submit"
                  className="rounded-md border-2 border-(--line) bg-(--ink) px-6 py-3.5 text-sm font-extrabold uppercase tracking-[0.05em] text-(--bg-elevated) transition hover:-translate-y-0.5 hover:bg-(--brand)"
                >
                  {dict.home.submit}
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap gap-2">
              {['torvalds', 'gaearon', 'yyx990803', 'sindresorhus'].map((name) => (
                <a
                  key={name}
                  href={`/${name}`}
                  className="rounded-md border-2 border-(--line) bg-(--bg-elevated) px-3 py-1 text-xs text-(--ink-soft) transition hover:border-(--brand) hover:text-(--ink)"
                >
                  {name}
                </a>
              ))}
            </div>
          </section>

          <aside className="flex flex-col gap-4">
            <div className="ink-note rounded-md p-4 text-sm text-(--ink)">
              {dict.home.tip}
            </div>
            <section className="soft-card rounded-md p-6 sm:p-8">
              <p className="section-title mb-4">{dict.home.recruiterTitle}</p>
              <div className="space-y-4 text-sm text-(--ink-soft)">
                <p><span className="font-semibold text-(--ink)">01</span> {dict.home.bullet1}</p>
                <p><span className="font-semibold text-(--ink)">02</span> {dict.home.bullet2}</p>
                <p><span className="font-semibold text-(--ink)">03</span> {dict.home.bullet3}</p>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}