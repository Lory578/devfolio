import Image from 'next/image'
import { GitHubUser } from '@/types/github'

export default function ProfileCard({ user }: { user: GitHubUser }) {
  return (
    <div className="mb-8 flex items-start gap-5">
      <Image
        src={user.avatar_url}
        alt={user.login}
        width={80}
        height={80}
        className="rounded-md border-2 border-(--line)"
      />
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl font-semibold text-(--ink) sm:text-3xl">
          {user.name || user.login}
        </h1>
        <p className="mt-0.5 text-sm text-(--ink-soft)">@{user.login}</p>

        {user.bio && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-(--ink)/85">
            {user.bio}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2.5">
          {user.location && (
            <span className="flex items-center gap-1 rounded-md border-2 border-(--line) bg-(--bg-elevated) px-2.5 py-1 text-xs text-(--ink-soft)">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {user.location}
            </span>
          )}
          {user.blog && (
            <a
              href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-md border-2 border-(--line) bg-(--bg-elevated) px-2.5 py-1 text-xs text-(--brand) transition hover:border-(--brand)"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {user.blog.replace(/^https?:\/\//, '')}
            </a>
          )}
          {user.twitter_username && (
            <a
              href={`https://twitter.com/${user.twitter_username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border-2 border-(--line) bg-(--bg-elevated) px-2.5 py-1 text-xs text-(--brand) transition hover:border-(--brand)"
            >
              @{user.twitter_username}
            </a>
          )}
        </div>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden rounded-md border-2 border-(--line) bg-(--bg-elevated) px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.05em] text-(--ink-soft) transition-colors hover:border-(--brand) hover:text-(--ink) sm:inline-flex"
      >
        GitHub →
      </a>
    </div>
  )
}