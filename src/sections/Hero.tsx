import { BtnArrow } from '../components/BtnArrow';
import { scrollToOrcamentoForm } from '../utils/scroll';

export function Hero() {
  return (
    <section id="home" className="bg-bg section-padding pt-28! min-h-[90vh] flex items-center">
      <div className="container-site w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 lg:items-center">
          <h1
            className="order-1 lg:col-start-1 lg:row-start-1 font-bold text-text leading-[1.1]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 3.25rem)' }}
          >
            Conteúdo que conecta,{' '}
            <span style={{ color: '#9B87C4' }}>criatividade</span> que transforma.
          </h1>

          <p className="order-2 lg:col-start-1 lg:row-start-2 text-text-muted leading-relaxed text-lg max-w-[520px]">
            Soluções criativas em design, conteúdo e sites para marcas que
            querem crescer e se destacar no digital.
          </p>

          <div
            className="order-3 lg:col-start-2 lg:row-start-1 lg:row-span-3 flex w-full justify-center lg:justify-end"
            data-animate-right
          >
            <img
              src="/images/pessoa-trabalhando.png"
              alt="Profissional da Nallu Digital trabalhando"
              className="w-full max-w-[520px] h-auto object-contain"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}
              loading="eager"
            />
          </div>

          <button
            type="button"
            onClick={scrollToOrcamentoForm}
            className="order-4 lg:col-start-1 lg:row-start-3 btn-orange btn-orange-pulse no-underline relative z-10 self-start justify-self-start"
          >
            <span>Solicitar Orçamento agora</span>
            <BtnArrow />
          </button>
        </div>
      </div>
    </section>
  );
}
