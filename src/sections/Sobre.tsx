import { SectionTag } from '../components/SectionTag';
import type { ReactNode } from 'react';

const pillars: { label: string; desc: string; icon: ReactNode }[] = [
  {
    label: 'Estratégia',
    desc: 'Planejamento que gera direção',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        <path d="M16 8l-6 6" />
        <path d="M16 8l3-3" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    label: 'Criatividade',
    desc: 'Ideias que conectam e transformam',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2a7 7 0 0 0-4 12.5c.6.5 1.3.8 2 .9V18h4v-2.6c.7-.1 1.4-.4 2-.9A7 7 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    label: 'Propósito',
    desc: 'Conteúdo que tem impacto de verdade',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    ),
  },
];

function SparkleSmall() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#F2A945" aria-hidden className="flex-shrink-0">
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
    </svg>
  );
}

export function Sobre() {
  return (
    <section id="sobre" className="section-padding bg-white">
      <div className="container-site">
        <SectionTag className="mb-6">Sobre a nallu digital</SectionTag>

        <h2
          className="font-bold text-text mb-10 max-w-2xl"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          data-animate
        >
          Estratégia, design e conteúdo para marcas que querem crescer.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0">
          <div className="flex flex-col gap-5 lg:pr-12" data-animate-left>
            <p className="text-text-muted text-sm leading-relaxed">
              A <span className="text-primary font-semibold">Nallu Digital</span> nasceu da vontade de
              entregar soluções completas em um só lugar: artes para redes sociais,
              vídeos profissionais e sites que convertem. Cada projeto é conduzido com
              estratégia, atenção aos detalhes e foco em resultados reais.
            </p>
            <p className="text-text-muted text-sm leading-relaxed">
              Da estratégia à execução, nossa equipe transforma ideias em conteúdo
              que conecta, engaja e vende. Trabalhamos com marcas que buscam presença
              digital consistente, com identidade visual forte e comunicação autêntica.
            </p>
            <p className="text-text-muted text-sm leading-relaxed">
              Acreditamos que conteúdo de verdade faz diferença e é com esse
              propósito que entregamos cada arte, cada vídeo e cada página com o
              cuidado que a sua marca merece.
            </p>

            <div className="inline-flex items-center gap-3 bg-accent rounded-full px-5 py-3.5 self-start mt-2">
              <SparkleSmall />
              <p className="text-text text-xs font-bold uppercase tracking-wide leading-snug">
                Criatividade com propósito, resultados que ficam.
              </p>
            </div>
          </div>

          <div
            className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start lg:pl-12 lg:border-l border-gray-200 pt-10 lg:pt-0 border-t lg:border-t-0"
            data-animate-right
          >
            <img
              src="/images/ana.png"
              alt="Ana Luisa — fundadora da Nallu Digital"
              width={180}
              height={230}
              loading="lazy"
              className="rounded-2xl object-cover w-[180px] h-[230px] flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-muted uppercase tracking-wide mb-2">Fundadora</p>
              <h3
                className="font-bold text-text mb-3 leading-snug"
                style={{ fontSize: 'clamp(1.25rem, 2vw, 1.5rem)' }}
              >
                Ana <span style={{ color: '#9B87C4' }}>Luisa</span>
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">
                Designer especializada em conteúdo digital, redes sociais e criação de sites.
                À frente da Nallu, cuida de cada projeto do briefing à entrega, sempre
                priorizando a identidade da sua marca.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12 pt-10 border-t border-gray-200">
          {pillars.map((p) => (
            <div key={p.label} className="flex flex-col items-center text-center gap-2">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-text-muted"
                style={{ background: 'rgba(155, 135, 196, 0.1)' }}
              >
                {p.icon}
              </div>
              <p className="font-semibold text-xs text-text uppercase tracking-wide">{p.label}</p>
              <p className="text-xs text-text-muted leading-snug">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
