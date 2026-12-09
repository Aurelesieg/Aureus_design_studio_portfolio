# Copilot instructions — Aureus Design Studio

## Stack and conventions
- Build with Next.js 16.5 App Router, strict TypeScript, and Tailwind CSS 4.3.
- Keep components mobile-first and verify layouts at 360 px without horizontal scrolling. Admin interfaces are French and comfortable to use by touch; the public-facing portfolio is English.
- Use Geist for sans-serif text, Fraunces for italic editorial accents, and Geist Mono for labels via `next/font`.

## Design system
- Use only the color tokens defined in `app/globals.css` (`--color-bg`, `--color-accent`, `--color-accent-secondary`, `--color-text`, `--color-border`, `--glass-*`, and their established semantic companions). Do not add hard-coded colors in components.
- Reuse the shared `Heading` and `Button` components. Text wrapped in asterisks is rendered as italic serif emphasis by `Heading`.
- Use `.glass-panel` and `.glass-field` for glass surfaces. Provide static, blurred accent-color blobs behind glass panels so the blur has visual material.
- Keep text contrast at WCAG AA (at least 4.5:1), including over glass. Avoid opacity-based text that reduces contrast.
- Prefer color-only transitions. Decorative backgrounds remain static, with no movement or keyframe animation; respect `prefers-reduced-motion`.
- Use original inline SVGs for icons; mark decorative SVGs `aria-hidden="true"`.

## Accessibility and content
- Label every form control, preserve visible keyboard focus, and make interactive targets comfortable for touch.
- Never invent metrics, prices, ratings, testimonials, articles, or URLs. Show missing information as `[À COMPLÉTER]` in the admin.
- Never reproduce the name, text, imagery, or code of the Humanly Studio reference; only general structure and shapes may inspire the interface.
- Do not inject raw HTML. Use plain text or sanitized, limited Markdown.

## Data and security
- Keep browser, server, and admin Supabase clients separated (`lib/supabase.ts`, `lib/supabase-server.ts`, and `lib/supabase-admin.ts`). Never expose a `service_role` key to browser code.
- Keep Row Level Security enabled for every database table and preserve least-privilege access policies.
- Validate untrusted input at boundaries and avoid leaking secrets or authentication details in errors.

## Delivery
- Limit each implementation step to roughly ten files. Run `npm run lint` and `npm run build`, fix failures, and use a precise commit message.
- Keep `docs/PROJECT_STATE.md` and `docs/SCHEMA.md` current when a change affects project status or schema.
