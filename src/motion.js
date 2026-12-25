import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Close to ChatGPT's own "enter" curve, cubic-bezier(0.19, 1, 0.22, 1).
const enter = 'expo.out';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const below = (el) => el.getBoundingClientRect().top > window.innerHeight;

    // Signal paths: the link to the next stage draws once, and its icon pops in. Labels are never hidden.
    gsap.utils.toArray('.project .path').forEach((path) => {
      if (!below(path)) return;
      const down = getComputedStyle(path.querySelector('ol')).flexDirection === 'column';
      const tl = gsap.timeline({ scrollTrigger: { trigger: path, start: 'top 78%', once: true } });
      path.querySelectorAll('li').forEach((li, i) => {
        const at = i * 0.32;
        tl.from(li.querySelectorAll('.path__node svg'), { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: enter, stagger: 0.05 }, at);
        const line = li.querySelector('.path__link i');
        if (line) tl.from(line, { [down ? 'scaleY' : 'scaleX']: 0, transformOrigin: '0 0', duration: 0.35, ease: 'none' }, at + 0.15);
      });
    });

    // Event photographs settle into their frame, once.
    gsap.utils.toArray('.reveal img').forEach((img) => {
      if (!below(img)) return;
      gsap.from(img, { scale: 1.08, duration: 1.1, ease: enter, scrollTrigger: { trigger: img, start: 'top 85%', once: true } });
    });

    // Playhead across the journey chart.
    const chart = document.querySelector('.chart');
    chart.classList.add('is-scrubbed');
    gsap.fromTo(chart, { '--p': 0 }, { '--p': 93, ease: 'none', scrollTrigger: { trigger: chart, start: 'top 70%', end: 'bottom 75%', scrub: 0.4 } });
    return () => chart.classList.remove('is-scrubbed');
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  document.querySelectorAll('details').forEach((d) => d.addEventListener('toggle', () => ScrollTrigger.refresh()));
}
