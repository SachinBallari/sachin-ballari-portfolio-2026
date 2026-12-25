import React, { useEffect, useRef } from 'react';
import Icon from './Icon';
import { media, src } from '../data/media';

// One viewer for photographs, drawings and films. `items` is the set being browsed.
export default function Lightbox({ set, onMove, onClose }) {
  const ref = useRef(null);
  const opener = useRef(null);
  const open = Boolean(set);

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { opener.current = document.activeElement; d.showModal(); }
    if (!open) {
      if (d.open) d.close();
      opener.current?.focus({ preventScroll: true });
      opener.current = null;
    }
  }, [open]);

  const item = set?.items[set.index];
  const many = (set?.items.length ?? 0) > 1;
  const step = (n) => onMove((set.index + n + set.items.length) % set.items.length);
  const onKey = (e) => {
    if (!many || e.target.tagName === 'VIDEO') return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  return (
    <dialog ref={ref} className="viewer" aria-label={set?.label ?? 'Viewer'} onClose={onClose} onKeyDown={onKey}
      onClick={(e) => { if (e.target === ref.current || e.target.classList.contains('viewer__stage')) onClose(); }}>
      {item && (
        <>
          <div className="viewer__bar">
            <p>{set.label}<span>{set.index + 1} of {set.items.length}</span></p>
            <button type="button" className="round" aria-label="Close" onClick={onClose}><Icon name="X" /></button>
          </div>
          <div className="viewer__stage">
            {item.len
              ? <video key={item.id} src={`/media/film/${item.id}.mp4`} poster={`/media/film/${item.id}.webp`} width={item.w} height={item.h} controls autoPlay playsInline />
              : <img key={item.id} src={src(item.id)} width={media[item.id].w} height={media[item.id].h} alt={item.alt} />}
          </div>
          <div className="viewer__foot">
            <p aria-live="polite">{item.len ? `${item.title}. ${item.note}, ${item.len}` : item.alt}{item.cap && <span>{item.cap}</span>}</p>
            {many && (
              <div>
                <button type="button" className="round" aria-label="Previous" onClick={() => step(-1)}><Icon name="ChevronLeft" /></button>
                <button type="button" className="round" aria-label="Next" onClick={() => step(1)}><Icon name="ChevronRight" /></button>
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
