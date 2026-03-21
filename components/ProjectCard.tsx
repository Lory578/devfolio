import { GitHubRepo } from '@/types/github'
import { Locale } from '@/lib/i18n'

const LANG_DOTS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  PHP: '#4F5D95',
  Dart: '#00B4AB',
  Go: '#00ADD8',
  Rust: '#dea584',
  Java: '#b07219',
  'C#': '#178600',
  Ruby: '#701516',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
}

interface Props {
  repo: GitHubRepo
  locale: Locale
}

export default function ProjectCard({ repo, locale }: Props) {
  const dateLocale = locale === 'en' ? 'en-US' : 'fr-FR'
  const updatedAt = new Date(repo.updated_at).toLocaleDateString(dateLocale, {
    month: 'short',
    year: 'numeric',
  })

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-md border-2 border-(--line) bg-(--bg-elevated) p-4 transition-all hover:-translate-y-0.5 hover:border-(--brand)"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="truncate text-sm font-semibold text-(--ink) transition-colors group-hover:text-(--brand)">
          {repo.name}
        </h3>
        <svg
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-(--ink-soft)/55 transition-colors group-hover:text-(--brand)"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </div>

      {repo.description && (
        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-(--ink-soft)">
          {repo.description}
        </p>
      )}

      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {repo.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="rounded-md border-2 border-(--line) bg-(--brand-soft) px-2 py-0.5 text-xs font-semibold text-(--brand)"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {repo.language && (
            <span className="flex items-center gap-1 text-xs text-(--ink-soft)">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: LANG_DOTS[repo.language] || '#8e8e8e',
                }}
              />
              {repo.language}
            </span>
          )}
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1 text-xs text-(--ink-soft)">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {repo.stargazers_count}
            </span>
          )}
          {repo.forks_count > 0 && (
            <span className="flex items-center gap-1 text-xs text-(--ink-soft)">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 16 16">
                <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878z" />
              </svg>
              {repo.forks_count}
            </span>
          )}
        </div>
        <span className="text-xs text-(--ink-soft)/65">{updatedAt}</span>
      </div>
    </a>
  )
}