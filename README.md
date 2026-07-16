<p align="center">
  <img src="public/images/logo.png" alt="Nallu Digital" width="120" />
</p>

<h1 align="center">Nallu Digital</h1>

<p align="center">
  <strong>criar · conectar · transformar</strong>
</p>

<p align="center">
  Site institucional e página de orçamento da <strong>Nallu Digital</strong> — soluções criativas em design, conteúdo e sites para marcas que querem crescer no digital.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Docker-Nginx-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

---

## Sobre o projeto

A **Nallu Digital** nasceu para entregar soluções completas em um só lugar: artes para redes sociais, vídeos profissionais e sites que convertem. Este repositório contém o front-end do site — uma experiência leve, responsiva e focada em conversão, com integração direta ao WhatsApp para solicitação de orçamentos.

Fundada por **Ana Luisa**, designer especializada em conteúdo digital, redes sociais e criação de sites.

### Pilares

| Estratégia | Criatividade | Propósito |
|:---:|:---:|:---:|
| Planejamento que gera direção | Ideias que conectam e transformam | Conteúdo com impacto de verdade |

---

## O que o site oferece

- **Landing institucional** (`/`) — hero, sobre, serviços, como funciona, depoimentos, projetos e contato
- **Página de orçamento** (`/orcamento`) — fluxo focado em conversão com formulário e CTAs
- **Formulário de orçamento** — nome, WhatsApp, e-mail e tipo de serviço, com mensagem pré-montada
- **Integração WhatsApp** — abre o app (mobile) ou WhatsApp Web (desktop) com o briefing preenchido
- **Animações on-scroll** — presença visual sem pesar a experiência
- **Design responsivo** — tipografia Montserrat, identidade visual da marca (lilás + laranja)
- **Deploy com Docker** — build multi-stage (Node → Nginx) pronto para produção

### Serviços em destaque

1. **Criação de Artes** — posts, stories, criativos e identidade do feed  
2. **Gravação de Conteúdos** — vídeo profissional, edição e conteúdo para redes  
3. **Criação de Sites** — institucionais, landing pages, responsivo e performático  

---

## Stack

| Tecnologia | Uso |
|---|---|
| [React 19](https://react.dev) | UI e componentes |
| [TypeScript](https://www.typescriptlang.org) | Tipagem estática |
| [Vite 8](https://vite.dev) | Dev server e build |
| [Tailwind CSS 4](https://tailwindcss.com) | Estilos utilitários (`@tailwindcss/vite`) |
| [React Router 7](https://reactrouter.com) | Rotas (`/` e `/orcamento`) |
| [Nginx](https://nginx.org) + Docker | Serve estático em produção |

---

## Estrutura do projeto

```text
nalludigital/
├── public/                 # Assets estáticos (logo, imagens, favicon)
├── src/
│   ├── components/         # Header, footer, formulário, WhatsApp, logo…
│   ├── hooks/              # Animações de scroll
│   ├── pages/              # Home e Orçamento
│   ├── sections/           # Seções da home + landing de orçamento
│   ├── utils/              # WhatsApp e helpers de scroll
│   ├── App.tsx             # Rotas
│   ├── main.tsx            # Entry point
│   └── index.css           # Tema, tokens e utilitários globais
├── Dockerfile              # Build multi-stage + Nginx
├── nginx.conf              # SPA fallback e cache de assets
└── package.json
```

---

## Começando

### Pré-requisitos

- **Node.js** 22+ (recomendado)
- **npm** 10+

### Instalação

```bash
git clone https://github.com/DhioneCastilhoBarbosa/nalludigital.git
cd nalludigital
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Abra o endereço indicado no terminal (geralmente `http://localhost:5173`).

### Build e preview

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Docker

Build e execução em produção (porta **5174**):

```bash
docker build -t nallu-digital .
docker run --rm -p 5174:5174 nallu-digital
```

Acesse: [http://localhost:5174](http://localhost:5174)

O Nginx está configurado com fallback SPA (`try_files` → `index.html`) e cache longo para assets estáticos.

---

## Rotas

| Rota | Página |
|---|---|
| `/` | Site institucional completo |
| `/orcamento` | Landing de conversão + formulário |
| `/orcamento#formulario` | Scroll direto ao formulário |

---

## Contato da marca

- Instagram: [@nalludigital](https://instagram.com/nalludigital)
- WhatsApp: [(48) 98809-7414](https://wa.me/5548988097414)

---

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (HMR) |
| `npm run build` | Typecheck (`tsc -b`) + build de produção |
| `npm run preview` | Preview do build local |
| `npm run lint` | ESLint no projeto |

---

<p align="center">
  Feito com criatividade e propósito · <strong>Nallu Digital</strong>
</p>
