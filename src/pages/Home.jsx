import { useEffect, useRef, useState } from 'react';
import Air from '../components/Air.jsx';
import Care from '../components/Care.jsx';
import List from '../components/List.jsx';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import { PRODUCTS, money } from '../data/products.js';

export default function Home() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const chapters = useRef([]);
  const p = PRODUCTS[active];

  // The chapter crossing the middle of the screen drives the pinned bottle.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); }), { rootMargin: '-50% 0px -50% 0px' });
    chapters.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className={`hero${paused ? ' paused' : ''}`}>
        <Air scent={PRODUCTS[0].slug} paused={paused} />
        <div className="container hero__grid">
          <div className="rise">
            <h1>Ten famous scents</h1>
            <p className="lead">Well-known fragrances, side by side.</p>
            <button type="button" className="btn btn--solid" onClick={() => document.getElementById('ten').scrollIntoView({ behavior: 'smooth' })}>Shop the ten</button>
          </div>
          <div className="hero__bottles">
            {[6, 0, 5].map((n, i) => <a key={n} href={`#/${PRODUCTS[n].slug}`} className={`hero__bottle hero__bottle--${i}`}><Photo p={PRODUCTS[n]} sizes="(min-width: 60rem) 20vw, 40vw" eager /></a>)}
          </div>
        </div>
        <button type="button" className="link hero__pause" onClick={() => setPaused(!paused)}>{paused ? 'Play motion' : 'Pause motion'}</button>
      </section>

      <section className="story" id="ten" aria-label="The ten scents" style={{ '--scent': `var(--scent-${p.slug})` }}>
        {/* the track confines the sticky photo to this section */}
        <div className="story__track" aria-hidden="true">
          <div className="story__stage">
            <div className="glow" />
            <div key={p.slug} className="story__object"><Photo p={p} sizes="40vw" /></div>
          </div>
        </div>
        {PRODUCTS.map((q, i) => (
          <article key={q.slug} className={`chapter${i === active ? ' is-active' : ''}`} data-i={i} ref={(el) => { chapters.current[i] = el; }} style={{ '--scent': `var(--scent-${q.slug})` }}>
            <div className="container">
              <div className="chapter__text">
                <h2>{q.name}</h2>
                <p className="house">by {q.house}</p>
                <p className="lead">{q.line}</p>
                <p className="chapter__notes">{q.notes.join(', ')}</p>
                <p className="price">From {money(q.price)}</p>
                <a className="btn" href={`#/${q.slug}`}>View {q.name}</a>
              </div>
              <Photo p={q} className="chapter__photo" sizes="100vw" />
            </div>
          </article>
        ))}
      </section>

      <section className="section">
        <Reveal className="container">
          <h2>All ten, by price</h2>
          <List items={[...PRODUCTS].sort((a, b) => a.price - b.price)} detail={(q) => q.notes.join(', ')} />
        </Reveal>
      </section>
      <Care />
    </>
  );
}
