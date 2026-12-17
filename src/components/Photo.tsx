import { img } from '../site.config';
export default function Photo({ id, alt, w = 900, eager, className = '' }: { id: string; alt: string; w?: number; eager?: boolean; className?: string }) {
  return <img src={img(id, w)} srcSet={`${img(id, w / 2)} ${w / 2}w, ${img(id, w)} ${w}w`} sizes={w > 1000 ? '100vw' : '(min-width:768px) 50vw, 100vw'}
    onError={e => { e.currentTarget.removeAttribute('srcset'); e.currentTarget.src = `${import.meta.env.BASE_URL}fallback.svg`; }}
    alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full bg-graphite object-cover ${className}`} />;
}
