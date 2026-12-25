import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/main.scss';

const root = document.getElementById('root');
// The production build ships prerendered HTML; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);

// Scroll-linked motion is an enhancement, so it loads after the page is usable.
const start = () => import('./motion').then((m) => m.initMotion());
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 2000 });
  else setTimeout(start, 400);
}
