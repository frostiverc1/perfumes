import { useEffect } from 'react';
import Account from './components/Account.jsx';
import UiIcon from './components/UiIcon.jsx';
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
      <header className={`masthead${isHome ? ' masthead--sabaudia' : ''}`}>
        <div className={`container masthead__row${isHome ? ' masthead__row--sabaudia' : ''}`}>
          {isHome ? (
            <>
              <div className="masthead__start">
                <button type="button" className="icon-btn" aria-label="Menu">
                  <span className="icon-btn__bars" aria-hidden="true" />
                </button>
                <nav className="masthead__links" aria-label="Main">
                  {NAV.map(([to, text]) => {
                    if (to === 'reviews') {
                      return <button key={to} type="button" className="masthead__link" onClick={goReviews}>{text}</button>;
                    }
                    const href = to ? `#/${to}` : '#/';
                    const on = route === to || (to === '' && isHome);
                    return (
                      <a key={to} href={href} className={`masthead__link${on ? ' is-on' : ''}`} aria-current={on ? 'page' : undefined}>
                        {text}
                      </a>
                    );
                  })}
                </nav>
              </div>
              <a className="wordmark wordmark--sabaudia" href="#/" aria-label={BRAND}>
                <span className="wordmark__rule wordmark__rule--top" aria-hidden="true" />
                <span className="wordmark__monogram" aria-hidden="true">NS</span>
                Notre Secret
                <small>New York</small>
                <span className="wordmark__rule wordmark__rule--bottom" aria-hidden="true" />
              </a>
              <div className="masthead__end masthead__end--sabaudia">
                <button type="button" className="icon-btn icon-btn--round" aria-label="Search" onClick={() => { location.hash = '#/shop'; }}>
                  <UiIcon name="search" />
                </button>
                {CLERK_KEY ? <Account /> : (
                  <button type="button" className="icon-btn icon-btn--round" aria-label="Account">
                    <UiIcon name="user" />
                  </button>
                )}
                <a className="icon-btn icon-btn--round bag-badge" href="#/cart" aria-label={`Bag, ${count} items`}>
                  <UiIcon name="bag" />
                  {count > 0 && <span className="bag-badge__count num">{count}</span>}
                </a>
                <a className="btn btn--pill btn--compact" href="#/sabaudia-fragrance">Buy Now</a>
              </div>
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
      <Footer />
    </>
  );
}
