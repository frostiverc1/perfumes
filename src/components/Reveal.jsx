// Content starts visible; only what is below the fold is hidden and then revealed once.
export default function Reveal({ className = '', children, ...rest }) {
  const ref = (el) => {
    if (!el || el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('waiting');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.remove('waiting'); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  };
  return <div ref={ref} className={`reveal ${className}`} {...rest}>{children}</div>;
}
