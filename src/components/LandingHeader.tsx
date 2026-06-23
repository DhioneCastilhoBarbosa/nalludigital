import { Logo } from './Logo';

export function LandingHeader() {
  return (
    <header className="py-8 bg-white">
      <div className="container-site">
        <Logo centered />
      </div>
    </header>
  );
}
