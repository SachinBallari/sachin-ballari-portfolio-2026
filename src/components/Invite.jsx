import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import Picture from './Picture';
import { studio } from '../data/content';

const KEY = 'invite-closed';
const wasClosed = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } };

// A card that invites visitors to the 3D portfolio. It appears shortly after the page opens, stays with the
// introduction, and once closed it doesn't come back during the visit.
export default function Invite() {
  const [ready, setReady] = useState(false);
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    if (wasClosed()) return undefined;
    const timer = window.setTimeout(() => setReady(true), 1800);
    const watch = new IntersectionObserver(([e]) => setAtTop(e.isIntersecting), { rootMargin: '-45% 0px 0px 0px' });
    watch.observe(document.getElementById('top'));
    return () => { window.clearTimeout(timer); watch.disconnect(); };
  }, []);
  if (!ready) return null;
  const close = () => { try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode: it just closes */ } setReady(false); };
  return (
    <aside className={`invite${atTop ? '' : ' is-away'}`} aria-label="3D portfolio">
      <a href={studio.href} target="_blank" rel="noreferrer">
        <span className="invite__pic"><Picture id="work-studio" alt="" sizes="260px" /></span>
        <span className="invite__text"><b>{studio.title}</b><small>{studio.text}</small><span className="btn btn--accent">{studio.action}<Icon name="ExternalLink" size={16} /></span></span>
      </a>
      <button type="button" className="round" aria-label="Close" onClick={close}><Icon name="X" size={18} /></button>
    </aside>
  );
}
