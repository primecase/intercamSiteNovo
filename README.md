# Intercam – site novo

Site institucional novo da Intercam (React + Vite + TypeScript). Não substitui o site atual (`D:\intercam`); é um projeto independente.

## Rodar localmente

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ (deploy estático)
npm run lint
```

## Estrutura

- `src/data/content.ts` — **todo o conteúdo** (textos, navegação, links, documentos). Editar aqui para mudar páginas.
- `src/pages/` — `Home` e `InfoPage` (renderiza qualquer página de `content.ts` pela URL `/:slug`).
- `src/components/` — navbar flutuante com mega menu, rodapé, layout.
- `src/vitrine/` — vitrine de câmbio (`api.ts` API Primecase, `calc.ts` cálculo/validação, `Vitrine.tsx` componente).
- `public/img`, `public/docs`, `public/fonts` — imagens, PDFs e fonte copiados do site antigo.

## Hospedagem (Cloudflare Pages)

Build command: `npm run build` · Output directory: `dist`. Sem `404.html`, o Pages já serve como SPA (rotas diretas funcionam).

## Pendências de conteúdo (marcadas com `TODO(conteúdo)` em `content.ts`)

- Certificado do Selo Abracam vencido em 18/09/2026 — substituir o PDF.
- Migrar os textos completos das políticas (compliance) e da política de privacidade.
- Vitrine: integrada na home. Hoje a API só tem Remessa/Recebimento ativos; EUR retorna erro da própria API (sem taxa). Espécie/Cartão/Ouro aparecem sozinhos quando a Primecase os ativar (código ainda não testado com dados reais).
- Revisar Censo/DEF em Registros Eletrônicos (datas antigas).

## Banco de dados

Não necessário nesta fase (conteúdo estático). Se houver formulários/painel: Postgres local + Railway, com uma API separada.
