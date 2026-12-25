import React, { useEffect, useRef, useState } from 'react';
import { profile, sections } from '../data/content';
import Icon from './Icon';

// The section in view is the last one whose top has passed the upper third of the window.
function useActiveSection() {
  const [active, setActive] = useState('top');
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = 'top';
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.under ?? s.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
      setActive(current);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, []);
  return active;
}

export default function Header() {
  const active = useActiveSection();
  const menu = useRef(null);
  const current = (id) => (active === id ? 'true' : undefined);
  return (
    <>
      <header className="top">
        <div className="top__in">
          <a href="#top" className="top__name">{profile.name}</a>
          <nav aria-label="Main"><ul>{sections.filter((s) => s.nav).map((s) => <li key={s.id}><a href={`#${s.id}`} aria-current={current(s.id)}>{s.nav}</a></li>)}</ul></nav>
          <a className="btn top__resume" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
          <button type="button" className="btn btn--soft top__menu" onClick={() => menu.current.showModal()}>Menu</button>
        </div>
      </header>
      <dialog className="menu" ref={menu} aria-label="Menu" onClick={(e) => e.target === menu.current && menu.current.close()}>
        <div className="menu__in">
          <div className="menu__top"><span>{profile.name}</span><button type="button" className="round" aria-label="Close menu" onClick={() => menu.current.close()}><Icon name="X" /></button></div>
          <nav aria-label="All sections"><ul>{sections.filter((s) => s.id !== 'top').map((s) => <li key={s.id}><a href={`#${s.id}`} aria-current={current(s.id)} onClick={() => menu.current.close()}>{s.label}</a></li>)}</ul></nav>
          <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">View resume<Icon name="ExternalLink" size={18} /></a>
        </div>
      </dialog>
    </>
  );
}
