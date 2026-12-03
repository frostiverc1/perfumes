import { LINES, PRODUCTS } from '../data/products.js';
import { url } from '../lib/images.js';
import Collection from './Collection.jsx';

const RITUAL = [
  ['I. Cleanse', 'Sabaudia Underarm Shampoo.'],
  ['II. Protect', 'Sabaudia Natural Mineral Deodorant on clean, dry skin.'],
  ['III. Scent', 'Sabaudia Body Deodorant Fragrance to finish.'],
];

export default function Home() {
  return (
    <>
      <section className="container hero">
        <div className="hero__art">
          {PRODUCTS.slice(0, 3).map((p) => <img key={p.slug} src={url(p)} alt={p.name} />)}
        </div>
        <div className="hero__text">
          <h1>Clarity,<br />crystallised.</h1>
          <p>Natural Mineral Deodorant, Underarm Shampoo and Body Deodorant Fragrance: three steps to fresh, clean skin.</p>
          <p className="hero__actions">
            <a className="btn btn--light" href="#/sabaudia">Shop the Sabaudia line</a>
            <a className="tap" href="#/story">Our Story</a>
          </p>
        </div>
      </section>
      <ul className="container lines">
        {LINES.map((l) => (
          <li key={l.slug}>
            <a href={`#/${l.slug}`}>
              <h2>{l.name}</h2>
              {l.name !== l.area && <span className="meta">{l.area}</span>}
              <span>{PRODUCTS.filter((p) => p.line === l.slug).map((p) => p.name.replace(`${l.name} `, '')).join(', ')}</span>
            </a>
          </li>
        ))}
      </ul>
      <Collection heading="h2" />
      <section className="section ritual home-ritual">
        <div className="container">
          <h2 className="title">The Sabaudia ritual.</h2>
          <ol>{RITUAL.map(([step, text]) => <li key={step}><h3>{step}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>
    </>
  );
}
