import { money } from '../data/products.js';
import { url } from '../lib/images.js';

export default function List({ items, detail }) {
  return (
    <ul className="ruled list">
      {items.map((p) => (
        <li key={p.slug}>
          <a href={`#/${p.slug}`}>{p.name}</a>
          <span className="muted">{detail(p)}</span>
          <span className="num">From {money(p.price)}</span>
          <img className="peek" src={url(p, 960)} alt="" loading="lazy" />
        </li>
      ))}
    </ul>
  );
}
