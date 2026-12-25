import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import * as c from './data/content';
import FilmStrip from './components/FilmStrip';
import Header from './components/Header';
import Icon from './components/Icon';
import Invite from './components/Invite';
import Lightbox from './components/Lightbox';
import Picture, { ratio } from './components/Picture';
import ProjectIndex from './components/ProjectIndex';
import SignalDemo from './components/SignalDemo';
import SignalPath from './components/SignalPath';
import ToolLogo, { LogoPaint } from './components/ToolLogo';

const away = { target: '_blank', rel: 'noreferrer' };

function Head({ id, title, children }) {
  return <header className="head"><h2 id={`${id}-h`}>{title}</h2>{children && <p>{children}</p>}</header>;
}

function Section({ id, title, lede, className = '', children }) {
  return (
    <section id={id} className={`sec ${className}`} aria-labelledby={`${id}-h`}>
      <Head id={id} title={title}>{lede}</Head>
      {children}
    </section>
  );
}

function Home() {
  return (
    <section id="top" className="home" aria-labelledby="name">
      <div className="home__in">
        <div className="home__text">
          <h1 id="name">Sachin Ballari</h1>
          <p className="home__role">Electronics and Communication Engineering student at SDMCET, Dharwad</p>
          <p className="home__intro">I build embedded and computer-vision projects, design digital products, and lead my college’s media team. I graduate in June 2027.</p>
          <div className="actions">
            <a className="btn" href={c.profile.resume} {...away}>View resume<Icon name="ExternalLink" size={18} /></a>
            <a className="btn btn--soft" href="#engineering">See engineering projects</a>
          </div>
        </div>
        <div className="home__photo"><Picture id="cut-colour" alt="Sachin Ballari in a black shirt, wearing his college lanyard" sizes="(min-width: 64rem) 560px, 90vw" eager /></div>
      </div>
      <ul className="areas">
        {c.areas.map((s) => <li key={s.label}><a href={s.href}><Icon name={s.icon} size={24} tone={s.tone} /><span><b>{s.label}</b><small>{s.text}</small></span></a></li>)}
      </ul>
    </section>
  );
}

// Content behind a View button. It stays in the page's HTML, so search engines and visitors without JavaScript still get it.
function Panel({ id, open, children }) {
  return <div id={id} className={`panel${open ? ' is-open' : ''}`} tabIndex={-1}>{children}</div>;
}

function More({ panel, open, onToggle, show, hide }) {
  return <button type="button" className="btn btn--soft more-btn" aria-expanded={open} aria-controls={panel} onClick={() => onToggle(panel)}>{open ? hide : show}<Icon name="ChevronRight" size={18} /></button>;
}

// Pictures keep their own proportions; each row shares one height.
function Rows({ rows, label, open, className = '' }) {
  const all = rows.flat();
  return rows.map((row, r) => {
    const sum = row.reduce((t, p) => t + ratio(p.id), 0);
    return (
      <ul className={`row ${className}`} key={r}>
        {row.map((p) => (
          <li key={p.id} style={{ '--r': ratio(p.id) }} className={ratio(p.id) <= 1 ? 'is-tall' : ''}>
            <button type="button" onClick={() => open(label, all, all.indexOf(p))} aria-label={`Open: ${p.alt}`}>
              <Picture id={p.id} alt={p.alt} sizes={`(min-width: 48rem) ${Math.ceil((ratio(p.id) / sum) * 80)}vw, 100vw`} />
            </button>
            {p.cap && <p className="note">{p.cap}</p>}
          </li>
        ))}
      </ul>
    );
  });
}

function Academics({ open }) {
  const [award, ...workshops] = c.achievements;
  return (
    <Section id="academics" title="Academics" lede="I’m in the fourth year of my degree. It taught me to work out what each part has to do, then make the parts work together.">
      <div className="acad">
        <div>
          <h3 className="sub">Education</h3>
          <dl className="list">
            {c.academics.map((f) => <div key={f.term}><dt>{f.term}</dt><dd>{f.detail}{f.note && <span>{f.note}</span>}</dd></div>)}
          </dl>
        </div>
        <div id="awards">
          <h3 className="sub">Award and workshops</h3>
          <div className="card award"><Icon name="Trophy" size={28} tone="yellow" /><div><h4>{award.title}</h4><p>{award.note}. {award.org}, {award.year}.</p></div></div>
          <ul className="list">{workshops.map((a) => <li key={a.title}><b>{a.title}</b><span>{a.org}</span><time>{a.year}</time></li>)}</ul>
        </div>
      </div>
      <Rows rows={[c.campus]} label="On campus" open={open} className="row--campus" />
      <p className="note">On campus at SDMCET. Frames from my own short films.</p>
    </Section>
  );
}

function Spec({ rows }) {
  return <dl className="spec">{rows.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>;
}

function Project({ p, sound, setSound }) {
  return (
    <article className="card project" id={p.id}>
      <div className="project__head"><h3>{p.title}</h3><p>{p.problem}</p></div>
      <SignalDemo path={p.path} label={`How the ${p.short} works`} sound={sound} setSound={setSound} />
      <div className="project__foot">
        <div><h4>What I did</h4><ul>{p.contribution.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <Spec rows={[['When', p.date], ['Hardware', p.hardware], ['Software', p.software]]} />
      </div>
    </article>
  );
}

function Engineering({ shown, toggle }) {
  const [sound, setSound] = useState(false);
  const [first, ...rest] = c.engineering;
  const open = shown.includes('more-engineering');
  return (
    <Section id="engineering" title="Engineering projects" lede="Hardware that senses something, and code that decides what to do about it.">
      <Project p={first} sound={sound} setSound={setSound} />
      <Panel id="more-engineering" open={open}>
        {rest.map((p) => <Project key={p.id} p={p} sound={sound} setSound={setSound} />)}
        <div className="list list--open">
          {c.engineeringMore.map((p) => (
            <details key={p.id} id={p.id}>
              <summary><span><b>{p.title}</b><small>{p.kind}</small></span><Icon name="ChevronRight" /></summary>
              <div className="more">
                <p>{p.summary}</p>
                <SignalPath path={p.path} label={`How the ${p.title} works`} />
                <Spec rows={[['Built with', p.stack]]} />
                {p.link && <a className="btn btn--soft" href={p.link.href} {...away}>{p.link.label}<Icon name="ExternalLink" size={18} /></a>}
              </div>
            </details>
          ))}
        </div>
      </Panel>
      <More panel="more-engineering" open={open} onToggle={toggle} show={`View all ${c.engineering.length + c.engineeringMore.length} engineering projects`} hide="Show fewer projects" />
    </Section>
  );
}

function Cover({ panel, open, onToggle, title, text, action, children }) {
  return (
    <button type="button" className={`cover${open ? ' is-open' : ''}`} aria-expanded={open} aria-controls={panel} onClick={() => onToggle(panel)}>
      <span className="cover__pic">{children}</span>
      <span className="cover__text"><span><b>{title}</b><small>{text}</small></span><span className="btn btn--soft">{open ? 'Hide' : action}<Icon name="ChevronRight" size={18} /></span></span>
    </button>
  );
}

function Creative({ open, shown, toggle }) {
  const films = shown.includes('more-films');
  const photos = shown.includes('more-photos');
  const drawings = shown.includes('more-drawings');
  const count = c.photoRows.flat().length;
  return (
    <>
      <Section id="creative" title="Film and photography" lede="I started making videos in 2020 and have filmed, photographed and edited for local businesses since 2022.">
        <div className="covers">
          <Cover panel="more-films" open={films} onToggle={toggle} title="Films" text={`${c.films.length} films: events, products and shorts`} action="View films">
            <img src="/media/film/aftermovie.webp" width="960" height="540" alt="" loading="lazy" decoding="async" />
          </Cover>
          <Cover panel="more-photos" open={photos} onToggle={toggle} title="Photographs" text={`${count} photographs: people, events and places`} action="View photos">
            <Picture id="ph-musicians" alt="" sizes="(min-width: 48rem) 45vw, 100vw" />
          </Cover>
        </div>
        <Panel id="more-films" open={films}><FilmStrip onOpen={open} /></Panel>
        <Panel id="more-photos" open={photos}>
          <h3 id="photographs" className="sub">Photographs</h3>
          <Rows rows={c.photoRows} label="Photographs" open={open} />
        </Panel>
        <h3 className="sub">Freelance work</h3>
        <dl className="list">{c.freelance.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.work}</dd></div>)}</dl>
        <div className="actions">
          <a className="btn btn--soft" href="https://www.instagram.com/sachframes/" {...away}>SACHFRAMES on Instagram<Icon name="ExternalLink" size={18} /></a>
          <a className="btn btn--soft" href="https://www.youtube.com/c/SachinSBallari" {...away}>Videos on YouTube<Icon name="ExternalLink" size={18} /></a>
        </div>
      </Section>
      <Section id="sketchbook" title="Sketchbook" lede="I took up portrait drawing in the 2020 lockdown. A face teaches you to look before you make a mark.">
        <Rows rows={[c.drawingStudy]} label="Sketchbook" open={open} className="row--first" />
        <p className="note">Portrait of Mother Teresa, with two details</p>
        <Panel id="more-drawings" open={drawings}>
          <Rows rows={[c.drawingProcess]} label="Sketchbook" open={open} className="row--first" />
          <p className="note">First outline, part-way, finished</p>
          <Rows rows={[c.drawings.slice(0, 8), c.drawings.slice(8)]} label="Sketchbook" open={open} className="row--sheet" />
        </Panel>
        <More panel="more-drawings" open={drawings} onToggle={toggle} show="View more drawings" hide="Show fewer drawings" />
      </Section>
    </>
  );
}

function Leadership() {
  return (
    <Section id="leadership" title="Leading the college media team" lede="I joined as a volunteer in my first semester. I now lead about 25 students covering SDMCET’s technical and cultural events.">
      <figure className="reveal"><div className="reveal__pic"><Picture id="team-stage" alt="Members of an event team together on a stage after a show, with coloured lights and confetti" sizes="(min-width: 64rem) 75vw, 100vw" /></div><figcaption>After the show, with the event team</figcaption></figure>
      <p className="lead__more">We’ve covered events including Fiesta and Insignia. For the Shrishti hackathon I led media coordination, working with around 35 people.</p>
      <ol className="tiles tiles--4">{c.leadership.map((d) => <li key={d.when}><Icon name={d.icon} size={24} tone={d.tone} /><h3>{d.when}</h3><p>{d.what}</p></li>)}</ol>
      <div className="lead__pair">
        <figure className="reveal"><div className="reveal__pic"><Picture id="lead-shooting" alt="Sachin photographing an event, wearing his college lanyard" sizes="(min-width: 48rem) 48vw, 100vw" /></div><figcaption>Covering a college event</figcaption></figure>
        <figure className="reveal"><div className="reveal__pic"><Picture id="crew-night" alt="Four people between studio lights during a night shoot outdoors" sizes="(min-width: 48rem) 30vw, 100vw" /></div><figcaption>Crew on a night shoot</figcaption></figure>
      </div>
    </Section>
  );
}

function Journey() {
  const { from, to, now } = c.axis;
  const pc = (y) => ((y - from) / (to - from)) * 100;
  const years = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
  return (
    <Section id="journey" title="Journey" lede="The degree, the camera and the design work have run side by side.">
      <div className="card chart">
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
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills and tools" lede="Each group links to the work where I used it.">
      <ul className="tiles tiles--3">
        {c.skills.map((s) => (
          <li key={s.group}>
            <Icon name={s.icon} size={24} tone={s.tone} />
            <h3>{s.group}</h3>
            <ul className="tools">{s.tools.map((t) => <li key={t}><ToolLogo name={t} />{t}</li>)}</ul>
            <p className="tiles__links">{s.used.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function About() {
  return (
    <section id="about" className="sec about" aria-labelledby="about-h">
      <div className="about__top">
        <figure className="reveal"><div className="reveal__pic"><Picture id="portrait-dark" alt="Sachin looking up out of shadow, with face paint on one cheek" sizes="(min-width: 64rem) 36vw, 100vw" /></div></figure>
        <div>
          <Head id="about" title="About me">I started by making photographs, videos and social content for real businesses. That taught me how people respond to visual communication.</Head>
          <p>Leading the media team added the part you can’t practise alone, which is getting a group of people to finish something together, on time.</p>
          <p>I live in Dharwad. I like working where technology meets visual creativity, and I would rather show you a working thing than describe one.</p>
        </div>
      </div>
      <ol className="story">
        {c.story.map((s) => (
          <li key={s.when}>
            <div className="story__pic"><Picture id={s.id} alt={s.alt} sizes="(min-width: 64rem) 20vw, (min-width: 48rem) 46vw, 100vw" style={{ objectPosition: s.pos }} /></div>
            <p className="story__when">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p>
          </li>
        ))}
      </ol>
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
    <Section id="contact" title="Write to me" lede="I’m open to internships in engineering, software and product design. Tell me what you’re building and how I can help." className="contact">
      <div className="mail">
        <a href={`mailto:${c.profile.email}`}>{c.profile.email}</a>
        <button type="button" className="btn btn--accent" onClick={copy}><span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span><Icon name={copied ? 'Check' : 'Copy'} size={18} /></button>
      </div>
      <div className="actions">
        <a className="btn" href={c.profile.resume} {...away}>View resume<Icon name="ExternalLink" size={18} /></a>
        <a className="btn btn--soft" href={c.profile.resume} download="Sachin-Ballari-Resume.pdf">Download resume<Icon name="Download" size={18} /></a>
      </div>
      <ul className="list list--links">{c.socials.map((s) => <li key={s.label}><a href={s.href} {...away}><b>{s.label}</b><span>{s.handle}</span><Icon name="ExternalLink" size={18} /></a></li>)}</ul>
      <footer><p>© 2026 Sachin Ballari</p><p>{c.profile.location}</p><a href="#top">Back to top</a></footer>
    </Section>
  );
}

export default function App() {
  const [viewer, setViewer] = useState(null);
  const open = (label, items, index) => setViewer({ label, items, index });

  // Which panels are open. Films and photographs share a spot, so opening one closes the other.
  const [shown, setShown] = useState([]);
  const show = (id) => setShown((all) => [...all.filter((x) => x !== id && !(id === 'more-films' && x === 'more-photos') && !(id === 'more-photos' && x === 'more-films')), id]);
  const toggle = (id) => {
    const closing = shown.includes(id);
    flushSync(() => (closing ? setShown((all) => all.filter((x) => x !== id)) : show(id)));
    window.dispatchEvent(new Event('layoutchange'));
    const panel = document.getElementById(id);
    if (!closing) panel.focus({ preventScroll: true });
    // Closing a long panel would otherwise leave the visitor somewhere further down the page.
    const button = document.querySelector(`[aria-controls="${id}"]`);
    const goal = closing ? button : panel;
    const box = goal.getBoundingClientRect();
    if (closing ? box.top < 80 || box.bottom > window.innerHeight : id !== 'more-engineering' && id !== 'more-drawings') goal.scrollIntoView({ block: closing ? 'center' : 'start' });
  };

  // A link to something inside a closed panel or project opens it before scrolling there.
  useEffect(() => {
    const reveal = (hash, behavior) => {
      const el = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!el) return;
      const panel = el.closest('.panel:not(.is-open)');
      const folded = el.tagName === 'DETAILS' && !el.open;
      if (!panel && !folded && behavior !== 'instant') return;
      if (panel) { flushSync(() => show(panel.id)); window.dispatchEvent(new Event('layoutchange')); }
      if (folded) el.open = true;
      // Opening changes the page height and triggers a measure, which would cancel a scroll started now.
      window.setTimeout(() => el.scrollIntoView({ behavior }), 150);
      // Fonts and motion can still move the page after a jump, so line it up once more unless the visitor has moved on.
      if (behavior === 'instant') {
        let moved = false;
        const note = () => { moved = true; };
        ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => window.addEventListener(t, note, { once: true, passive: true }));
        window.setTimeout(() => { if (!moved) el.scrollIntoView({ behavior }); }, 1200);
      }
    };
    const onHash = () => reveal(window.location.hash, 'auto');
    // Clicking the same link twice doesn't change the hash, so listen for the click too.
    const onClick = (e) => { const a = e.target.closest?.('a[href^="#"]'); if (a && a.hash === window.location.hash) reveal(a.hash, 'auto'); };
    // On arrival, jump: a smooth scroll would be cut off while the page is still settling.
    window.setTimeout(() => reveal(window.location.hash, 'instant'), 0);
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('hashchange', onHash); document.removeEventListener('click', onClick); };
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <LogoPaint />
      <Header />
      <main id="main" tabIndex={-1}>
        <Home />
        <Academics open={open} />
        <Engineering shown={shown} toggle={toggle} />
        <Skills />
        <Section id="design" title="Product design" lede="I research, map flows, prototype and build design systems. I also write code, so I design with a working build in mind."><ProjectIndex /></Section>
        <Creative open={open} shown={shown} toggle={toggle} />
        <Leadership />
        <Journey />
        <About />
        <Contact />
      </main>
      <Invite />
      <Lightbox set={viewer} onMove={(index) => setViewer((v) => ({ ...v, index }))} onClose={() => setViewer(null)} />
    </>
  );
}
