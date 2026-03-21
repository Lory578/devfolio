import { getDictionary } from '@/lib/i18n'

interface Props {
  labels: ReturnType<typeof getDictionary>['footer']
}

export default function Footer({ labels }: Props) {
  const year = new Date().getFullYear()

  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-(--line) bg-(--bg-elevated) px-4 py-3 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-(--ink-soft)">
          &copy; {year} DevFolio · 
          {labels.tagline}
        </p>
        <div className="flex items-center gap-2">
          <a
            href="https://lory-doamba-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border-2 border-(--line) bg-(--bg-elevated) px-3 py-1.5 text-xs font-bold uppercase tracking-[0.05em] text-(--ink-soft) transition hover:border-(--brand) hover:text-(--ink)"
          >
            {labels.authorCta}
          </a>
        </div>
      </div>
    </footer>
  )
}
