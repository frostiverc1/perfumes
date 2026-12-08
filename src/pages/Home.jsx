import HeroSabaudia from '../components/HeroSabaudia.jsx';
import { LINES, PRODUCTS } from '../data/products.js';
import Collection from './Collection.jsx';

const RITUAL = [
  ['I. Cleanse', 'Sabaudia Underarm Shampoo.'],
  ['II. Protect', 'Sabaudia Natural Mineral Deodorant on clean, dry skin.'],
  ['III. Scent', 'Sabaudia Body Deodorant Fragrance to finish.'],
];

export default function Home() {
  return (
    <>
      <HeroSabaudia />
      <div className="home-below">
      <ul className="container lines" id="reviews">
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
      <section className="section ritual">
        <div className="container">
          <h2 className="title">The Sabaudia ritual.</h2>
          <ol>{RITUAL.map(([step, text]) => <li key={step}><h3>{step}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>
      </div>
    </>
  );
}
