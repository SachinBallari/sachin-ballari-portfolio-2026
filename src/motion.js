import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Carbon's expressive "standard" and "entrance" curves.
const expressive = 'power2.out';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const below = (el) => el.getBoundingClientRect().top > window.innerHeight;

    // Signal paths: the wire draws along once and each stage's icon appears as it is
    // reached. The labels are never hidden.
    const across = window.matchMedia('(min-width: 66rem)').matches;
    gsap.utils.toArray('.project .path').forEach((path) => {
      if (!below(path)) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: path, start: 'top 78%', once: true } });
      path.querySelectorAll('li').forEach((li, i) => {
        const at = i * 0.35;
        tl.from(li.querySelector('.path__wire'), { clipPath: across ? 'inset(-20px 100% -20px 0)' : 'inset(0 -20px 100% -20px)', duration: 0.4, ease: 'none' }, at);
        tl.from(li.querySelectorAll('.path__node svg'), { opacity: 0, duration: 0.3, ease: expressive, stagger: 0.06 }, at + 0.05);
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
