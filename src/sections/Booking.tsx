import { useState, type FormEvent, type ReactNode } from 'react';
import { barbers, services, site } from '../site.config';
import { useLang } from '../i18n';
import type { Dict } from '../i18n/uk';
type Key = keyof Dict['form']['errors'];
const empty = { service: '', master: '', date: '', time: '', name: '', phone: '' };
type Field = keyof typeof empty;
const slots = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'];
const local = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export default function Booking() {
  const { t, lang } = useLang(); const f = t.form;
  const [v, setV] = useState(empty); const [errors, setErrors] = useState<Field[]>([]); const [ok, setOk] = useState(false);
  const now = new Date(); const today = local(now);
  const free = slots.filter(s => v.date !== today || s > now.toTimeString().slice(0, 5));
  const set = (k: Field, value: string) => { setV(o => ({ ...o, [k]: value, ...(k === 'date' && { time: '' }) })); setErrors(e => e.filter(x => x !== k)); setOk(false); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const digits = v.phone.replace(/\D/g, '');
    const bad: Record<Key, boolean> = { service: !v.service, date: !v.date || v.date < today, time: !free.includes(v.time),
      name: (v.name.match(/\p{L}/gu)?.length ?? 0) < 2, phone: !/^\+?[\d\s()-]+$/.test(v.phone) || digits.length < 10 || digits.length > 15 };
    const list = (Object.keys(bad) as Key[]).filter(k => bad[k]);
    setErrors(list); setOk(!list.length);
    const wa = site.whatsapp.replace(/\D/g, '');
    if (!list.length && wa) {
      const text = [f.hello, `${f.service}: ${services[+v.service].name[lang]}`, `${f.master}: ${v.master ? barbers[+v.master].name[lang] : t.team.any}`, `${f.date}: ${v.date}`, `${f.time}: ${v.time}`, `${f.name}: ${v.name}`, `${f.phone}: ${v.phone}`].join('\n');
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    }
    if (list[0]) document.getElementById(list[0])?.focus();
  };
  const has = (k: Field) => errors.includes(k);
  const props = (k: Field) => ({ id: k, className: 'field', value: v[k], onChange: (e: { target: { value: string } }) => set(k, e.target.value),
    'aria-invalid': has(k), 'aria-describedby': has(k) ? `${k}-err` : undefined });
  const row = (k: Field, control: ReactNode) => <div><label htmlFor={k} className="text-sm font-bold">{f[k]}</label>{control}
    {has(k) && <p id={`${k}-err`} className="mt-1 text-sm text-red-800">{f.errors[k as Key]}</p>}</div>;
  return <section id="booking" className="bg-milk py-24 text-ink"><div className="wrap grid gap-12 md:grid-cols-[2fr_3fr]">
    <div><h2>{f.title}</h2><p className="mt-5 text-ink/70">{f.note}</p></div>
    <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      {row('service', <select {...props('service')}><option value="">{f.choose}</option>{services.map((s, i) => <option key={i} value={i}>{s.name[lang]}: {s.price} {t.services.cur}</option>)}</select>)}
      {row('master', <select {...props('master')}><option value="">{t.team.any}</option>{barbers.map((p, i) => <option key={i} value={i}>{p.name[lang]}</option>)}</select>)}
      {row('date', <input type="date" min={today} {...props('date')} />)}
      {row('time', <select {...props('time')}><option value="">{f.choose}</option>{free.map(s => <option key={s}>{s}</option>)}</select>)}
      {row('name', <input autoComplete="name" {...props('name')} />)}
      {row('phone', <input type="tel" autoComplete="tel" placeholder="+380" {...props('phone')} />)}
      <button className="btn sm:col-span-2">{f.submit}</button>
      <p role="status" className="font-bold sm:col-span-2">{ok ? (site.whatsapp ? f.ok : f.no) : errors.length ? f.fix : ''}</p>
    </form>
  </div></section>;
}
