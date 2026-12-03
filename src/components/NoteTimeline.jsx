import { INGREDIENTS } from '../data/ingredients.js';
import Reveal from './Reveal.jsx';

const STAGES = [
  ['Top notes', 'First impression, roughly the first 15 minutes.'],
  ['Heart notes', 'The main character, over the next few hours.'],
  ['Base notes', 'What lingers on skin and clothes.'],
];

export default function NoteTimeline({ p }) {
  return (
    <ol className="timeline">
      {STAGES.map(([title, when], i) => (
        <li key={title}>
          <Reveal className="timeline__row">
            <div>
              <h3>{title}</h3>
              <p className="muted">{when}</p>
            </div>
            <dl>
              {p.notes[i].split(', ').map((n) => (
                <div key={n}><dt>{n[0].toUpperCase() + n.slice(1)}</dt><dd>{INGREDIENTS[n.toLowerCase()]}</dd></div>
              ))}
            </dl>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
