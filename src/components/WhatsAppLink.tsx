import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { getWhatsAppUrl, type WhatsAppMessageOptions } from '../utils/whatsapp';

interface WhatsAppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  options?: WhatsAppMessageOptions;
  children: ReactNode;
}

export function WhatsAppLink({ options = {}, className, children, ...props }: WhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppUrl(options)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...props}
    >
      {children}
    </a>
  );
}
