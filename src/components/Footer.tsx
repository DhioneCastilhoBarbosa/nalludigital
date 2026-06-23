import { WhatsAppLink } from './WhatsAppLink';

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] py-5">
      <div className="container-site text-center">
        <p className="text-white/60 text-sm">
          © 2026 Nallu Digital •{' '}
          <a
            href="https://instagram.com/nalludigital"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-white transition-colors no-underline"
          >
            @nalludigital
          </a>
          {' • '}
          <WhatsAppLink className="text-white/60 hover:text-white transition-colors no-underline">
            48 98809 7414
          </WhatsAppLink>
        </p>
      </div>
    </footer>
  );
}
