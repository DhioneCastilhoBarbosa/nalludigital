import { SectionTag } from '../components/SectionTag';

const steps = [
  { num: '01', title: 'Você solicita o orçamento', desc: 'Preenche o formulário em poucos minutos.' },
  { num: '02', title: 'Resposta em até 24h', desc: 'Proposta personalizada sem compromisso.' },
  { num: '03', title: 'Planejamento e produção', desc: 'Estratégia definida e mãos na massa.' },
  { num: '04', title: 'Entrega com resultado', desc: 'Conteúdo entregue com qualidade e no prazo.' },
];

export function ComoFunciona() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <SectionTag className="mb-6">Como funciona</SectionTag>

        <h2
          className="font-bold text-text mb-14"
          style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          data-animate
        >
          Do orçamento à entrega, sem complicação.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.num} data-animate style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="font-bold text-accent text-2xl mb-3">{step.num}</p>
              <h3 className="font-semibold text-text mb-2">{step.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
