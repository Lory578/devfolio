import LanguageSwitcher from '@/components/LanguageSwitcher'
import ThemeToggle from '@/components/ThemeToggle'
import { Locale, getDictionary } from '@/lib/i18n'

interface Props {
  locale: Locale
  labels: ReturnType<typeof getDictionary>['footer']
}

export default function TopControls({ locale, labels }: Props) {
  return (
    <div className="fixed left-4 top-4 z-50 sm:left-6 sm:top-6">
      <div className="flex items-center gap-2 rounded-md border-2 border-(--line) bg-(--bg-elevated) p-2 shadow-[6px_6px_0_0_rgba(17,17,17,0.85)]">
        <LanguageSwitcher currentLocale={locale} label={labels.languageLabel} />
        <ThemeToggle lightLabel={labels.themeLight} darkLabel={labels.themeDark} />
      </div>
    </div>
  )
}
