import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-reveal wrapper that stays visible once entered and honors
 * `prefers-reduced-motion: reduce`.
 */
export default function Reveal({ as: Component = 'div', className = '', children }) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (revealed) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <Component
      ref={ref}
      className={`reveal-section ${revealed ? 'is-revealed' : ''} ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
