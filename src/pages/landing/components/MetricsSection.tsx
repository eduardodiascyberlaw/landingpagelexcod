import { useRef, useEffect, useState } from 'react';
import { useInView } from 'motion/react';

const stats = [
  { value: 90, suffix: '%', label: 'Reducao de erros em prazos judiciais' },
  { value: 60, suffix: '%', label: 'Menos tempo em tarefas administrativas' },
  { value: 100, suffix: '%', label: 'Conformidade com o RGPD' },
];

function AnimatedCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let current = 0;
    const step = target / 40;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.round(current));
      }
    }, 30);
    return () => clearInterval(interval);
  }, [active, target]);

  return (
    <span className="text-5xl lg:text-6xl font-bold text-[#1e3a5f]">
      {count}{suffix}
    </span>
  );
}

export default function MetricsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} active={isInView} />
              <p className="mt-3 text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
