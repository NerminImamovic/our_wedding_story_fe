'use client';

type Lang = 'bs' | 'en';

export default function LangToggle({
  lang,
  setLang,
}: {
  lang: Lang;
  setLang: (l: Lang) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-gold/25 bg-white/90 backdrop-blur-sm p-0.5 text-xs font-medium shadow-soft">
      {(['bs', 'en'] as const).map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`rounded-full px-3 py-1.5 uppercase tracking-wide transition-all duration-200 ${
            lang === code
              ? 'bg-wedding-gold text-white shadow-gold'
              : 'text-charcoal-soft hover:text-gold-dark'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export type { Lang };
