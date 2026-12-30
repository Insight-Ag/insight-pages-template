# insight-pages-template

Catálogo de templates de páginas estáticas da Insight-Ag.
O hub consome `hub-manifest.json` e publica em Cloudflare Pages.

## Templates

| Slug | Descrição | Build |
|------|-----------|-------|
| `landing` | Hero + 3 seções + CTA (HTML puro) | nenhum |
| `portfolio` | Grid de projetos + sobre (HTML puro) | nenhum |
| `docs` | Documentação com sidebar (Astro static) | `npm run build` |
| `form-collect` | Formulário estático postando em Supabase Edge Function | nenhum |

## URL de produção

`page-<alias>-<slug>.insightag.com.br`

(coberto pelo cert universal grátis do CF — flat, 1 nível.)

## Fluxo de publicação (hub)

1. Dev escolhe template no hub.
2. Hub faz fork/copy em um CF Pages project `page-<alias>-<slug>`.
3. Workflow `review-pages.yml` roda static-scan + build + k6 light + AI review.
4. Aprovado → deploy automático via `wrangler pages deploy`.

## CF Access

Em produção os custom hostnames ficam atrás da mesma policy Zero Trust
(`Require: Warp + Authentik + group`). `*.pages.dev` fica público (preview).

## Review pipeline

`.github/workflows/review-pages.yml` — 5 jobs: static-scan, build-and-preview,
k6-light, ai-review (Haiku 4.5), evaluator (Haiku second-pass).
Branch protection: `main` deve exigir check `ai-review`.
