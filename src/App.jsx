import { useEffect } from 'react';
import Account from './components/Account.jsx';
import Footer from './components/Footer.jsx';
import { BRAND, LINES, PRODUCTS } from './data/products.js';
import { CLERK_KEY } from './lib/auth.js';
import { useCart } from './lib/cartStore.js';
import useRoute from './lib/useRoute.js';
import Cart from './pages/Cart.jsx';
import Collection from './pages/Collection.jsx';
import Home from './pages/Home.jsx';
import Product from './pages/Product.jsx';
import Story from './pages/Story.jsx';

const NAV = [['', 'Home'], ['sabaudia', 'Fragrance'], ['story', 'About'], ['reviews', 'Reviews']];
const SHOP_NAV = [['', 'Home'], ['shop', 'Shop'], ...LINES.map((l) => [l.slug, l.name]), ['story', 'Our Story']];

export default function App() {
  const route = useRoute();
  const count = useCart().reduce((s, l) => s + l.qty, 0);
  const p = PRODUCTS.find((x) => x.slug === route);
  const line = LINES.find((l) => l.slug === route);
  const name = p?.name ?? line?.name ?? { shop: 'Shop', story: 'Our Story', cart: 'Your bag' }[route];
  useEffect(() => { document.title = name ? `${name} | ${BRAND}` : BRAND; }, [name]);
  useEffect(() => {
    if (route === 'reviews') {
      requestAnimationFrame(() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' }));
    }
  }, [route]);

  const isHome = !p && !line && !['shop', 'story', 'cart'].includes(route);
  const nav = isHome ? NAV : SHOP_NAV;
  const goReviews = () => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' });

  let page = <Home />;
  if (p) page = <Product key={p.slug} p={p} />;
  else if (line || route === 'shop') page = <Collection line={line} />;
  else if (route === 'story') page = <Story />;
  else if (route === 'cart') page = <Cart />;
  else if (route === 'reviews') page = <Home />;

  return (
    <>
      <button type="button" className="skip" onClick={() => document.getElementById('main').focus()}>Skip to content</button>
      <header className={`masthead${isHome ? ' masthead--home' : ''}`}>
        <div className={`container masthead__row${isHome ? ' masthead__row--home' : ''}`}>
          {isHome ? (
            <>
              <a className="wordmark wordmark--home" href="#/" aria-label={BRAND}>
                <span className="wordmark__monogram" aria-hidden="true">NS</span>
                Notre Secret
                <small>New York</small>
              </a>
              <nav className="masthead__nav-home" aria-label="Main">
                <a href="#/shop">Products</a>
                <a href="#/story">About</a>
                <a className="masthead__cart-pill" href="#/cart">
                  Cart <span className="num">({count})</span>
                </a>
              </nav>
            </>
          ) : (
            <>
              <a className="wordmark" href="#/" aria-label={BRAND}>Notre Secret<small>New York</small></a>
              <nav className="menu" aria-label="Main">
                {nav.map(([to, text]) => <a key={to} href={`#/${to}`} aria-current={route === to ? 'page' : undefined}>{text}</a>)}
              </nav>
              <div className="masthead__end">
                {CLERK_KEY && <Account />}
                <a className="bag-link" href="#/cart">Bag <span className="num">({count})</span></a>
              </div>
            </>
          )}
        </div>
      </header>
      <main id="main" tabIndex={-1}>{page}</main>
      {!isHome && <Footer />}
    </>
  );
}
