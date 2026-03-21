import { GitHubUser, GitHubRepo } from '@/types/github'

const BASE_URL = 'https://api.github.com'

class GitHubApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message)
    this.name = 'GitHubApiError'
  }
}

const headers: HeadersInit = {
  Accept: 'application/vnd.github.v3+json',
  ...(process.env.GITHUB_TOKEN && {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
  }),
}

async function parseGithubError(res: Response): Promise<GitHubApiError> {
  let detail = ''
  try {
    const data = (await res.json()) as { message?: string }
    detail = data.message ? `: ${data.message}` : ''
  } catch {
    // Ignore parsing issues and fallback to status-based message.
  }
  return new GitHubApiError(`GitHub API ${res.status}${detail}`, res.status)
}

export async function getUser(username: string): Promise<GitHubUser> {
  const res = await fetch(`${BASE_URL}/users/${username}`, {
    headers,
    next: { revalidate: 3600 },
  })

  if (!res.ok) throw await parseGithubError(res)

  return res.json()
}

export async function getRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=stars&per_page=20&type=owner`,
    { headers, next: { revalidate: 3600 } }
  )

  if (!res.ok) throw await parseGithubError(res)

  const repos: GitHubRepo[] = await res.json()
  return repos.filter((r) => !r.fork).slice(0, 6)
}

export async function getLanguages(username: string): Promise<string[]> {
  const repos = await getRepos(username)
  const langCount: Record<string, number> = {}

  await Promise.all(
    repos.slice(0, 10).map(async (repo) => {
      try {
        const res = await fetch(
          `${BASE_URL}/repos/${username}/${repo.name}/languages`,
          { headers, next: { revalidate: 3600 } }
        )
        if (!res.ok) return
        const langs: Record<string, number> = await res.json()
        Object.entries(langs).forEach(([lang, bytes]) => {
          langCount[lang] = (langCount[lang] || 0) + bytes
        })
      } catch {
        // skip failed requests
      }
    })
  )

  return Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name]) => name)
}

export async function getContributions(username: string): Promise<number[]> {
  // GitHub n'expose pas les contributions via REST API publique
  // On simule avec le nombre de repos mis à jour par mois
  const repos = await getRepos(username)
  const months = Array(12).fill(0)

  repos.forEach((repo) => {
    const month = new Date(repo.updated_at).getMonth()
    months[month] += repo.stargazers_count + 1
  })

  return months
}