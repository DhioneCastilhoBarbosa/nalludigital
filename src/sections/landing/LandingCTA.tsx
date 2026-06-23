import { BtnArrow } from '../../components/BtnArrow';

export function LandingCTA() {
  const scrollToForm = () => {
    document.querySelector('#formulario')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="gradient-cta section-padding">
      <div className="container-site text-center flex flex-col items-center gap-5" data-animate>
        <h2
          className="font-bold text-white leading-tight"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
        >
          Vagas limitadas para este mês.
        </h2>
        <p className="text-white/90 text-base max-w-md">
          Garanta sua proposta personalizada antes que as vagas acabem.
        </p>
        <button onClick={scrollToForm} className="btn-cta-white mt-2">
          <span>Quero meu orçamento agora</span>
          <BtnArrow />
        </button>
      </div>
    </section>
  );
}
