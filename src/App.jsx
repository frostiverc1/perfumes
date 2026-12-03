import { useEffect } from 'react';
import Account from './components/Account.jsx';
import Footer from './components/Footer.jsx';
import { BRAND, PRODUCTS } from './data/products.js';
import { CLERK_KEY } from './lib/auth.js';
import { useCart } from './lib/cartStore.js';
import useRoute from './lib/useRoute.js';
import Cart from './pages/Cart.jsx';
import Home from './pages/Home.jsx';
import Product from './pages/Product.jsx';

export default function App() {
  const route = useRoute();
  const lines = useCart();
  const p = PRODUCTS.find((x) => x.slug === route);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  useEffect(() => { document.title = p ? `${p.name} | ${BRAND}` : route === 'cart' ? `Cart | ${BRAND}` : `${BRAND}: ten perfumes`; }, [route, p]);
  return (
    <>
      <button type="button" className="skip" onClick={() => document.getElementById('main').focus()}>Skip to content</button>
      <header className="masthead">
        <div className="container masthead__row">
          <a href="#/">The ten</a>
          <a className="wordmark" href="#/">{BRAND}</a>
          <div className="masthead__end">
            {CLERK_KEY && <Account />}
            <a href="#/cart">Cart <span key={count} className="num bump">({count})</span></a>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {p ? <Product key={p.slug} p={p} /> : route === 'cart' ? <Cart /> : <Home />}
      </main>
      <Footer />
    </>
  );
}
