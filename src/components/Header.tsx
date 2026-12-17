import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '../site.config';
import { dicts, useLang, type Lang } from '../i18n';
export default function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  return <header onKeyDown={e => e.key === 'Escape' && setOpen(false)} className="fixed inset-x-0 top-0 z-20 bg-ink/95 pt-[env(safe-area-inset-top)]">
    <div className="wrap flex h-18 items-center justify-between gap-2">
      <a href="#top" className="font-display text-xl tracking-wide">{site.shortName}<span className="hidden sm:inline">&nbsp;{site.nameRest}</span></a>
      <nav id="nav" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col bg-ink px-5 pb-6 lg:static lg:flex lg:flex-row lg:gap-6 lg:p-0`}>
        {Object.entries(t.nav).map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-3 text-sm hover:text-gold">{label}</a>)}
      </nav>
      <div className="flex items-center gap-1">
        <div role="group" aria-label={t.language} className="flex">
          {(Object.keys(dicts) as Lang[]).map(l => <button key={l} onClick={() => setLang(l)} aria-pressed={l === lang} className="size-10 text-sm font-bold aria-pressed:text-gold">{l === 'uk' ? 'UA' : l.toUpperCase()}</button>)}
        </div>
        <a href="#booking" onClick={() => setOpen(false)} className="btn !px-3 !py-2 text-sm">{t.book}</a>
        <button className="grid size-10 place-items-center lg:hidden" aria-label={open ? t.close : t.menu} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>;
}
