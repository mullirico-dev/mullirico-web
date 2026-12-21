import { useEffect, useState } from 'react';
import { applyChoice, eligible, preference } from '../analytics';

export default function AnalyticsChoice() {
  const [mode, setMode] = useState('hidden');
  useEffect(() => {
    if (!eligible()) return;
    function sync(event) {
      // The first pageshow may arrive after a visitor opens preferences.
      // Only a restored history entry needs to reread the saved choice.
      if (event?.type === 'pageshow' && !event.persisted) return;
      if (
        event?.type === 'storage' &&
        event.key &&
        event.key !== 'mullirico.analytics.v1'
      )
        return;
      const value = preference();
      applyChoice(value === 'yes', false);
      setMode(value ? 'link' : 'ask');
    }
    sync();
    window.addEventListener('pageshow', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', sync);
    };
  }, []);
  if (mode === 'hidden') return null;
  function choose(value) {
    applyChoice(value);
    setMode('link');
  }
  return (
    <>
      <button
        type="button"
        className="analytics-link"
        aria-expanded={mode === 'ask'}
        onClick={() => setMode('ask')}
      >
        Analytics preferences
      </button>
      {mode === 'ask' && (
        <aside
          className="analytics-choice"
          aria-label="Optional website analytics"
        >
          <p>
            May we use Google Analytics cookies to count visits and see which
            menu photos you open? You can change your choice in the footer.
          </p>
          <button type="button" onClick={() => choose(false)}>
            No thanks
          </button>
          <button type="button" onClick={() => choose(true)}>
            Allow analytics
          </button>
        </aside>
      )}
    </>
  );
}
