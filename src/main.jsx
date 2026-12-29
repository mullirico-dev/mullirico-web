import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import App from './App';
import { pageForPath } from './seo';
import './index.css';

const container = document.getElementById('root');
const page = pageForPath(window.location.pathname);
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
