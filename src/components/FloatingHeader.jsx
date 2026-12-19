import { useEffect, useState } from 'react';
import wordmarkEspresso from '../assets/brand/wordmark-cafe-espresso.svg';

// Translucent chrome that materializes once the hero has scrolled by,
// keeping Menu and Plan a visit available as the customer browses.
function FloatingHeader({ isMenu = false }) {
  const [scrolled, setScrolled] = useState(false);
  const shown = isMenu || scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`floating-header${shown ? ' floating-header--shown' : ''}`}
      aria-hidden={shown ? undefined : 'true'}
    >
      <a
        className="floating-header__brand"
        href={isMenu ? '/' : '#top'}
        aria-label={isMenu ? 'MulliRico home' : 'Back to top'}
        tabIndex={shown ? 0 : -1}
      >
        <img
          src={wordmarkEspresso}
          alt="MulliRico"
          width="131"
          height="32"
          loading="lazy"
        />
      </a>
      <nav className="floating-header__links" aria-label="Main navigation">
        <a
          className="floating-header__menu"
          href="/menu/"
          aria-current={isMenu ? 'page' : undefined}
          tabIndex={shown ? 0 : -1}
        >
          Menu
        </a>
        <a
          className="floating-header__cta"
          href={isMenu ? '/#visit' : '#visit'}
          tabIndex={shown ? 0 : -1}
        >
          Plan a visit
        </a>
      </nav>
    </header>
  );
}

export default FloatingHeader;
