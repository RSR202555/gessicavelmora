# Catálogo (sem checkout) — Gessica Velmora

Site catálogo (SEM pagamento/checkout) focado em conversão via WhatsApp.

- Stack: Next.js (App Router) + TypeScript + TailwindCSS
- Sem backend/sem banco: produtos/categorias/banners em arquivo local
- Carrinho rápido (localStorage) + Finalização no WhatsApp

## Como rodar (local)

Na pasta do projeto:

```bash
npm install
npm run dev
```

Abra:

- `http://localhost:3000`

## Deploy na Vercel

- Suba o repositório no GitHub/GitLab/Bitbucket
- Importe o projeto na Vercel
- **Build settings padrão**
  - Build Command: `next build`
  - Output: padrão (Next.js)
- **Sem variáveis de ambiente**

## Configurações importantes

### Número do WhatsApp

Edite:

- `src/config/site.ts` → `whatsappNumber`

Formato sugerido:

- `+55DD9XXXXXXXX`

### URL do site

Edite:

- `src/config/site.ts` → `siteUrl`

Isso é usado para montar links absolutos no texto do WhatsApp.

## Mensagens prontas do WhatsApp

Arquivo:

- `src/lib/whatsapp.ts`

O projeto tem mensagens diferentes para:

- CTA geral (Home / barra mobile)
- CTA de produto (inclui nome, preço, link e quantidade)
- CTA do carrinho rápido (lista de itens + total estimado + link do site)

## Estrutura de pastas (principais)

```text
src/
  app/
    page.tsx                  # Home (landing de conversão)
    catalogo/page.tsx         # Catálogo (filtros + busca + ordenação)
    produto/[slug]/page.tsx   # Página do produto
    carrinho/page.tsx         # Carrinho rápido
    sobre/page.tsx
    contato/page.tsx
    politica/page.tsx
    termos/page.tsx
  components/
    site/                     # Navbar, Footer, barra CTA mobile
    catalog/                  # ProductCard + CatalogClient
    product/                  # QuantitySelector + ProductActions
    cart/                     # CartProvider + CartPageClient
    ui/                       # Button, Badge, ToastProvider
  config/
    site.ts                   # Nome, WhatsApp, Instagram e URL do site
  data/
    catalog.ts                # Seed local: categorias, banners e 16 produtos
  lib/
    whatsapp.ts               # Monta wa.me com encode + mensagens
    cart.ts                   # Carrinho localStorage
    format.ts                 # formatBRL
    url.ts                    # absoluteUrl
```

## Observações

- Este projeto é um catálogo e não realiza pagamento.
- “Parcelamento” é apenas informativo.
- O carrinho é “rápido”: serve para montar um resumo e enviar no WhatsApp.

