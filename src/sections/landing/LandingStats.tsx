const stats = [
  { value: '50+', label: 'marcas atendidas' },
  { value: '24h', label: 'tempo médio de resposta' },
  { value: '5.0', label: 'avaliação média dos clientes' },
  { value: '3', label: 'áreas de atuação: artes, vídeo e sites' },
];

export function LandingStats() {
  return (
    <section className="bg-white py-14">
      <div className="container-site">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center lg:text-left"
              data-animate
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <p
                className="font-bold leading-none mb-2"
                style={{ color: '#9B87C4', fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}
              >
                {stat.value}
              </p>
              <p className="text-text-muted text-sm leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
