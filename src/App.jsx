import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, Checkmark, Copy, Download, Launch } from '@carbon/icons-react';
import { SiArm, SiC, SiClaude, SiFigma, SiGit, SiGithub, SiOpencv, SiPython, SiPytorch, SiRaspberrypi } from 'react-icons/si';
import { TbBrandAdobePremiere, TbBrandOpenai, TbBrandVscode } from 'react-icons/tb';
import * as c from './data/content';
import Header from './components/Header';
import Lightbox from './components/Lightbox';
import SignalPath from './components/SignalPath';
import FilmStrip from './components/FilmStrip';
import ProjectIndex from './components/ProjectIndex';
import Picture, { ratio } from './components/Picture';

const toolIcon = { 'Raspberry Pi': SiRaspberrypi, 'Keil µVision': SiArm, Python: SiPython, C: SiC, 'VS Code': TbBrandVscode, Git: SiGit, GitHub: SiGithub, OpenCV: SiOpencv, 'PyTorch basics': SiPytorch, Claude: SiClaude, Codex: TbBrandOpenai, Figma: SiFigma, 'Premiere Pro': TbBrandAdobePremiere };

function Hero() {
  const lean = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * -14).toFixed(1) + 'px');
    e.currentTarget.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * -14).toFixed(1) + 'px');
  };
  const rest = (e) => { e.currentTarget.style.setProperty('--mx', '0px'); e.currentTarget.style.setProperty('--my', '0px'); };
  return (
    <section className="hero" id="top" aria-labelledby="name">
      <div className="hero__text">
        <h1 id="name"><span className="mask"><span>Sachin</span></span> <span className="mask"><span>Ballari.</span></span></h1>
        <div className="hero__rest">
          <p className="hero__role">Electronics &amp; Communication Engineering</p>
          <p className="hero__also">Product Design · Filmmaking · Creative Leadership</p>
          <p className="hero__intro">I build embedded and computer-vision projects, design digital products, and make films and photographs. Engineering shapes how I solve a problem. Design and storytelling shape how people meet the result.</p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#academics"><span>Explore my work</span><ArrowDown size={16} /></a>
            <a className="btn btn--ghost" href={c.profile.resume} target="_blank" rel="noreferrer"><span>View resume</span><Launch size={16} /></a>
          </div>
        </div>
        <dl className="hero__facts">
          <div><dt>College</dt><dd>SDMCET, Dharwad</dd></div>
          <div><dt>Graduating</dt><dd>2027</dd></div>
        </dl>
      </div>
      <div className="hero__photo" onPointerMove={lean} onPointerLeave={rest}>
        <Picture id="portrait-mono" alt="Sachin Ballari in a black shirt, wearing his college lanyard" sizes="(min-width: 66rem) 45vw, 100vw" eager className="hero__mono" />
        <Picture id="portrait" alt="" aria-hidden="true" sizes="(min-width: 66rem) 45vw, 100vw" className="hero__colour" />
      </div>
    </section>
  );
}

function Academics() {
  return (
    <section className="academics" id="academics" aria-labelledby="academics-h">
      <div className="academics__lead">
        <h2 id="academics-h">Academics and engineering</h2>
        <p>I’m in my fourth year of Electronics and Communication Engineering. My engineering background shapes how I approach systems, technology and digital products: work out what each part has to do, then make the parts work together.</p>
        <figure><Picture id="campus" alt="Sachin writing in a notebook at a shared desk, a classmate beside him" sizes="(min-width: 66rem) 26vw, 100vw" /><figcaption>A frame from my reel, Life of an average engineer</figcaption></figure>
      </div>
      <span className="trunk" aria-hidden="true" />
      <dl className="facts">
        {c.academics.map((f) => (
          <div key={f.term}><dt>{f.term}</dt><dd>{f.detail}{f.note && <span>{f.note}</span>}</dd></div>
        ))}
      </dl>
    </section>
  );
}

function Engineering() {
  return (
    <section className="eng" aria-labelledby="eng-h">
      <h2 id="eng-h" className="eng__h">Engineering projects</h2>
      <span className="trunk trunk--in" aria-hidden="true" />
      {c.engineering.map((p) => (
        <article className="project" key={p.id} id={p.id}>
          <div className="project__text">
            <h3>{p.title}</h3>
            <p className="project__date">{p.date}</p>
            <p className="project__problem">{p.problem}</p>
            <h4>What I did</h4>
            <ul>{p.contribution.map((t) => <li key={t}>{t}</li>)}</ul>
            <dl className="project__spec">
              <div><dt>Hardware</dt><dd>{p.hardware}</dd></div>
              <div><dt>Software</dt><dd>{p.software}</dd></div>
            </dl>
          </div>
          <SignalPath path={p.path} label={`How the ${p.title.toLowerCase()} works`} />
        </article>
      ))}
      <div className="more">
        {c.engineeringMore.map((p) => (
          <details key={p.id} id={p.id}>
            <summary><span className="more__title">{p.title}</span><span className="more__kind">{p.kind}</span><i aria-hidden="true" /></summary>
            <div className="more__body">
              <div>
                <p>{p.summary}</p>
                <dl className="project__spec"><div><dt>Built with</dt><dd>{p.stack}</dd></div></dl>
                {p.link && <a className="link" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}<Launch size={16} /></a>}
              </div>
              <SignalPath path={p.path} label={`How the ${p.title} works`} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function Design() {
  return (
    <section className="design" id="design" aria-labelledby="design-h">
      <div className="wrap split">
        <h2 id="design-h">Product design</h2>
        <p>I research, map flows, wireframe, prototype and build design systems. Because I also write code, I design with a working build in mind. These are independent and academic projects.</p>
      </div>
      <div className="wrap"><ProjectIndex /></div>
    </section>
  );
}

function Justified({ rows, label, open, className = '' }) {
  const all = rows.flat();
  return rows.map((row, r) => {
    const sum = row.reduce((t, p) => t + ratio(p.id), 0);
    return (
      <ul className={`row ${className}`} key={r}>
        {row.map((p) => (
          <li key={p.id} style={{ '--r': ratio(p.id) }} className={ratio(p.id) <= 1 ? 'is-tall' : ''}>
            <button type="button" onClick={() => open(label, all, all.indexOf(p))} aria-label={`Open: ${p.alt}`}>
              <Picture id={p.id} alt={p.alt} sizes={`(min-width: 42rem) ${Math.ceil((ratio(p.id) / sum) * 100)}vw, 100vw`} />
            </button>
            {p.cap && <p>{p.cap}</p>}
          </li>
        ))}
      </ul>
    );
  });
}

function Creative({ open }) {
  return (
    <>
      <section className="creative" id="creative" aria-labelledby="creative-h">
        <div className="wrap split">
          <h2 id="creative-h">Film and photography</h2>
          <p>I started making videos in 2020 and have photographed, filmed and edited for local businesses and brands since 2022. My film and photography work goes out as SACHFRAMES.</p>
        </div>
        <FilmStrip onOpen={open} />
        <div className="wrap" id="photographs">
          <h3 className="creative__sub">Photographs</h3>
          <Justified rows={c.photoRows} label="Photographs" open={open} />
          <div className="clients">
            <h3>Freelance work</h3>
            <dl>{c.freelance.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.work}</dd></div>)}</dl>
            <div className="clients__links">
              <a className="link" href="https://www.instagram.com/sachframes/" target="_blank" rel="noreferrer">SACHFRAMES on Instagram<Launch size={16} /></a>
              <a className="link" href="https://www.youtube.com/c/SachinSBallari" target="_blank" rel="noreferrer">Videos on YouTube<Launch size={16} /></a>
            </div>
          </div>
        </div>
      </section>
      <section className="sketch" id="sketchbook" aria-labelledby="sketch-h">
        <div className="wrap split">
          <h2 id="sketch-h">Sketchbook</h2>
          <p className="serif">I took up portrait drawing during the 2020 lockdown. A face teaches you to look before you make a mark, and I still work that way with a camera and with an interface.</p>
        </div>
        <div className="wrap">
          <Justified rows={[c.drawingStudy]} label="Sketchbook" open={open} className="row--first" />
          <p className="sketch__note">Portrait of Mother Teresa, with two details</p>
          <Justified rows={[c.drawingProcess]} label="Sketchbook" open={open} className="row--first" />
          <p className="sketch__note">First outline, part-way, finished</p>
        </div>
        <div className="wrap sheet">
          <Justified rows={[c.drawings.slice(0, 8), c.drawings.slice(8)]} label="Sketchbook" open={open} className="row--sheet" />
        </div>
      </section>
    </>
  );
}

function Leadership() {
  return (
    <section className="lead" id="leadership" aria-labelledby="lead-h">
      <div className="wrap split">
        <h2 id="lead-h">Leading the college media team</h2>
        <div>
          <p>I joined SDMCET’s media team as a volunteer in my first semester. I now lead it: about 25 students covering the college’s major technical and cultural events, including Fiesta and Insignia.</p>
          <p>For the Shrishti hackathon I led media coordination, working with around 35 people.</p>
        </div>
      </div>
      <figure className="lead__photo reveal"><Picture id="team-stage" alt="Members of an event team together on a stage after a show, with coloured lights and confetti" sizes="100vw" /><figcaption>After the show, with the event team</figcaption></figure>
      <div className="wrap">
        <h3>How an event gets covered</h3>
        <ol className="duties">{c.leadership.map((d) => <li key={d.when}><h4>{d.when}</h4><p>{d.what}</p></li>)}</ol>
        <div className="lead__pair">
          <figure className="reveal"><Picture id="lead-shooting" alt="Sachin photographing an event, wearing his college lanyard" sizes="(min-width: 42rem) 62vw, 100vw" /><figcaption>Covering a college event</figcaption></figure>
          <figure className="reveal"><Picture id="crew-night" alt="Four people between studio lights during a night shoot outdoors" sizes="(min-width: 42rem) 38vw, 100vw" /><figcaption>Crew on a night shoot</figcaption></figure>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const { from, to, now } = c.axis;
  const pc = (y) => ((y - from) / (to - from)) * 100;
  const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
  return (
    <section className="journey" aria-labelledby="journey-h">
      <div className="wrap split">
        <h2 id="journey-h">Journey</h2>
        <p>The degree, the camera and the design work have run side by side, not one after another.</p>
      </div>
      <div className="wrap chart">
        <div className="chart__axis" aria-hidden="true">{years.map((y) => <span key={y} style={{ left: `${pc(y)}%` }}>{y}</span>)}</div>
        <div className="chart__lines" aria-hidden="true">{years.map((y) => <i key={y} style={{ left: `${pc(y)}%` }} />)}<b className="chart__head" /></div>
        {c.journey.map((g) => (
          <section key={g.group} className="chart__group" aria-label={g.group}>
            <h3>{g.group}</h3>
            <ul>
              {g.items.filter((i) => i.show !== false).map((i) => (
                <li key={i.title}>
                  <div className="chart__what"><b>{i.title}</b><span>{i.org}</span></div>
                  <span className="chart__date">{i.date}</span>
                  <div className="chart__track" aria-hidden="true">
                    <span className={i.e > now + 0.1 ? 'is-ahead' : ''} style={{ left: `${pc(i.s)}%`, width: `${pc(i.e) - pc(i.s)}%`, '--s': pc(i.s), '--e': pc(i.e), '--done': `${Math.min(1, (now - i.s) / (i.e - i.s)) * 100}%` }}><i /></span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-h">
      <div className="wrap split">
        <h2 id="skills-h">Skills and tools</h2>
        <p>Each group links to the work where I used it.</p>
      </div>
      <div className="wrap">
        <ul className="table">
          {c.skills.map((s) => (
            <li key={s.group}>
              <h3>{s.group}</h3>
              <ul className="tools">{s.tools.map((t) => { const Icon = toolIcon[t]; return <li key={t}>{Icon && <Icon aria-hidden="true" />}{t}</li>; })}</ul>
              <p className="table__used">{s.used.map(([l, h]) => <a key={l} className="link" href={h}>{l}</a>)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="awards" aria-labelledby="awards-h">
      <div className="wrap split">
        <h2 id="awards-h">Award and workshops</h2>
        <ul>
          {c.achievements.map((a) => (
            <li key={a.title} className={a.lead ? 'is-lead' : ''}>
              <h3>{a.title}</h3><p>{a.org}{a.note && <span>{a.note}</span>}</p><p className="awards__when">{a.kind}, {a.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <figure className="reveal"><Picture id="portrait-dark" alt="Sachin looking up out of shadow, with face paint on one cheek" sizes="(min-width: 66rem) 40vw, 100vw" /></figure>
      <div className="about__text">
        <h2 id="about-h">About me</h2>
        <p className="serif">I started by making photographs, videos and social content for real businesses. That taught me how people actually respond to visual communication.</p>
        <p>Then came the degree. Electronics gave me a different habit: trace the signal, find where it breaks, fix that. I bring both habits to product design, where I enjoy turning complex problems into simple interfaces.</p>
        <p>Leading the media team added the part you can’t practise alone, which is getting a group of people to finish something together, on time.</p>
        <p>I live in Dharwad. I like working where technology meets visual creativity, and I would rather show you a working thing than describe one.</p>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { window.location.href = `mailto:${c.profile.email}`; }
  };
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap contact__grid">
        <div>
          <h2 id="contact-h">Write to me</h2>
          <p>I’m open to internships in engineering, software and product design. Tell me what you’re building and how I can help.</p>
          <a className="contact__mail" href={`mailto:${c.profile.email}`}>{c.profile.email.split('@')[0]}<wbr />@gmail.com</a>
          <div className="contact__actions">
            <button type="button" className="btn btn--light" onClick={copy}><span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>{copied ? <Checkmark size={16} /> : <Copy size={16} />}</button>
            <a className="btn btn--line" href={c.profile.resume} target="_blank" rel="noreferrer"><span>View resume</span><ArrowRight size={16} /></a>
            <a className="btn btn--line" href={c.profile.resume} download="Sachin-Ballari-Resume.pdf"><span>Download resume</span><Download size={16} /></a>
          </div>
        </div>
        <ul className="contact__links">
          {c.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer"><b>{s.label}</b><span>{s.handle}</span><Launch size={16} /></a></li>)}
        </ul>
      </div>
      <footer className="wrap foot"><p>© 2026 Sachin Ballari</p><p>{c.profile.location}</p><a href="#top">Back to top<ArrowUp size={16} /></a></footer>
    </section>
  );
}

export default function App() {
  const [viewer, setViewer] = useState(null);
  const open = (label, items, index) => setViewer({ label, items, index });

  // A link to a collapsed project opens it before scrolling there.
  useEffect(() => {
    const reveal = () => {
      const el = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1));
      if (el?.tagName !== 'DETAILS' || el.open) return;
      el.open = true;
      // Opening changes the page height and triggers a measure, which would cancel a scroll started now.
      window.setTimeout(() => el.scrollIntoView(), 150);
    };
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);
  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Academics />
        <Engineering />
        <Design />
        <Creative open={open} />
        <Leadership />
        <Journey />
        <Skills />
        <Achievements />
        <About />
        <Contact />
      </main>
      <Lightbox set={viewer} onMove={(index) => setViewer((v) => ({ ...v, index }))} onClose={() => setViewer(null)} />
    </>
  );
}
