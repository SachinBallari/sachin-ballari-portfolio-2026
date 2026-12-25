import React, { useEffect, useRef, useState } from 'react';
import { Close, Menu } from '@carbon/icons-react';
import { nav } from '../data/content';

// Which nav item each page section belongs to; sections without one leave the bar quiet.
const owner = { academics: 'academics', 'eng-h': 'academics', design: 'design', creative: 'creative', sketchbook: 'creative', leadership: 'leadership', about: 'about', contact: 'contact' };

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const listRef = useRef(null);
  const markRef = useRef(null);
  const buttonRef = useRef(null);

  // The active section is the last one whose top has passed the upper third of the window.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = '';
      for (const el of document.querySelectorAll('#main > section')) {
        if (el.getBoundingClientRect().top <= line) current = owner[el.id] ?? owner[el.getAttribute('aria-labelledby')] ?? '';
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

  useEffect(() => {
    const place = () => {
      const link = listRef.current?.querySelector('[aria-current]');
      const mark = markRef.current;
      if (!mark) return;
      mark.style.opacity = link ? 1 : 0;
      if (link) mark.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
    };
    place();
    window.addEventListener('resize', place);
    document.fonts?.ready.then(place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); buttonRef.current?.focus(); } };
    const wide = window.matchMedia('(min-width: 66rem)');
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => { document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide); };
  }, [open]);

  return (
    <header className="header">
      <a className="header__name" href="#top" onClick={() => setOpen(false)}>Sachin Ballari.</a>
      <button ref={buttonRef} type="button" className="header__menu" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <Close size={20} /> : <Menu size={20} />}
      </button>
      <nav id="site-nav" className={`header__nav${open ? ' is-open' : ''}`} aria-label="Main" ref={listRef}>
        {nav.map((n) => (
          <a key={n.label} href={n.href} onClick={() => setOpen(false)}
            {...(n.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            aria-current={n.href === `#${active}` ? 'true' : undefined}>
            {n.label}
          </a>
        ))}
        <span className="header__mark" ref={markRef} aria-hidden="true" />
      </nav>
    </header>
  );
}
