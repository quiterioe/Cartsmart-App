import { useEffect, useState } from 'react';
import Home from './Home.jsx';
import AppDemo from './AppDemo.jsx';
import AccountPage from './AccountPage.jsx';
import Logo from './Logo.jsx';

function readRoute() {
  const h = window.location.hash.replace(/^#\/?/, '');
  const [page, sub] = h.split('/');
  if (page === 'app' || page === 'account') return { page, sub };
  return { page: 'home', sub: null };
}

export default function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash;
      if (h.startsWith('#/') || h === '') {
        setRoute(readRoute());
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (page, sub) => {
    window.location.hash = page === 'home' ? '#/' : `#/${page}${sub ? '/' + sub : ''}`;
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="wrap top__inner">
          <a className="logo" href="#/" aria-label="Cartsmart home">
            <Logo size={40} />Cartsmart
          </a>
          <nav aria-label="Main">
            <a href="#/" aria-current={route.page === 'home' ? 'page' : undefined}>Home</a>
            <a href="#/app" aria-current={route.page === 'app' ? 'page' : undefined}>Try the app</a>
            <a href="#/account" aria-current={route.page === 'account' ? 'page' : undefined}>Account</a>
          </nav>
        </div>
      </header>
      <main id="main">
        {route.page === 'home' && <Home go={go} />}
        {route.page === 'app' && <AppDemo key={route.sub || 'home'} initialScreen={route.sub || 'home'} />}
        {route.page === 'account' && <AccountPage />}
      </main>
      <footer className="foot">
        <div className="wrap foot__inner">
          <p><strong>Cartsmart</strong> · Windsor, Connecticut</p>
          <p>Help: support@cartsmart.app · Report a wrong price in the app</p>
          <p className="muted">A BIS 375 student project by Eric Quiterio. Prices shown are demo data.</p>
        </div>
      </footer>
    </>
  );
}
