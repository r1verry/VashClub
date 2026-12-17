import { useState } from 'react';
import { ArrowUp, Clock, MapPin, Phone } from 'lucide-react';
import { useLang } from '../i18n';
import { site } from '../site.config';
export function Reviews() {
  const { t } = useLang(); const [note, setNote] = useState(false);
  return <section id="reviews" className="bg-graphite py-24"><div className="wrap">
    <h2>{t.reviews.title}</h2><p className="mt-4 text-gold">{t.reviews.note}</p>
    <div className="mt-12 grid gap-4 md:grid-cols-3">{t.reviews.items.map(([text, name]) => <figure key={name} className="flex flex-col border-t-2 border-gold bg-ink p-7">
      <blockquote className="grow font-display text-2xl leading-snug">{text}</blockquote><figcaption className="mt-6">{name}<small className="block text-milk/60">{t.reviews.tag}</small></figcaption>
    </figure>)}</div>
    {site.reviewsUrl ? <a className="btn mt-10" href={site.reviewsUrl} target="_blank" rel="noopener noreferrer">{t.reviews.leave}</a> : <button className="btn mt-10" onClick={() => setNote(true)}>{t.reviews.leave}</button>}
    <p role="status" className="mt-3">{note && t.reviews.soon}</p>
  </div></section>;
}
export function Contacts() {
  const { t, lang } = useLang(); const c = t.contacts; const [off, setOff] = useState(false);
  const action = (label: string, href: string) => href ? <a className="btn" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{label}</a> : <button className="btn" onClick={() => setOff(true)}>{label}</button>;
  const q = encodeURIComponent(site.mapQuery);
  const rows = [[MapPin, site.address[lang]], [Phone, site.phone || '+380 00 000 00 00'], [Clock, site.hours[lang]]] as const;
  return <section id="contacts" className="wrap grid gap-10 py-24 md:grid-cols-2">
    <div><h2>{c.title}</h2>{site.demo && <p className="mt-4 text-gold">{c.demo}</p>}
      <ul className="my-10 space-y-5">{rows.map(([Icon, text]) => <li key={text} className="flex gap-4"><Icon className="shrink-0 text-gold" aria-hidden />{text}</li>)}</ul>
      <div className="flex flex-wrap gap-3">{action(c.call, site.phone && `tel:${site.phone.replace(/[^+\d]/g, '')}`)}{action(c.route, q && `https://www.google.com/maps/search/?api=1&query=${q}`)}</div>
      <p role="status" className="mt-3">{off && c.off}</p></div>
    {q ? <iframe title={c.title} loading="lazy" className="h-full min-h-80 w-full border-0" src={`https://maps.google.com/maps?q=${q}&output=embed`} />
      : <div aria-hidden className="grid min-h-80 place-items-center border border-gold/40 bg-graphite"><MapPin className="size-12 text-gold" /></div>}
  </section>;
}
export function Footer() {
  const { t, lang } = useLang();
  return <footer className="border-t border-milk/15 pt-12 pb-[calc(5rem+env(safe-area-inset-bottom))]"><div className="wrap">
    <a href="#top" className="font-display text-4xl">{site.shortName} {site.nameRest}</a>
    <nav className="my-6 flex flex-wrap gap-x-6 gap-y-3">{Object.entries(t.nav).map(([id, l]) => <a key={id} href={`#${id}`} className="hover:text-gold">{l}</a>)}<a href="#booking" className="text-gold">{t.book}</a></nav>
    <ul className="mb-6 flex gap-6">{site.socials.map(s => <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : <span className="text-milk/40">{s.label}</span>}</li>)}</ul>
    <p className="text-sm text-milk/60">{site.address[lang]}<br />{site.hours[lang]}</p>
    <a href="#top" aria-label={t.contacts.up} className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-10 grid size-12 place-items-center bg-gold text-ink"><ArrowUp aria-hidden /></a>
  </div></footer>;
}
