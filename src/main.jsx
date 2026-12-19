import { inject } from '@vercel/analytics';
import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');
const page = /^\/menu\/?$/.test(window.location.pathname) ? 'menu' : 'home';
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
);

// Production HTML is prerendered, so hydrate; the dev server serves an
// empty root, so fall back to a client render there.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

// Count public café visits separately from previews and development sessions.
if (
  import.meta.env.PROD &&
  ['mullirico.com', 'www.mullirico.com'].includes(window.location.hostname)
) {
  inject({
    beforeSend(event) {
      const url = new URL(event.url);
      url.search = '';
      url.hash = '';
      return { ...event, url: url.toString() };
    },
  });
}
