# CLAUDE.md - CyberWorld Builders Website

Static **Next.js 15** marketing site and blog for [cyberworldbuilders.com](https://cyberworldbuilders.com). No database, no chat widget, no admin API on `main`.

## Canonical references

- **Publishing posts:** `docs/blog-post-publishing.md`
- **Node version:** `.nvmrc` (24), `package.json` `engines`, Docker `node:24-alpine`, CI uses `.nvmrc` (Vercel requires Node 24+; 20.x was discontinued on Vercel in 2026-10)
- **CI:** `.github/workflows/test.yml` — `npm run lint`, `npm run test:ci`, `npm run build`
- **Vercel build:** `npm run lint && npm run build` (`vercel.json`)

## Stack

| Area | Choice |
|---|---|
| Framework | Next.js 15 App Router, React 19, TypeScript |
| Content | MDX in `content/blog/<slug>.mdx` |
| Parsing | `gray-matter`, `next-mdx-remote`, `remark-gfm` |
| Styles | Tailwind CSS 4, terminal/cyberpunk theme |
| Analytics | Vercel Analytics; `components/GoogleAnalytics.tsx` exists but is not mounted in layout |
| Tests | Jest (`npm test`, `npm run test:ci` for CI subset) |

## Blog pipeline

```
content/blog/<slug>.mdx  →  lib/posts.ts (validate + load at build)  →  next build  →  Vercel
```

- Frontmatter rules and fields: `lib/posts.ts` (`validatePostFrontmatter`) and `lib/post-types.ts`.
- **Do not** put `author` in post frontmatter; it is rejected. Author/schema defaults live in `lib/post-metadata.tsx`.
- Drafts (`isDraft: true`) are excluded from the public build.
- Tag pages and related posts use `lib/tag-utils.ts`, `lib/related-posts.ts`, `lib/content-utils.ts`.
- Optional scripts: `npm run validate-tags`, `npm run generate-social-image` (Puppeteer; manual).

There is **no** `npm run seo`, no `generate-post-index`, and no `app/blog/posts/generated/` TSX pipeline.

## Repository map (essentials)

```
app/                 # App Router pages (home, blog, services, sitemap, robots)
content/blog/        # MDX posts (source of truth)
components/          # UI, MDX components, schema helpers
lib/posts.ts         # Post loader + frontmatter validation
lib/post-metadata.tsx # Metadata, JSON-LD helpers
.github/workflows/   # test.yml (active), publish-social.yml (disabled trigger)
```

## Local development

```bash
npm ci
npm run dev          # port 3000
npm run lint
npm run test:ci      # includes frontmatter validation
npm run build
```

Environment: see `.example.env` (mostly optional; site builds without secrets).

## Agent instructions

1. **Blog content** — Edit only `content/blog/*.mdx`. Bump `modifiedDate` on edits. Run `npm run test:ci` and `npm run build` before pushing.
2. **Conventions** — `@/` imports; functional components; Tailwind utilities.
3. **Scope** — Do not reintroduce removed subsystems (Supabase, `/api/chat`, lead capture) unless explicitly requested.
4. **Dependencies** — Ask before adding npm packages.
5. **Branches** — Conventional Commits; Vercel previews on PRs.

## Deprecated documentation

These files describe removed systems; do not follow them:

- `docs/automation-api.md`
- `docs/metadata-system-summary.md`
- `docs/seo-maintenance-guide.md`
- `docs/blog-system-troubleshooting.md`

## Maintainer

Jay Long — contact@cyberworldbuilders.com