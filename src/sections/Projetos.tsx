import { SectionTag } from '../components/SectionTag';

const projects = [
  {
    img: '/images/projetos/redes-sociais.png',
    alt: 'Projeto de redes sociais — estratégia digital',
  },
  {
    img: '/images/projetos/video.png',
    alt: 'Projeto de produção de vídeo profissional',
  },
  {
    img: '/images/projetos/site.png',
    alt: 'Projeto de criação de site — ElectriHub',
  },
  {
    img: '/images/projetos/identidade-visual.png',
    alt: 'Projeto de identidade visual — Maithê Store',
  },
];

export function Projetos() {
  return (
    <section id="projetos" className="section-padding bg-white">
      <div className="container-site max-w-[1280px]">
        <SectionTag className="mb-6">Alguns de nossos projetos</SectionTag>

        <h2
          className="font-bold text-text mb-8"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          data-animate
        >
          Resultados que falam por si.
        </h2>

        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
          data-animate
        >
          {projects.map((p, i) => (
            <img
              key={p.img}
              src={p.img}
              alt={p.alt}
              className="w-full h-auto rounded-xl"
              loading="lazy"
              style={{ transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
