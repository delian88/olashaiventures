import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

function AnimatedCounter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const startTime = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}+</span>;
}

export default function FactsSection({ facts }) {
  return (
    <section className="facts-modern my-4" aria-label="Company Milestones">
      <div className="container">
        <div className="row g-4">
          {facts.map((fact, idx) => (
            <div key={fact.label} className="col-sm-6 col-xl-3">
              <Reveal variant="zoom" delay={idx * 90} className="h-100">
                <div className="fact-glass-card h-100">
                  <div className="fact-icon-wrap">
                    <i className={`fa ${fact.icon}`} aria-hidden="true" />
                  </div>
                  <p className="display-5 fw-bold text-white mb-1">
                    <AnimatedCounter target={fact.value} />
                  </p>
                  <span className="text-white-50 fw-medium">{fact.label}</span>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
