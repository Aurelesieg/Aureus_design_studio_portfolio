# Project State

## Étape 0

- Date : 2026-12-08
- Objectif : créer le squelette Next.js, configurer Tailwind, définir les tokens visuels et vérifier le déploiement.
- Statut : en cours

## Étape 2

- Design system livré : Button, Eyebrow, Heading, Card, Chip, Section et Icon.
- Tokens Tailwind CSS v4 définis dans `app/globals.css` avec `@theme`.
- Page `/styleguide` temporaire créée pour validation visuelle des composants.

## Étape 3a

- Contenu initial externalisé dans `content/starting.json` et accessible via `getContent()` dans `lib/content.ts`.
- Header desktop et menu mobile plein écran avec verrouillage du scroll.
- Hero centré, boutons d’action, pastilles de navigation et ancres des sections futures.

## Décisions

- Stack : Next.js App Router, TypeScript, Tailwind CSS, avec Supabase prévu pour une étape ultérieure.
- Versions : Next.js 16.5.x, React 19.x, Tailwind CSS 4.3.x, TypeScript 5.x, Zod 3.23.x.
- Palette : fond `#032221`, cartes basées sur `#032221` et `#03624C`, accent `#2CC295`, texte `#F1F7F6`.
- Polices : Geist, Fraunces et Geist Mono.
- Interface mobile-first, sans animation et sans dépendance au modèle Humanly Studio.

## [À COMPLÉTER]

- Numéro WhatsApp.
