import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { Hero } from '../sections/Hero';
import { Sobre } from '../sections/Sobre';
import { Servicos } from '../sections/Servicos';
import { ComoFunciona } from '../sections/ComoFunciona';
import { Depoimentos } from '../sections/Depoimentos';
import { Projetos } from '../sections/Projetos';
import { Contato } from '../sections/Contato';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function Home() {
  useScrollAnimation();

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <ComoFunciona />
        <Depoimentos />
        <Projetos />
        <Contato />
      </main>
      <SiteFooter />
    </>
  );
}
