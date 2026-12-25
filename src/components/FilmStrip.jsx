import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, PlayFilledAlt } from '@carbon/icons-react';
import { films } from '../data/content';

function Film({ film, onOpen }) {
  const video = useRef(null);
  const timer = useRef(0);
  const [live, setLive] = useState(false);

  const enter = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer.current = window.setTimeout(() => {
      const v = video.current;
      if (!v) return;
      if (!v.src) v.src = `/media/film/${film.id}.mp4`;
      v.play().then(() => setLive(true)).catch(() => {});
    }, 180);
  };
  const leave = () => { window.clearTimeout(timer.current); video.current?.pause(); setLive(false); };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <li className="film" style={{ '--r': film.w / film.h }}>
      <button type="button" className="film__frame" onPointerEnter={enter} onPointerLeave={leave} onClick={() => { leave(); onOpen(); }} aria-label={`Play ${film.title}, ${film.note.toLowerCase()}, ${film.len}`}>
        <img src={`/media/film/${film.id}.webp`} width={film.w} height={film.h} alt="" loading="lazy" decoding="async" draggable="false" />
        <video ref={video} muted loop playsInline preload="none" aria-hidden="true" className={live ? 'is-live' : ''} />
        <span className="film__play" aria-hidden="true"><PlayFilledAlt size={16} /></span>
      </button>
      <p><b>{film.title}</b><span>{film.note}</span><time>{film.len}</time></p>
    </li>
  );
}

export default function FilmStrip({ onOpen }) {
  const strip = useRef(null);

  // Mouse users can drag the strip; touch and trackpads keep native scrolling.
  useEffect(() => {
    const el = strip.current;
    let down = false, moved = false, x = 0, left = 0, v = 0, last = 0, frame = 0;
    const stop = () => cancelAnimationFrame(frame);
    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      stop(); down = true; moved = false; x = last = e.clientX; left = el.scrollLeft; v = 0;
    };
    const onMove = (e) => {
      if (!down) return;
      if (!moved && Math.abs(e.clientX - x) > 5) { moved = true; el.classList.add('is-dragging'); }
      if (!moved) return;
      v = 0.7 * v + 0.3 * (e.clientX - last); last = e.clientX;
      el.scrollLeft = left - (e.clientX - x);
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      const glide = () => {
        if (Math.abs(v) < 0.4) { el.classList.remove('is-dragging'); return; }
        el.scrollLeft -= v; v *= 0.94; frame = requestAnimationFrame(glide);
      };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) v = 0;
      glide();
    };
    const onClick = (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    return () => { stop(); el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); el.removeEventListener('click', onClick, true); };
  }, []);

  const go = (d) => strip.current.scrollBy({ left: d * strip.current.clientWidth * 0.7, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

  return (
    <div className="films" id="films">
      <div className="wrap films__head">
        <h3>Films</h3>
        <div className="films__nav">
          <button type="button" aria-label="Scroll films back" onClick={() => go(-1)}><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Scroll films forward" onClick={() => go(1)}><ChevronRight size={20} /></button>
        </div>
      </div>
      <ul className="films__strip" ref={strip} tabIndex={0} aria-label="Films, scrolls sideways">
        {films.map((f, i) => <Film key={f.id} film={f} onOpen={() => onOpen('Films', films, i)} />)}
      </ul>
    </div>
  );
}
