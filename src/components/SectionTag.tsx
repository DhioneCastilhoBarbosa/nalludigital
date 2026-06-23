interface SectionTagProps {
  children: string;
  className?: string;
}

function SparkleIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="#F2A945"
      aria-hidden
      className="flex-shrink-0"
    >
      <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
    </svg>
  );
}

export function SectionTag({ children, className = '' }: SectionTagProps) {
  return (
    <span className={`section-tag ${className}`.trim()}>
      {children}
      <SparkleIcon />
    </span>
  );
}
