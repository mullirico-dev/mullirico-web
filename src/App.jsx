import FloatingHeader from './components/FloatingHeader';
import SiteFooter from './components/SiteFooter';
import SocialPrivacy from './pages/SocialPrivacy';
import Home from './pages/Home';
import Menu from './components/Menu';

function App({ page = 'home' }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <FloatingHeader page={page} />
      <main id="main">
        {page === 'home' ? (
          <Home />
        ) : page === 'menu' ? (
          <Menu />
        ) : (
          <SocialPrivacy deletion={page === 'deletion'} />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
