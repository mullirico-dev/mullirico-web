import FloatingHeader from './components/FloatingHeader';
import SiteFooter from './components/SiteFooter';
import Home from './pages/Home';
import Menu from './components/Menu';

function App({ page = 'home' }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <FloatingHeader isMenu={page === 'menu'} />
      <main id="main">{page === 'menu' ? <Menu /> : <Home />}</main>
      <SiteFooter />
    </div>
  );
}

export default App;
