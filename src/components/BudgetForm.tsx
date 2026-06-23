import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { BtnArrow } from './BtnArrow';
import { WhatsAppLink } from './WhatsAppLink';

interface FormData {
  nome: string;
  whatsapp: string;
  email: string;
  servico: string;
  servicoOutro: string;
}

function maskPhone(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 11)
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2');
}

interface BudgetFormProps {
  id?: string;
}

export function BudgetForm({ id }: BudgetFormProps) {
  const [form, setForm] = useState<FormData>({
    nome: '',
    whatsapp: '',
    email: '',
    servico: '',
    servicoOutro: '',
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'whatsapp' ? maskPhone(value) : value,
      ...(name === 'servico' && value !== 'outro' ? { servicoOutro: '' } : {}),
    }));
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const formEl = e.currentTarget.closest('form');
    if (form.servico === 'outro' && !form.servicoOutro.trim()) {
      e.preventDefault();
      formEl?.querySelector<HTMLInputElement>('[name="servicoOutro"]')?.focus();
      return;
    }
    if (formEl && !formEl.checkValidity()) {
      e.preventDefault();
      formEl.reportValidity();
    }
  };

  return (
    <form id={id} className="flex flex-col gap-3">
      <input
        name="nome"
        value={form.nome}
        onChange={handleChange}
        placeholder="Nome completo"
        required
        className="form-input"
      />
      <input
        name="whatsapp"
        value={form.whatsapp}
        onChange={handleChange}
        placeholder="WhatsApp"
        required
        className="form-input"
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="E-mail"
        required
        className="form-input"
      />
      <select
        name="servico"
        value={form.servico}
        onChange={handleChange}
        required
        className={`form-input ${form.servico ? 'text-text' : 'text-text-muted'}`}
      >
        <option value="" disabled>
          Qual serviço você precisa?
        </option>
        <option value="artes">Artes para redes sociais</option>
        <option value="video">Vídeos profissionais</option>
        <option value="site">Sites e landing pages</option>
        <option value="api">Criação e integração de API</option>
        <option value="redes">Gerenciar rede social</option>
        <option value="identidade">Criar identidade visual</option>
        <option value="outro">Outro</option>
      </select>
      {form.servico === 'outro' && (
        <input
          name="servicoOutro"
          value={form.servicoOutro}
          onChange={handleChange}
          placeholder="Descreva o serviço que você precisa"
          required
          className="form-input"
        />
      )}

      <WhatsAppLink
        options={form}
        onClick={handleWhatsAppClick}
        className="btn-orange btn-orange-pulse w-full mt-1 no-underline"
      >
        <span>Quero meu orçamento</span>
        <BtnArrow />
      </WhatsAppLink>

      <p className="text-center text-text-muted text-xs flex items-center justify-center gap-1.5 mt-1">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        Você será direcionado ao WhatsApp para finalizar o contato.
      </p>
    </form>
  );
}
