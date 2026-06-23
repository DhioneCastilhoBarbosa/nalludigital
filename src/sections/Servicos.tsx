import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { WhatsAppLink } from '../components/WhatsAppLink';
import { SectionTag } from '../components/SectionTag';

const STAGGER_MS = 550;

const iconProps = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const services: {
  title: string;
  servico: string;
  subtitle: string;
  features: string[];
  icon: ReactNode;
}[] = [
  {
    title: 'Criação de Artes',
    servico: 'artes',
    subtitle: 'Design estratégico que gera engajamento',
    features: ['Posts e stories', 'Identidade visual do feed', 'Criativos para anúncios', 'Templates personalizados'],
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    title: 'Gravação de Conteúdos',
    servico: 'video',
    subtitle: 'Conteúdo audiovisual de alto impacto',
    features: ['Gravação profissional', 'Edição criativa', 'Vídeos institucionais', 'Conteúdo para redes'],
    icon: (
      <svg {...iconProps}>
        <path d="M15 10l4.5-2.7A1 1 0 0 1 21 8.2v7.6a1 1 0 0 1-1.5.9L15 14" />
        <rect x="3" y="7" width="12" height="10" rx="2" />
      </svg>
    ),
  },
  {
    title: 'Criação de Sites',
    servico: 'site',
    subtitle: 'Sites modernos que convertem',
    features: ['Sites institucionais', 'Landing pages', 'Design responsivo', 'Performance otimizada'],
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="4" width="20" height="14" rx="2" />
        <path d="M2 8h20" />
        <path d="M8 21h8" />
        <path d="M12 18v3" />
      </svg>
    ),
  },
  {
    title: 'Criação e Integração de API',
    servico: 'api',
    subtitle: 'Conecte sistemas e automatize processos',
    features: ['APIs REST personalizadas', 'Integração com plataformas', 'Documentação técnica', 'Automação de fluxos'],
    icon: (
      <svg {...iconProps}>
        <path d="M8 9l-3 3 3 3" />
        <path d="M16 9l3 3-3 3" />
        <path d="M14 4l-4 16" />
      </svg>
    ),
  },
];

function ServiceIcon({ children }: { children: ReactNode }) {
  return (
    <div
      className="w-16 h-16 rounded-full flex items-center justify-center text-[#4A4A4A] flex-shrink-0"
      style={{ background: 'rgba(155, 135, 196, 0.18)' }}
    >
      {children}
    </div>
  );
}

export function Servicos() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="servicos" className="section-padding bg-bg">
      <div className="container-site">
        <SectionTag className="mb-6">O que fazemos</SectionTag>

        <h2
          className="font-bold text-text mb-12 max-w-xl"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          data-animate
        >
          Soluções completas para marcas que querem crescer.
        </h2>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`service-card bg-white rounded-2xl p-7 border border-gray-100 flex flex-col gap-4 ${
                inView ? 'is-visible' : ''
              }`}
              style={inView ? { animationDelay: `${i * STAGGER_MS}ms` } : undefined}
            >
              <ServiceIcon>{service.icon}</ServiceIcon>
              <div>
                <h3 className="font-bold text-text text-lg">{service.title}</h3>
                <p className="text-text-muted text-sm mt-1">{service.subtitle}</p>
              </div>
              <ul className="flex flex-col gap-2 flex-1">
                {service.features.map((f) => (
                  <li key={f} className="text-sm text-text-muted flex gap-2">
                    <span className="text-accent">•</span> {f}
                  </li>
                ))}
              </ul>
              <WhatsAppLink
                options={{ servico: service.servico }}
                className="text-primary font-medium text-sm no-underline hover:underline mt-2"
              >
                Saiba mais →
              </WhatsAppLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
