# Repository Instructions

## Stack and commands

- Astro 7, Starlight, Tailwind, and pnpm; use Node.js 26.x and pnpm 10.29.3.
- Install: `pnpm install --frozen-lockfile`
- Development: `pnpm dev` at `http://localhost:4321`
- Production build: `pnpm build`
- Preview: `pnpm preview`
- CI sequence: `pnpm lint && pnpm format:check && pnpm build`
- `pnpm lint` checks configured TypeScript and Astro files.
- `pnpm format` formats the repository; `pnpm format:check` only checks it.
- Check one file with `pnpm exec prettier --check <path>` or `pnpm exec prettier --write <path>`.
- Check one TypeScript file with `pnpm exec eslint <path>`.
- There is no test runner or committed test suite.
- Husky runs `pnpm lint-staged` before commits.
- Do not run `npx astro sync` while `astro dev` is running; it can break the dev server's content store. Use `pnpm build` to validate new content, then restart the dev server if needed.

## Architecture

- `src/content/docs/` is the docs collection: blog posts use `src/content/docs/blog/`; TIL notes use topic folders under `src/content/docs/til/`.
- `src/content.config.ts` extends Starlight and Starlight Blog frontmatter with `trivia` and `series`.
- `astro.config.mjs` configures Starlight, Starlight Blog, Tailwind, Vercel, compression, and remark/rehype plugins.
- `src/routeData.ts` adds the blog archive sidebar, route-specific TIL CSS and pagination, and social metadata.
- `src/components/starlight/` contains Starlight overrides; `src/components/` contains shared site components.
- `src/plugins/remark/` and `src/plugins/rehype/` transform Markdown, headings, and links.
- `src/pages/og/[...route].ts` creates social preview PNGs at build time.
- `src/pages/api/` contains server endpoints. Umami endpoints set `prerender = false` and run on the Vercel adapter.
- `src/utils/til.ts` derives TIL topics and trivia cards; `src/pages/til/anki.csv.ts` exports them.
- `pnpm-workspace.yaml` patches `starlight-blog@0.31.0`; keep the patch and dependency version synchronized.
- `waline/` is an ignored, separate local Vercel project. Do not include it in the blog build or commit its environment files.

## Content conventions

- Blog posts use MDX under `src/content/docs/blog/` with `title`, `date`, `excerpt`, `tags`, and `authors`. Use `draft: true` for unpublished entries.
- Series are identified by an exact, case-sensitive `series` string. The UI derives and sorts parts by date; do not maintain a series list manually.
- TIL notes belong under `src/content/docs/til/<topic>/`. Add a display label mapping in `src/utils/til.ts` for a topic that needs a custom name.
- `trivia` frontmatter feeds both the TIL UI and the Anki CSV exporter.
- Static route artwork belongs under `public/`; `src/routeData.ts` looks for matching `.png`, `.jpg`, or `.webp` files.
- Do not use em-dashes in site content. Use a full stop, colon, or comma instead.
- In drafts that the user wrote, change only what was explicitly requested. Offer new wording as suggestions instead of replacing personal text.
- Keep blog posts focused: reach the main topic within about 300 words, keep the TL;DR to 3-4 bullets, avoid repeating numbers, link earlier setup posts, and aim for under 12 minutes.
- For English prose, avoid adverbs and AI-style words such as "significantly", "yield", "robust", "seamless", "comprehensive", "furthermore", and "in addition".
- Do not start sentences or paragraphs with I, we, my, or our. Do not overuse "this", "it", "they", "their", or "them"; name the referent again when needed.
- If text says "first", it must have "second", and the sequence must continue consistently. Avoid hyperbole and avoid "vs" in titles, headings, and descriptions.

## Visual and integration conventions

- The clover/dc logo uses green `#2E8555`, professional symmetry, plain editable SVG with named shapes, and a 350-500 ms Bloom click animation with 5-8 degrees of leaf opening.
- New diagrams follow the Data Mining lo-fi style: paper `#f4f3e6`, ink `#16241d`, muted `#5f6b5c`, monospace text, 1.6 px strokes, round joins, few labels, and NATO names for example people.
- Diagram SVG sources must include `<title>` and `<desc>`. Upload final diagrams to Cloudinary as WebP, not to `public/`. Keep Cloudinary credentials in the ignored `.env`.
- Copy `.env.example` to `.env` for Umami configuration:
  `PUBLIC_UMAMI_URL`, `PUBLIC_UMAMI_WEBSITE_ID`, `UMAMI_USERNAME`, and `UMAMI_PASSWORD`.
- Analytics run only in production when the website ID is configured.
- Preserve server endpoint `prerender = false` behavior and the `/blog/<slug>` plus `/<slug>` Umami path matching when changing analytics.
- The newsletter form is in `src/components/Subscribe.astro`; comment rendering is in `src/components/Waline.astro`.
- Never commit credentials or ignored Waline environment files.

## Commit conventions

- Do not add Co-authored-by or any AI attribution trailer to commit messages.
