import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { uk, type Dict } from './uk';
import { en } from './en';
// Щоб додати польську: створіть pl.ts (тип Dict) і допишіть сюди.
export const dicts = { uk, en } satisfies Record<string, Dict>;
export type Lang = keyof typeof dicts;
const Ctx = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>(null!);
export const useLang = () => useContext(Ctx);
const read = (): Lang => {
  try { const v = localStorage.getItem('lang'); if (v === 'uk' || v === 'en') return v; } catch { /* private mode */ }
  return 'uk';
};
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(read);
  const t = dicts[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.description);
    try { localStorage.setItem('lang', lang); } catch { /* ignore */ }
  }, [lang, t]);
  return <Ctx.Provider value={{ lang, t, setLang }}>{children}</Ctx.Provider>;
}
