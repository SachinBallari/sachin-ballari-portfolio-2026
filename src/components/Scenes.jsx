import React from 'react';

// The person at the door is the same drawing in every camera scene, so the story reads across the tiles.
const Room = ({ line }) => (
  <>
    <path className="rm-wall" d="M0 0h160v100H0z" /><path className="rm-floor" d="M0 78h160v22H0z" />
    <g className="rm-door"><path d="M104 22h34v56h-34z" /><circle cx="110" cy="52" r="1.8" /></g>
    <path className="rm-window" d="M24 36h26v22H24zM37 36v22M24 47h26" />
    <g className={line ? 'rm-man is-line' : 'rm-man'}>
      <path d="M78 36a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z" /><path d="M76 47c2-3 16-3 18 0l2 5 11-1v5l-15 2v7l4 21h-7l-5-17-4 17h-7l4-21Z" />
    </g>
  </>
);

const wide = { viewBox: '0 0 160 100', className: 'scene', 'aria-hidden': true };
const small = { viewBox: '0 0 96 56', className: 'scene scene--small', 'aria-hidden': true };

const scenes = {
  camera: (
    <svg {...wide}><g className="sc-cam"><Room /></g>
      <path className="sc-corners" d="M10 20V10h10M140 10h10v10M150 80v10h-10M20 90H10V80" />
      <circle className="sc-rec" cx="22" cy="22" r="3.5" /><text x="29" y="25" className="sc-rectext">REC</text>
      <path className="sc-flash" d="M0 0h160v100H0z" />
    </svg>
  ),
  opencv: (
    <svg {...wide}><g className="sc-gray"><Room line /></g>
      <path className="sc-grid" d="M20 0v100M40 0v100M60 0v100M80 0v100M100 0v100M120 0v100M140 0v100M0 20h160M0 40h160M0 60h160M0 80h160" />
      <g className="sc-scan"><path className="sc-scanfade" d="M-24 0h24v100h-24z" /><path className="sc-scanline" d="M0 0v100" /></g>
    </svg>
  ),
  yolo: (
    <svg {...wide}><Room />
      <path className="sc-box" pathLength="1" d="M66 24h44v64H66z" />
      <g className="sc-tag"><path d="M66 11h61v13H66z" /><text x="70" y="20.5">suspicious</text></g>
    </svg>
  ),
  telegram: (
    <svg {...wide}><path className="tg-bg" d="M0 0h160v100H0z" />
      <g className="tg-plane"><path d="M14 86 40 74 30 98l-4-8Z" /></g>
      <g className="tg-card"><rect x="26" y="14" width="108" height="66" rx="10" />
        <svg x="32" y="20" width="96" height="32" viewBox="0 10 160 78" preserveAspectRatio="xMidYMid slice"><Room /></svg>
        <text x="33" y="63" className="tg-title">Security alert</text><text x="33" y="73">Suspicious activity detected</text></g>
      <g className="tg-badge"><circle cx="134" cy="14" r="8" /><text x="134" y="17.5">1</text></g>
    </svg>
  ),
  ultrasonic: (
    <svg {...small}><rect className="ink" x="6" y="16" width="10" height="24" rx="3" /><g className="us-waves"><path d="M24 20q6 8 0 16" /><path d="M34 15q9 13 0 26" /><path d="M44 10q12 18 0 36" /></g><rect className="hit" x="72" y="10" width="14" height="36" rx="3" /></svg>
  ),
  tof: (
    <svg {...small}><rect className="ink" x="6" y="20" width="14" height="16" rx="3" /><path className="tf-beam" pathLength="1" d="M20 28h58" /><circle className="tf-dot" cx="22" cy="28" r="3.5" /><rect className="hit" x="78" y="10" width="8" height="36" rx="3" /></svg>
  ),
  gps: (
    <svg {...small}><path className="gp-map" d="M8 44 30 34l24 10 32-12M20 52l10-18M54 44l8 10M66 39 58 20" /><ellipse className="gp-ring" cx="48" cy="42" rx="12" ry="5" /><path className="gp-pin" d="M48 42c-8-10-11-14-11-20a11 11 0 1 1 22 0c0 6-3 10-11 20Zm0-16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /></svg>
  ),
  motion: (
    <svg {...small}><g className="mo-axis"><path d="M48 8v40M20 48h56" /></g><g className="mo-stick"><path d="M48 48V10" /><circle cx="48" cy="10" r="4.5" /></g><path className="mo-arc" d="M26 18q22-16 44 0M26 18l1-7M26 18l7 0M70 18l-1-7M70 18l-7 0" /></svg>
  ),
  pi: (
    <svg {...wide}><path className="pi-bg" d="M0 0h160v100H0z" /><rect className="pi-board" x="30" y="20" width="100" height="60" rx="6" />
      <path className="pi-pins" d="M38 27h66" /><rect className="pi-chip" x="62" y="40" width="26" height="26" rx="3" /><path className="pi-port" d="M112 34h22v12h-22zM112 54h22v12h-22zM40 72h14v11H40z" />
      <path className="pi-trace" pathLength="1" d="M30 53h32M75 40V28M88 53h24" /><circle className="pi-led" cx="40" cy="40" r="3" />
    </svg>
  ),
  audio: (
    <svg {...small}><path className="ink" d="M8 22h8l11-9v30l-11-9H8z" /><g className="au-waves"><path d="M33 21q5 7 0 14" /><path d="M39 16q9 12 0 24" /></g><g className="au-say"><rect x="48" y="8" width="46" height="26" rx="7" /><text x="71" y="19">Obstacle</text><text x="71" y="28">ahead</text></g></svg>
  ),
  vibration: (
    <svg {...small}><g className="vb-stick"><path className="ink" d="M42 6h12a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H42a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z" /><path className="vb-pole" d="M48 32v22" /></g><g className="vb-lines"><path d="M30 12q-4 7 0 14M22 8q-6 11 0 22M66 12q4 7 0 14M74 8q6 11 0 22" /></g></svg>
  ),
};

export default function Scene({ name }) { return scenes[name]; }
