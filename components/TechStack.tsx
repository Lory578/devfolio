const LANG_COLORS: Record<string, string> = {
  TypeScript: 'bg-blue-50 text-blue-700 border-blue-100',
  JavaScript: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  Python: 'bg-green-50 text-green-700 border-green-100',
  PHP: 'bg-purple-50 text-purple-700 border-purple-100',
  Dart: 'bg-sky-50 text-sky-700 border-sky-100',
  Go: 'bg-cyan-50 text-cyan-700 border-cyan-100',
  Rust: 'bg-orange-50 text-orange-700 border-orange-100',
  Java: 'bg-red-50 text-red-700 border-red-100',
  'C#': 'bg-violet-50 text-violet-700 border-violet-100',
  'C++': 'bg-pink-50 text-pink-700 border-pink-100',
  Ruby: 'bg-rose-50 text-rose-700 border-rose-100',
  Swift: 'bg-orange-50 text-orange-700 border-orange-100',
  Kotlin: 'bg-indigo-50 text-indigo-700 border-indigo-100',
  HTML: 'bg-orange-50 text-orange-700 border-orange-100',
  CSS: 'bg-blue-50 text-blue-700 border-blue-100',
  Shell: 'bg-stone-100 text-stone-700 border-stone-400',
}

const DEFAULT_COLOR = 'bg-stone-100 text-stone-700 border-stone-400'

export default function TechStack({ languages }: { languages: string[] }) {
  if (!languages.length) return null

  return (
    <div className="mb-8">
      <h2 className="section-title mb-3">
        Stack
      </h2>
      <div className="flex flex-wrap gap-2">
        {languages.map((lang) => (
          <span
            key={lang}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
              LANG_COLORS[lang] || DEFAULT_COLOR
            }`}
          >
            {lang}
          </span>
        ))}
      </div>
    </div>
  )
}