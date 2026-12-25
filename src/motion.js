import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Carbon's expressive "standard" and "entrance" curves.
const expressive = 'power2.out';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const below = (el) => el.getBoundingClientRect().top > window.innerHeight;

    // The portrait's edge runs down through academics and into the first diagram.
    gsap.utils.toArray('.trunk').forEach((el) => {
      if (!below(el) && !el.classList.contains('trunk--in') && window.scrollY > 200) return;
      gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'bottom 60%', scrub: 0.3 } });
    });

    // Signal paths: the wire draws down once and each stage switches on as it is reached.
    gsap.utils.toArray('.project .path').forEach((path) => {
      if (!below(path)) return;
      const nodes = path.querySelectorAll('li');
      const tl = gsap.timeline({ scrollTrigger: { trigger: path, start: 'top 75%', once: true } });
      nodes.forEach((li, i) => {
        tl.from(li.querySelector('.path__nodes'), { clipPath: 'inset(0 100% 0 0)', duration: 0.4, ease: expressive }, i * 0.32);
        const via = li.querySelector('.path__via');
        if (via) tl.from(via, { clipPath: 'inset(0 0 100% 0)', duration: 0.25, ease: 'none' }, i * 0.32 + 0.22);
      });
    });

    // Photographs of people and events open like a shutter, once.
    gsap.utils.toArray('.reveal').forEach((fig) => {
      const img = fig.querySelector('img');
      if (!below(fig)) return;
      gsap.from(img, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: expressive, scrollTrigger: { trigger: fig, start: 'top 80%', once: true } });
    });

    // Playhead across the journey chart.
    const chart = document.querySelector('.chart');
    if (chart) {
      chart.classList.add('is-scrubbed');
      gsap.fromTo(chart, { '--p': 0 }, { '--p': 93, ease: 'none', scrollTrigger: { trigger: chart, start: 'top 70%', end: 'bottom 75%', scrub: 0.4 } });
      return () => chart.classList.remove('is-scrubbed');
    }
    return undefined;
  });

  // Lazy images have fixed proportions, but fonts and <details> can still move things.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  document.querySelectorAll('details').forEach((d) => d.addEventListener('toggle', () => ScrollTrigger.refresh()));
}
