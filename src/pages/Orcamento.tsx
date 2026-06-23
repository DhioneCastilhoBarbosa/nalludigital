import { useEffect } from 'react';
import { LandingHeader } from '../components/LandingHeader';
import { Footer } from '../components/Footer';
import { LandingHero } from '../sections/landing/LandingHero';
import { LandingStats } from '../sections/landing/LandingStats';
import { LandingServicos } from '../sections/landing/LandingServicos';
import { LandingCTA } from '../sections/landing/LandingCTA';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Orcamento() {
  useScrollAnimation();

  useEffect(() => {
    if (window.location.hash === '#formulario') {
      setTimeout(() => {
        document.querySelector('#formulario')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, []);

  return (
    <>
      <LandingHeader />
      <main>
        <LandingHero />
        <LandingStats />
        <LandingServicos />
        <LandingCTA />
      </main>
      <Footer />
    </>
  );
}
