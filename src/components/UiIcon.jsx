/** 24×24 stroke icons — same weight as the cart / header controls. */
const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' };

const paths = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="5.75" {...STROKE} />
      <path d="M15.2 15.2 20 20" {...STROKE} />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.25" r="3.25" {...STROKE} />
      <path d="M6.5 19c0-3.03 2.46-5.5 5.5-5.5s5.5 2.47 5.5 5.5" {...STROKE} />
    </>
  ),
  bag: (
    <>
      <path d="M8 9V7.5A4 4 0 0 1 12 3.5a4 4 0 0 1 4 4V9" {...STROKE} />
      <path d="M6 9h12l-1.1 11H7.1L6 9Z" {...STROKE} />
    </>
  ),
};

export default function UiIcon({ name, className = 'ui-icon' }) {
  const body = paths[name];
  if (!body) return null;
  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      {body}
    </svg>
  );
}