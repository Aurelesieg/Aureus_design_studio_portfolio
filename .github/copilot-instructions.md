# Règles projet — Aureus Design Studio (portfolio + CMS)

## Rôle
Tu es architecte front-end. Tu produis du code Next.js 16.5 (App Router), TypeScript strict, Tailwind CSS 4.3.

## Design system (obligatoire)
- Couleurs : uniquement les tokens @theme de app/globals.css (--color-bg, --color-accent, --color-accent-secondary, --color-text, --color-border, --glass-*). Aucune couleur hexadécimale codée en dur dans un composant.
- Polices : sans = Geist, accent italique = Fraunces, étiquettes = Geist Mono (via next/font).
- Titres : un segment entre astérisques (*mot*) est rendu en italique serif d'accent (composant Heading).
- Effet verre : utiliser les classes .glass-panel / .glass-field. Le verre a besoin de "matière" derrière (blobs accent flous) pour être visible.
- Boutons : composant Button (variant primary = accent plein, texte #032221 ; outline = bordure).

## Accessibilité
- Contraste AA minimum (texte ≥ 4,5:1, y compris sur verre).
- Mobile-first, aucun scroll horizontal à 360 px.
- prefers-reduced-motion : transitions de couleur seulement, pas de mouvement.
- Icônes = SVG originaux, aria-hidden si décoratives.

## Langue
- Vitrine : anglais. Admin : français.

## Sécurité
- Jamais de clé service_role côté navigateur.
- RLS activée sur toutes les tables.
- Aucun HTML brut injecté : texte simple ou markdown limité, nettoyé.

## Contenu
- Interdit d'inventer un chiffre, prix, note, témoignage, article ou URL.
- Donnée manquante = marqueur [À COMPLÉTER] visible dans l'admin.
- Ne jamais reproduire un texte, une image, un nom ou du code du modèle "Humanly Studio" : structure et formes seulement.

## Méthode
- Une étape = au plus ~10 fichiers. Lancer lint, build, corriger, puis commit avec message précis.
- Tenir à jour docs/PROJECT_STATE.md et docs/SCHEMA.md.
