interface LogoProps {
  centered?: boolean;
}

export function Logo({ centered = false }: LogoProps) {
  return (
    <a
      href="/"
      className={`flex items-center no-underline ${centered ? 'justify-center' : ''}`}
    >
      <img
        src="/images/logo.png"
        alt="nallu digital"
        className={`object-contain ${centered ? 'h-14 w-auto' : 'h-12 w-auto'}`}
      />
    </a>
  );
}
