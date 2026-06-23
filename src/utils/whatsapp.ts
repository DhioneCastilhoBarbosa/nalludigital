// +55 48 98809-7414
export const WHATSAPP_NUMBER = '5548988097414';

const SERVICO_LABELS: Record<string, string> = {
  artes: 'Artes para redes sociais',
  video: 'Vídeos profissionais',
  site: 'Sites e landing pages',
  api: 'Criação e integração de API',
  redes: 'Gerenciar rede social',
  identidade: 'Criar identidade visual',
  outro: 'Outro',
};

export interface WhatsAppMessageOptions {
  nome?: string;
  email?: string;
  whatsapp?: string;
  servico?: string;
  servicoOutro?: string;
}

function isMobileDevice(): boolean {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

export function buildWhatsAppMessage(options: WhatsAppMessageOptions = {}): string {
  const { nome, email, whatsapp, servico, servicoOutro } = options;
  const servicoLabel = servico
    ? servico === 'outro'
      ? servicoOutro || SERVICO_LABELS.outro
      : (SERVICO_LABELS[servico] ?? servico)
    : '';

  if (nome) {
    const parts = [
      `Olá! Meu nome é ${nome} e tenho interesse nos serviços da Nallu Digital.`,
      'Gostaria de solicitar um orçamento personalizado.',
    ];
    if (servicoLabel) parts.push(`Serviço: ${servicoLabel}`);
    if (email) parts.push(`E-mail: ${email}`);
    if (whatsapp) parts.push(`WhatsApp: ${whatsapp}`);
    return parts.join(' ');
  }

  if (servicoLabel) {
    return `Olá! Tenho interesse em ${servicoLabel} da Nallu Digital e gostaria de solicitar um orçamento.`;
  }

  return 'Olá! Tenho interesse nos serviços da Nallu Digital e gostaria de solicitar um orçamento.';
}

export function getWhatsAppUrl(options: WhatsAppMessageOptions = {}): string {
  const text = encodeURIComponent(buildWhatsAppMessage(options));

  if (isMobileDevice()) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  }

  return `https://web.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${text}`;
}
