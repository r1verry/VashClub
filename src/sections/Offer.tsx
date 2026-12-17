import Photo from '../components/Photo';
import { barbers, services } from '../site.config';
import { useLang } from '../i18n';
export function Services() {
  const { t, lang } = useLang(); const s = t.services;
  return <section id="services" className="bg-milk py-24 text-ink"><div className="wrap">
    <h2>{s.title}</h2>
    <div className="mt-12 grid gap-x-20 gap-y-12 md:grid-cols-2">{s.groups.map((g, gi) => <div key={g}>
      <h3 className="border-b border-ink pb-3 text-3xl">{g}</h3>
      <ul>{services.map(({ group, min, price, name }, i) => group === gi && <li key={i} className="flex justify-between gap-4 py-4">
        <span>{name[lang]}<small className="block text-ink/60">{min} {s.min}</small></span>
        <span className="font-bold whitespace-nowrap">{price} {s.cur}</span></li>)}</ul>
    </div>)}</div>
  </div></section>;
}
export function Team() {
  const { t, lang } = useLang();
  return <section id="team" className="wrap py-24">
    <h2>{t.team.title}</h2>
    <div className="mt-12 grid gap-10 md:grid-cols-3">{barbers.map((p, i) => <article key={i}>
      <div className="aspect-[4/5] overflow-hidden"><Photo id={p.photo} alt={p.name[lang]} /></div>
      <h3 className="mt-5 text-3xl">{p.name[lang]}</h3><p className="mt-1 text-gold">{p.role[lang]}</p><p className="mt-3 text-milk/70">{p.text[lang]}</p>
    </article>)}</div>
  </section>;
}
