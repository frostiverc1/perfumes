import { PRODUCTS } from '../data/products.js';
import { url } from '../lib/images.js';

// Sample copy for the design preview: replace with the client's own story before launch.
const VALUES = [
  ['Simple by design', 'A small collection where each product has one clear job, so choosing is easy and shelves stay calm.'],
  ['Made for daily use', 'From the morning shower to the evening tidy-up, these are things meant to be reached for every day.'],
  ['Good to look at', 'Quiet bottles in amber, black and frosted gold that can stay out on the counter.'],
];

export default function Story() {
  return (
    <>
      <section className="banner">
        <h1>A secret worth sharing.</h1>
      </section>
      <section className="container section story">
        <div className="hero__art">
          {PRODUCTS.slice(0, 3).map((p) => <img key={p.slug} src={url(p)} alt={p.name} />)}
        </div>
        <div className="story__text">
          <h2>Born in New York, made for every day.</h2>
          <p>Notre Secret means “our secret”. It began with a simple wish: that the ordinary things we use each day could feel a little more considered.</p>
          <p>The city moves quickly, and our routines have to keep up. We wanted care for the body and the home that is straightforward to use and pleasant to live with.</p>
          <p>Sabaudia came first, as three steps for fresh skin. Clarté, Ortus and Oral Care carry the same idea into the bathroom, the kitchen and the rest of the daily routine.</p>
          {/* <p className="meta">Sample story text for this preview.</p> */}
        </div>
      </section>
      <section className="section ritual">
        <div className="container">
          <h2 className="title">What we care about.</h2>
          <ol>{VALUES.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>
      <section className="container section story__end">
        <h2>Find your everyday.</h2>
        <a className="btn" href="#/shop">Shop the collection</a>
      </section>
    </>
  );
}
