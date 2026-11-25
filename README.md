# All-Star Editors (ASE) Portfolio

Site 2 em 1 da agência, feito com React, TypeScript e Vite:

- `/` hub, onde o visitante escolhe o nicho
- `/talking-head` site focado em Talking-Head
- `/gaming` site focado em Gaming

Os componentes são compartilhados. O que muda entre os nichos vive em `src/data/niches.config.ts`.

## Desenvolvimento local

Requer Node.js 20.19+ ou 22.12+.

```bash
npm ci
npm run dev
```

## Qualidade

```bash
npm run lint
npm run build
```

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Nome, logo, descrição da agência, seletor de nicho | `src/data/site.config.ts` |
| Copy do hero e textos de cada nicho | `src/data/niches.config.ts` |
| Links da navbar | `src/data/nav.config.ts` |
| Cores (night/day) | `src/styles/globals.css` |

Para trocar a logo, edite `SITE.logo` em `site.config.ts` e o favicon/`og:image` no `index.html` (marcados com `PLACEHOLDER`).

## Deploy na Vercel

1. Importe o repositório na Vercel (pasta raiz com o `package.json`).
2. O `vercel.json` define `npm run build`, a saída `dist` e o rewrite que faz as rotas funcionarem ao recarregar a página.
3. Não há variáveis de ambiente necessárias.
