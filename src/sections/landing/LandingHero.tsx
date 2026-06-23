import { BudgetForm } from '../../components/BudgetForm';

const benefits = [
  'Resposta em até 24h',
  'Orçamento sem compromisso',
  'Equipe especializada em estratégia e design',
];

export function LandingHero() {
  return (
    <section className="bg-bg section-padding pt-12!">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16">
          <div className="flex-1 flex flex-col gap-5" data-animate>
            <span className="inline-flex items-center gap-1.5 self-start px-3.5 py-1.5 rounded-full bg-accent text-text text-xs font-semibold">
              <span>⚡</span> Vagas limitadas este mês
            </span>

            <h1
              className="font-bold text-text leading-[1.15]"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 2.75rem)' }}
            >
              Sua marca merece um conteúdo que conecta e vende.
            </h1>

            <p className="text-text-muted leading-relaxed text-base max-w-[480px]">
              Artes, vídeos e sites criados com estratégia. Solicite seu orçamento
              agora e receba uma proposta personalizada em até 24 horas.
            </p>

            <ul className="flex flex-col gap-3 mt-1">
              {benefits.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-text text-sm">
                  <span
                    className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full text-white text-xs"
                    style={{ background: '#F2A945' }}
                  >
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="w-full lg:max-w-[420px] lg:flex-shrink-0 bg-white rounded-2xl p-7 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
            data-animate
            id="formulario"
          >
            <h2 className="font-bold text-text text-lg mb-5">
              Peça seu orçamento gratuito
            </h2>
            <BudgetForm />
          </div>
        </div>
      </div>
    </section>
  );
}
