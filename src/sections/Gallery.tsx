import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Photo from '../components/Photo';
import { works, img } from '../site.config';
import { useLang } from '../i18n';
export default function Gallery() {
  const { t } = useLang(); const g = t.gallery;
  const [n, setN] = useState(0); const [cat, setCat] = useState(-1);
  const list = works.filter(w => cat < 0 || w.cat === cat); const ref = useRef<HTMLDialogElement>(null);
  const move = (d: number) => { if (list.length) setN(v => (v + d + list.length) % list.length); };
  return <section id="gallery" className="wrap pb-24">
    <h2>{g.title}</h2>
    <p className="mt-4 text-milk/60">{g.demo}</p>
    <div className="my-8 flex flex-wrap gap-2">{[g.all, ...g.cats].map((c, i) => <button key={c} aria-pressed={cat === i - 1} onClick={() => { setCat(i - 1); setN(0); }} className="min-h-11 border border-milk/25 px-4 aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ink">{c}</button>)}</div>
    <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
      {list.map((w, i) => <button key={w.photo} aria-label={`${g.open}: ${g.cats[w.cat]}`} onClick={() => { setN(i); ref.current?.showModal(); }}
        className="aspect-[4/5] overflow-hidden"><Photo id={w.photo} alt={g.cats[w.cat]} className="transition duration-500 hover:scale-105" /></button>)}
    </div>
    <dialog ref={ref} aria-label={g.title} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); }}>
      {list[n] && <img src={img(list[n].photo, 1600)} alt={g.cats[list[n].cat]} onError={e => { e.currentTarget.src = `${import.meta.env.BASE_URL}fallback.svg`; }} className="max-h-[75svh] w-full object-contain" />}
      <div className="flex items-center justify-between gap-3 py-3">
        <button disabled={!list.length} className="p-3 disabled:opacity-30" aria-label={t.prev} onClick={() => move(-1)}><ChevronLeft /></button><span>{list[n] ? g.cats[list[n].cat] : ""}</span>
        <button disabled={!list.length} className="p-3 disabled:opacity-30" aria-label={t.next} onClick={() => move(1)}><ChevronRight /></button>
        <button className="p-3" aria-label={t.close} onClick={() => ref.current?.close()}><X /></button>
      </div>
    </dialog>
  </section>;
}
