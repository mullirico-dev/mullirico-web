import FloatingHeader from './components/FloatingHeader';
import SiteFooter from './components/SiteFooter';
import Home from './pages/Home';

function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <FloatingHeader />
      <main id="main">
        <Home />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
