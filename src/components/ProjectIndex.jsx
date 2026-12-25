import React, { useState } from 'react';
import { design } from '../data/content';
import Icon from './Icon';
import Picture from './Picture';

// One list: on wide screens the names sit left and the active project fills the right;
// on narrow screens the same items stack.
export default function ProjectIndex() {
  const [state, setState] = useState({ active: 0, prev: -1, dir: 'down' });
  const pick = (i) => setState((s) => (s.active === i ? s : { active: i, prev: s.active, dir: i > s.active ? 'down' : 'up' }));

  return (
    <ol className="index" data-dir={state.dir} style={{ '--active': state.active, '--count': design.length }}>
      {design.map((p, i) => {
        const cls = i === state.active ? 'is-active' : i === state.prev ? 'is-prev' : '';
        return (
          <li key={p.id} className={cls}>
            <a className="index__name" href={p.href} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)} onFocus={() => pick(i)}>
              <span className="index__title">{p.title}</span>
              <span className="index__cat">{p.category}</span>
            </a>
            <div className="index__view">
              <a className="index__shot" href={p.href} tabIndex={-1} aria-hidden="true">
                <Picture id={p.image} alt={p.alt} sizes="(min-width: 64rem) 55vw, 100vw" />
              </a>
              <div className="index__text">
                <div><p className="index__desc">{p.description}</p><p className="index__meta">{p.meta}</p></div>
                <div className="index__links">
                  <a className="btn" href={p.href}><span>Read case study<span className="sr">: {p.title}</span></span><Icon name="ArrowRight" size={18} /></a>
                  {p.extra && <a className="btn btn--soft" href={p.extra.href} target="_blank" rel="noreferrer">{p.extra.label}<Icon name="ExternalLink" size={18} /></a>}
                </div>
              </div>
            </div>
          </li>
        );
      })}
      <li className="index__bar" aria-hidden="true" role="presentation" />
    </ol>
  );
}
