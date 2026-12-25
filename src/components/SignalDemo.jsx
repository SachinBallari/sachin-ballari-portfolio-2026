import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import Scene from './Scenes';
import ToolLogo from './ToolLogo';
import { hush, play, unlock } from '../sound';

// The project's working principle, played as a short story: each stage acts in turn, then hands over to the next.
// At rest (no JavaScript, reduced motion, finished) every scene shows its result, so nothing depends on the animation.
export default function SignalDemo({ path, label, sound, setSound }) {
  const root = useRef(null);
  const timer = useRef(0);
  const audible = useRef(sound);
  const [step, setStep] = useState(-1);
  const steps = useMemo(() => path.flatMap((stage, s) => stage.nodes.map((n) => ({ ...n, stage: s }))), [path]);
  const playing = step >= 0;

  const stop = useCallback(() => { window.clearTimeout(timer.current); hush(); setStep(-1); }, []);
  const run = useCallback(() => {
    window.clearTimeout(timer.current);
    hush();
    const go = (i) => {
      if (i >= steps.length) { setStep(-1); return; }
      setStep(i);
      if (audible.current) play(steps[i].scene);
      const handover = steps[i + 1] && steps[i + 1].stage !== steps[i].stage ? 500 : 0;
      timer.current = window.setTimeout(() => go(i + 1), steps[i].ms + handover);
    };
    go(0);
  }, [steps]);

  useEffect(() => { audible.current = sound; if (!sound) hush(); }, [sound]);

  // Plays once by itself when it scrolls into view, and stops if it is scrolled away.
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = still;
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen) { seen = true; run(); }
      if (!e.isIntersecting && seen) stop();
    }, { rootMargin: '-25% 0px -25% 0px' });
    watch.observe(root.current);
    return () => { watch.disconnect(); window.clearTimeout(timer.current); hush(); };
  }, [run, stop]);

  const toggleSound = () => {
    if (sound) { setSound(false); return; }
    unlock();
    audible.current = true;
    setSound(true);
    run();
  };

  let index = -1;
  const lastOf = (s) => steps.reduce((l, n, i) => (n.stage === s ? i : l), 0);
  const state = (i) => (!playing || i < step ? 'is-done' : i === step ? 'is-on' : 'is-wait');

  return (
    <figure className={`path demo${playing ? ' is-playing' : ''}`} aria-label={label} ref={root}>
      <ol>
        {path.map((stage, s) => (
          <li key={s} className={s && stage.nodes.length > 1 ? 'is-stacked' : ''} style={{ '--n': stage.nodes.length }}>
            <div className={`path__tile${playing && steps[step].stage === s ? ' is-live' : ''}`}>
              {stage.nodes.map((n) => {
                index += 1;
                return (
                  <div className={`path__node ${state(index)}`} key={n.t}>
                    <Scene name={n.scene} />
                    <b>{n.logo && <ToolLogo name={n.logo} size={20} />}{n.t}</b><span>{n.s}</span>
                  </div>
                );
              })}
            </div>
            {stage.via && <p className={`path__link ${!playing || step > lastOf(s) ? 'is-done' : step === lastOf(s) ? 'is-on' : 'is-wait'}`} style={{ '--wait': `${steps[lastOf(s)].ms - 100}ms` }}><i aria-hidden="true" /><span><span className="sr">passes on </span>{stage.via}</span></p>}
          </li>
        ))}
      </ol>
      <figcaption>
        <button type="button" className="btn btn--white" onClick={playing ? stop : run}><Icon name={playing ? 'X' : 'Play'} size={16} />{playing ? 'Stop' : 'Play again'}</button>
        <button type="button" className="btn btn--white" onClick={toggleSound}><Icon name="Speaker" size={18} />{sound ? 'Turn sound off' : 'Play with sound'}</button>
        <span>An illustration of how it works, not recorded footage.</span>
      </figcaption>
    </figure>
  );
}
