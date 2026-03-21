import { GitHubUser, GitHubRepo } from '@/types/github'
import { Locale, getDictionary } from '@/lib/i18n'

interface Props {
  user: GitHubUser
  repos: GitHubRepo[]
  locale: Locale
}

export default function StatsGrid({ user, repos, locale }: Props) {
  const dict = getDictionary(locale)
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0)
  const joinYear = new Date(user.created_at).getFullYear()
  const yearsOnGitHub = new Date().getFullYear() - joinYear

  const stats = [
    { label: dict.stats.publicRepos, value: user.public_repos },
    { label: dict.stats.stars, value: totalStars },
    { label: dict.stats.followers, value: user.followers },
    { label: dict.stats.years, value: yearsOnGitHub || dict.stats.lessThanOne },
  ]

  return (
    <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-md border-2 border-(--line) bg-(--bg-elevated) p-3 text-center"
        >
          <div className="text-2xl font-semibold text-(--ink)">
            {stat.value}
          </div>
          <div className="mt-0.5 text-xs leading-tight text-(--ink-soft)">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  )
}