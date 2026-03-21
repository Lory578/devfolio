import { notFound, redirect } from 'next/navigation'
import { Metadata } from 'next'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { getUser, getRepos, getLanguages } from '@/lib/github'
import ProfileCard from '@/components/ProfileCard'
import StatsGrid from '@/components/StatsGrid'
import TechStack from '@/components/TechStack'
import ProjectCard from '@/components/ProjectCard'
import ShareBox from '@/components/ShareBox'
import { getDictionary, LOCALE_COOKIE, resolveLocale } from '@/lib/i18n'

interface Props {
  params: Promise<{ username: string }>
}

function normalizeUsername(input: string): string {
  return input.trim().toLowerCase()
}

function isNotFoundError(error: unknown): boolean {
  if (!(error instanceof Error)) return false
  return error.message.includes('GitHub API 404')
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { username } = await params
    const normalizedUsername = normalizeUsername(username)
    if (!normalizedUsername) return { title: 'DevFolio' }

    const user = await getUser(normalizedUsername)
    return {
      title: `${user.name || user.login} — DevFolio`,
      description: user.bio || `Portfolio GitHub de ${user.login}`,
      openGraph: {
        title: `${user.name || user.login} — DevFolio`,
        description: user.bio || `Portfolio GitHub de ${user.login}`,
        images: [user.avatar_url],
      },
    }
  } catch {
    return { title: 'DevFolio' }
  }
}

export default async function PortfolioPage({ params }: Props) {
  const { username } = await params
  const normalizedUsername = normalizeUsername(username)
  const cookieStore = await cookies()
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value)
  const dict = getDictionary(locale)

  if (!normalizedUsername) notFound()
  if (username !== normalizedUsername) redirect(`/${normalizedUsername}`)

  let user, repos, languages

  try {
    ;[user, repos, languages] = await Promise.all([
      getUser(normalizedUsername),
      getRepos(normalizedUsername),
      getLanguages(normalizedUsername),
    ])
  } catch (error) {
    if (isNotFoundError(error)) notFound()
    throw error
  }

  return (
    <main className="page-shell min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="relative mx-auto max-w-6xl">
        <Link href="/" className="mb-6 inline-flex items-center gap-1.5 text-xs text-(--ink-soft) transition-colors hover:text-(--ink)">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {dict.profile.backHome}
        </Link>
        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <section className="soft-card rounded-md p-5 sm:p-8">
            <ProfileCard user={user} />
            <TechStack languages={languages} />
            {repos.length > 0 && (
              <div className="mb-2">
                  <h2 className="section-title mb-3">{dict.profile.projects}</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {repos.map((repo) => (
                      <ProjectCard key={repo.id} repo={repo} locale={locale} />
                  ))}
                </div>
              </div>
            )}
          </section>

          <aside className="space-y-5 lg:sticky lg:top-8">
            <section className="soft-card rounded-md p-5 sm:p-7">
              <p className="section-title mb-4">{dict.profile.quickSummary}</p>
              <StatsGrid user={user} repos={repos} locale={locale} />
            </section>
            <section className="soft-card rounded-md p-5 sm:p-7">
              <ShareBox username={normalizedUsername} locale={locale} />
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}