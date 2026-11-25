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

## Esteira e velocidade dos vídeos

`src/data/work.config.ts`: `layout` ('marquee' ou 'grid'), velocidade em px/s e direção de cada esteira (long-form e short-form).

## YouTube API (foto e inscritos dos canais)

Foto, nome e inscritos dos canais da seção Clients vêm da YouTube Data API v3 por uma função serverless (`api/channel.ts`).
A chave fica só no servidor.

1. No Google Cloud, crie uma chave **exclusiva deste site** com a YouTube Data API v3 ativada e restrinja a chave a essa API.
2. Na Vercel: Settings > Environment Variables > `YOUTUBE_API_KEY` (Production e Preview). Faça um novo deploy.
3. Local: copie `.env.example` para `.env.local` e cole a chave. O `npm run dev` já serve `/api/channel`.
4. Em `src/data/clients.config.ts`, o campo `handle` de cada canal é o que a API consulta.

Sem chave ou com a API fora do ar, o site usa os valores manuais da config. Nunca commite a chave: este repositório é público.

## Deploy na Vercel

1. Importe o repositório na Vercel (pasta raiz com o `package.json`).
2. O `vercel.json` define `npm run build`, a saída `dist` e o rewrite que faz as rotas funcionarem ao recarregar a página.
3. Variável de ambiente: `YOUTUBE_API_KEY` (veja a seção da YouTube API). Sem ela o site funciona com os valores manuais.
