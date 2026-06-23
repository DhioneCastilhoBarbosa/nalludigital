const services = [
  {
    title: 'Artes para redes sociais',
    desc: 'Feed, stories e reels com identidade visual estratégica',
  },
  {
    title: 'Vídeos profissionais',
    desc: 'Gravação e edição institucional ou comercial',
  },
  {
    title: 'Sites e landing pages',
    desc: 'Design moderno, responsivo e com programador na equipe',
  },
];

export function LandingServicos() {
  return (
    <section className="section-padding bg-bg">
      <div className="container-site">
        <h2
          className="font-bold text-text text-center mb-10"
          style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
          data-animate
        >
          O que você recebe ao pedir seu orçamento
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-7 shadow-[0_2px_12px_rgba(0,0,0,0.06)] flex flex-col gap-3"
              data-animate
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                style={{ background: '#F2A945' }}
              >
                ✓
              </div>
              <h3 className="font-bold text-text text-base leading-snug">
                {service.title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
