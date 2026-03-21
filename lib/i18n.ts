export const LOCALE_COOKIE = 'devfolio_locale'

export type Locale = 'fr' | 'en'

export function resolveLocale(value: string | null | undefined): Locale {
  return value === 'en' ? 'en' : 'fr'
}

export function readLocaleFromDocument(): Locale {
  if (typeof document === 'undefined') return 'fr'

  const match = document.cookie
    .split('; ')
    .find((entry) => entry.startsWith(`${LOCALE_COOKIE}=`))

  return resolveLocale(match?.split('=')[1])
}

const dictionaries = {
  fr: {
    footer: {
      tagline: 'Transforme ton GitHub en portfolio.',
      languageLabel: 'Langue',
      themeLight: 'Jour',
      themeDark: 'Nuit',
      authorCta: 'Miss EasyTech',
    },
    home: {
      workshop: 'Atelier portfolio',
      titleA: 'Fais parler',
      titleB: 'ton GitHub.',
      description:
        'DevFolio transforme un simple pseudo en page claire, elegante et partageable. Pas de blabla, juste ce qu\'il faut pour convaincre vite.',
      placeholder: 'ton-username',
      submit: 'Generer mon portfolio',
      tip: 'Tip: colle aussi un lien complet comme https://github.com/username',
      recruiterTitle: 'Ce que voient les recruteurs',
      bullet1: 'Projets recents et stack dominante',
      bullet2: 'Niveau d\'activite et signaux de confiance',
      bullet3: 'Lien propre pour CV, LinkedIn et candidatures',
    },
    profile: {
      backHome: 'DevFolio',
      projects: 'Projets',
      quickSummary: 'Resume express',
    },
    share: {
      title: 'Ton lien portfolio',
      copy: 'Copier',
      copied: 'Copie !',
      hint: 'Mets ce lien dans ton CV, LinkedIn, ou ta signature email.',
    },
    stats: {
      publicRepos: 'Repos publics',
      stars: 'Stars recues',
      followers: 'Followers',
      years: 'Ans sur GitHub',
      lessThanOne: '< 1',
    },
    onboarding: {
      step1: 'Etape 1: saisis ton username GitHub ici.',
      step2: 'Etape 2: clique sur Generer mon portfolio.',
      step3: 'Etape 3: copie ton lien portfolio ici.',
      confirmTitle: 'Tu as fini de copier le lien ?',
      confirmBody: 'Clique sur OK pour fermer le guide.',
      ok: 'OK',
      close: 'Fermer le guide',
    },
    notFound: {
      badge: 'Erreur 404',
      title: 'Profil GitHub introuvable',
      description:
        'Le pseudo saisi n\'a pas ete trouve. Verifie l\'orthographe ou lance une nouvelle recherche ci-dessous.',
      search: 'Rechercher',
      backHome: 'Retour a l\'accueil',
      tip: 'Astuce: colle un lien GitHub complet, il sera nettoye automatiquement.',
      placeholder: 'ton-username',
    },
  },
  en: {
    footer: {
      tagline: 'Turn your GitHub into a portfolio.',
      languageLabel: 'Language',
      themeLight: 'Day',
      themeDark: 'Night',
      authorCta: 'Miss EasyTech',
    },
    home: {
      workshop: 'Portfolio studio',
      titleA: 'Make your',
      titleB: 'GitHub speak.',
      description:
        'DevFolio turns a simple username into a clear, elegant and shareable page. No fluff, just what you need to convince fast.',
      placeholder: 'your-username',
      submit: 'Generate my portfolio',
      tip: 'Tip: you can also paste a full link like https://github.com/username',
      recruiterTitle: 'What recruiters see',
      bullet1: 'Recent projects and dominant stack',
      bullet2: 'Activity level and trust signals',
      bullet3: 'Clean link for CV, LinkedIn and applications',
    },
    profile: {
      backHome: 'DevFolio',
      projects: 'Projects',
      quickSummary: 'Quick summary',
    },
    share: {
      title: 'Your portfolio link',
      copy: 'Copy',
      copied: 'Copied!',
      hint: 'Put this link in your resume, LinkedIn, or email signature.',
    },
    stats: {
      publicRepos: 'Public repos',
      stars: 'Stars earned',
      followers: 'Followers',
      years: 'Years on GitHub',
      lessThanOne: '< 1',
    },
    onboarding: {
      step1: 'Step 1: enter your GitHub username here.',
      step2: 'Step 2: click Generate my portfolio.',
      step3: 'Step 3: copy your portfolio link here.',
      confirmTitle: 'Done copying your link?',
      confirmBody: 'Click OK to close the guide.',
      ok: 'OK',
      close: 'Close guide',
    },
    notFound: {
      badge: 'Error 404',
      title: 'GitHub profile not found',
      description:
        'The username was not found. Check spelling or run a new search below.',
      search: 'Search',
      backHome: 'Back to home',
      tip: 'Tip: paste a full GitHub link, it will be normalized automatically.',
      placeholder: 'your-username',
    },
  },
} as const

export function getDictionary(locale: Locale) {
  return dictionaries[locale]
}
