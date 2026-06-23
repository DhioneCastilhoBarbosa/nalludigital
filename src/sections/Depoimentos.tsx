import { useEffect, useRef, useState } from 'react';
import { SectionTag } from '../components/SectionTag';

const testimonials = [
  {
    text: '"A Nallu Digital transformou a forma como nos comunicamos. Resultado rápido e profissional."',
    name: 'Maithê Store',
    role: 'Identidade Visual',
  },
  {
    text: '"Site entregue no prazo, com design moderno e que realmente converte."',
    name: 'Studio Pérola',
    role: 'Criação de Site',
  },
  {
    text: '"Conteúdo estratégico que aumentou nosso engajamento em poucas semanas."',
    name: 'Boutique Estela',
    role: 'Gestão de Redes Sociais',
  },
  {
    text: '"As artes ficaram lindas e alinhadas com a nossa marca. Recomendo de olhos fechados."',
    name: 'Sabor & Arte',
    role: 'Artes para Redes Sociais',
  },
  {
    text: '"Os vídeos trouxeram muito mais autoridade para a clínica. Superou nossas expectativas."',
    name: 'Clínica Viva Bem',
    role: 'Produção de Vídeos',
  },
  {
    text: '"Profissionalismo do início ao fim. A identidade visual ficou exatamente como imaginávamos."',
    name: 'Ateliê Flor de Lis',
    role: 'Identidade Visual',
  },
  {
    text: '"Depois que a Nallu assumiu nossas redes, as vendas online cresceram de forma consistente."',
    name: 'Casa Nativa Decorações',
    role: 'Gestão de Redes Sociais',
  },
];

const GAP = 20;
const INTERVAL_MS = 5500;
const TRANSITION_MS = 1200;

function getVisibleCount(width: number) {
  if (width < 768) return 1;
  if (width < 1024) return 2;
  return 3;
}

function TestimonialCard({ text, name, role }: (typeof testimonials)[number]) {
  return (
    <div className="bg-white rounded-2xl p-7 flex flex-col gap-4 shadow-[0_2px_12px_rgba(0,0,0,0.05)] h-full min-h-[240px]">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, j) => (
          <span key={j} className="text-accent text-lg">
            ★
          </span>
        ))}
      </div>
      <p className="text-text italic leading-relaxed flex-1 text-sm sm:text-base">{text}</p>
      <div>
        <p className="font-semibold text-text text-sm">{name}</p>
        <p className="text-text-muted text-xs">{role}</p>
      </div>
    </div>
  );
}

export function Depoimentos() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animate, setAnimate] = useState(true);
  const [visibleCount, setVisibleCount] = useState(3);
  const [slideWidth, setSlideWidth] = useState(0);

  const loopItems = [...testimonials, ...testimonials.slice(0, visibleCount)];

  useEffect(() => {
    const updateLayout = () => {
      const container = containerRef.current;
      if (!container) return;

      const count = getVisibleCount(container.offsetWidth);
      setVisibleCount(count);
      setSlideWidth((container.offsetWidth - GAP * (count - 1)) / count);
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  useEffect(() => {
    setActive(0);
    setAnimate(false);
    requestAnimationFrame(() => setAnimate(true));
  }, [visibleCount]);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActive((prev) => prev + 1);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (active !== testimonials.length) return;

    const timeout = window.setTimeout(() => {
      setAnimate(false);
      setActive(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
    }, TRANSITION_MS);

    return () => window.clearTimeout(timeout);
  }, [active]);

  const activeDot = active % testimonials.length;

  const goTo = (index: number) => {
    if (index === activeDot) return;
    setActive(index);
  };

  return (
    <section className="section-padding bg-bg">
      <div className="container-site">
        <SectionTag className="mb-6">Depoimentos</SectionTag>

        <h2
          className="font-bold text-text mb-12"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          data-animate
        >
          Quem trabalhou comigo recomenda.
        </h2>

        <div
          ref={containerRef}
          className="overflow-hidden"
          data-animate
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex"
            style={{
              gap: GAP,
              transform: `translateX(-${active * (slideWidth + GAP)}px)`,
              transition: animate ? `transform ${TRANSITION_MS}ms ease-in-out` : 'none',
            }}
          >
            {loopItems.map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                style={{ flex: `0 0 ${slideWidth}px`, width: slideWidth }}
              >
                <TestimonialCard {...t} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-4">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir para depoimento de ${t.name}`}
              aria-current={activeDot === i ? 'true' : undefined}
              className={`rounded-full transition-all cursor-pointer ${
                activeDot === i
                  ? 'w-2.5 h-2.5 bg-primary'
                  : 'w-2 h-2 bg-gray-300 hover:bg-primary/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
