import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { scrollToOrcamentoForm } from '../utils/scroll';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOrcamento = () => {
    setMenuOpen(false);
    scrollToOrcamentoForm();
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(12px)',
        boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div className="container-site grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-4">
        <Logo />

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-sm text-text hover:text-primary transition-colors bg-transparent border-none cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex justify-end">
          <button
            type="button"
            onClick={handleOrcamento}
            className="btn-orange btn-orange-pulse text-sm! py-3! px-5! no-underline relative z-10"
          >
            Solicitar Orçamento
          </button>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2 bg-transparent border-none cursor-pointer justify-self-end col-start-3"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          <span className="block w-6 h-0.5 bg-text" />
          <span className="block w-6 h-0.5 bg-text" />
          <span className="block w-6 h-0.5 bg-text" />
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden flex flex-col gap-1 px-6 pb-6 bg-white border-t border-gray-100">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-left text-sm text-text py-3 border-b border-gray-100 bg-transparent border-x-0 border-t-0 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleOrcamento}
            className="btn-orange btn-orange-pulse text-sm! mt-3 text-center no-underline"
          >
            Solicitar Orçamento
          </button>
        </nav>
      )}
    </header>
  );
}
