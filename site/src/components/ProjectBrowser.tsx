import { useEffect, useState } from 'react';
import './ProjectBrowser.css';

export interface ProjectItem {
  slug: string; url: string; title: string; place: string; dates: string; badge: string | null;
  where: 'european' | 'local'; when: 'upcoming' | 'completed';
  img: { src: string; srcSet: string; alt: string };
}
interface Props {
  items: ProjectItem[];
  text: { where: string; when: string; all: string; european: string; local: string; upcoming: string; completed: string; none: string; reset: string };
  counts: string[];
}
const WHERE = ['all', 'european', 'local'] as const;
const WHEN = ['all', 'upcoming', 'completed'] as const;
type Where = (typeof WHERE)[number];
type When = (typeof WHEN)[number];

export default function ProjectBrowser({ items, text, counts }: Props) {
  const [where, setWhere] = useState<Where>('all');
  const [when, setWhen] = useState<When>('all');

  // The menu links straight to a filter (?where=local), and a filtered list can be shared.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const a = q.get('where') as Where, b = q.get('when') as When;
    if (WHERE.includes(a)) setWhere(a);
    if (WHEN.includes(b)) setWhen(b);
  }, []);
  const update = (a: Where, b: When) => {
    setWhere(a); setWhen(b);
    const q = new URLSearchParams();
    if (a !== 'all') q.set('where', a);
    if (b !== 'all') q.set('when', b);
    history.replaceState(history.state, '', q.size ? `?${q}` : location.pathname);
  };

  const shown = items.filter((i) => (where === 'all' || i.where === where) && (when === 'all' || i.when === when));
  return (
    <div className="browser">
      <div className="filters">
        <fieldset>
          <legend>{text.where}</legend>
          {WHERE.map((k) => (
            <label key={k}><input type="radio" name="where" value={k} checked={where === k} onChange={() => update(k, when)} /><span>{text[k]}</span></label>
          ))}
        </fieldset>
        <fieldset>
          <legend>{text.when}</legend>
          {WHEN.map((k) => (
            <label key={k}><input type="radio" name="when" value={k} checked={when === k} onChange={() => update(where, k)} /><span>{text[k]}</span></label>
          ))}
        </fieldset>
        <p role="status">{counts[shown.length]}</p>
      </div>
      {shown.length ? (
        <ul className="projects" role="list">
          {shown.map((p) => (
            <li key={p.slug}>
              <a className="card" href={p.url}>
                <span className="pic" style={{ viewTransitionName: `photo-${p.slug}` }}>
                  <img src={p.img.src} srcSet={p.img.srcSet} sizes="(max-width: 40rem) 90vw, (max-width: 64rem) 45vw, 26rem" alt={p.img.alt} width={800} height={640} decoding="async" />
                </span>
                <p className="label">{p.place}</p>
                <h2 className="title">{p.title}</h2>
                <p className="when">{p.badge && `${p.badge}, `}{p.dates}</p>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <p className="lead">{text.none}</p>
          <button type="button" className="btn" onClick={() => update('all', 'all')}>{text.reset}</button>
        </div>
      )}
    </div>
  );
}
