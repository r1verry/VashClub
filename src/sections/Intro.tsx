import { Check } from 'lucide-react';
import Photo from '../components/Photo';
import { hero, interior, process } from '../site.config';
import { useLang } from '../i18n';
export function Hero() {
  const { t } = useLang();
  return <section className="relative flex min-h-svh items-end">
    <div className="absolute inset-0"><Photo id={hero} alt={t.hero.alt} w={2000} eager /></div>
    <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/10" />
    <div className="wrap rise relative w-full pt-24 pb-16">
      <h1 className="max-w-4xl text-[clamp(3.25rem,10vw,8rem)]">{t.hero.title}</h1>
      <p className="my-6 max-w-md text-lg">{t.hero.text}</p>
      <a href="#booking" className="btn">{t.book}</a>
    </div>
  </section>;
}
export function About() {
  const { t } = useLang();
  return <section id="about" className="wrap grid gap-10 py-24 md:grid-cols-[5fr_6fr]">
    <div className="grid grid-cols-3 items-end gap-3"><div className="col-span-2 aspect-[3/4]"><Photo id={interior} alt={t.about.alt} /></div><div className="aspect-[2/3]"><Photo id={process} alt={t.hero.alt} /></div></div>
    <div className="self-center">
      <h2>{t.about.title}</h2>
      <p className="mt-8 text-xl leading-relaxed">{t.about.story}</p>
      <p className="mt-4 leading-relaxed text-milk/70">{t.about.philosophy}</p>
      <ul className="mt-8 space-y-3">{t.about.points.map(p => <li key={p} className="flex gap-3"><Check className="shrink-0 text-gold" aria-hidden />{p}</li>)}</ul>
    </div>
  </section>;
}
