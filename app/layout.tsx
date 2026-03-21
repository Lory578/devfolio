import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { Archivo_Black, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Footer from '@/components/Footer'
import OnboardingGuide from '@/components/OnboardingGuide'
import TopControls from '@/components/TopControls'
import { getDictionary, LOCALE_COOKIE, resolveLocale } from '@/lib/i18n'

const body = Space_Grotesk({ subsets: ['latin'], variable: '--font-body' })
const display = Archivo_Black({ subsets: ['latin'], variable: '--font-display', weight: '400' })

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'DevFolio — Génère ton portfolio GitHub',
  description: 'Entre ton username GitHub et génère un portfolio professionnel en un clic.',
  icons: {
    icon: '/devfolio-icon-512.png',
    apple: '/devfolio-icon-192.png',
  },
  openGraph: {
    images: ['/devfolio-icon-512.png'],
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()
  const locale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value)
  const dict = getDictionary(locale)

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${body.variable} ${display.variable} ${body.className}`}>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var saved=localStorage.getItem('devfolio_theme');var system=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var theme=(saved==='dark'||saved==='light')?saved:system;document.documentElement.classList.toggle('dark',theme==='dark');}catch(e){}})();",
          }}
        />
        <TopControls locale={locale} labels={dict.footer} />
        <div className="min-h-screen pb-20 pt-16 sm:pt-20">
          {children}
          <Footer labels={dict.footer} />
        </div>
        <OnboardingGuide labels={dict.onboarding} />
      </body>
    </html>
  )
}