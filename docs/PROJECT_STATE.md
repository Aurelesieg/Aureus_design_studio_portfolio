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

## Étape 3b

- Sections statiques « At a glance », « Work » et « Services » alimentées par `content/starting.json` et typées dans `lib/content.ts`.
- Emplacements d’images neutres, cartes de chiffres, navigation des services et maquette de palette intégrés.
- Ancres `#work` et `#services` actives ; `#why-us` restait un emplacement pour l’étape 3c.
- Correctif 3b : espacement sections + maquette téléphone.

## Étape 3c — livrée

- Sections statiques « Why us » (bento) et « How it works » (trois cartes) ajoutées, alimentées par `content/starting.json` et typées dans `lib/content.ts`.
- Emplacements d’images neutres conservés pour les trois étapes du processus.
- Ancres `#why-us` et `#contact` actives.
- Reputation et Plans restent masqués : données manquantes.

## Étape 3d — correctif livré

- Sections « Side by side », FAQ accordéon et footer disponibles.
- Journal masqué lorsque sa liste d’articles est vide ; il sera alimenté à l’étape 10.
- Section Contact mise à jour avec une photo à gauche et le formulaire à droite (formulaire sans envoi).
- Le backend du formulaire de contact est prévu à l’étape 11.

## Étape 4 — livrée

- Migration initiale Supabase créée avec les 11 tables, RLS sur chaque table, politiques de lecture publique pour le contenu publié et gestion des lignes par leur propriétaire.
- Bucket Storage `media` public créé avec lecture publique des fichiers et opérations réservées au propriétaire authentifié.
- Contenu de départ (settings, navigation, hero, stats, work, services, whyUs, howItWorks, sideBySide, FAQ, contact, footer) inséré dans la migration ; le journal est initialisé sans articles.

## Étape 5 — livrée

- Clients Supabase navigateur/serveur créés avec la clé publique anon/publishable uniquement ; aucun secret `service_role` n’est exposé.
- Lecture CMS des sections visibles et des paramètres du site, avec cache de 60 secondes et repli sur `content/starting.json` en cas d’erreur ou d’absence de contenu.
- Les composants de page reçoivent maintenant leur contenu en props.
- Variables d’environnement Vercel ajoutées et migration SQL exécutée ; déploiement à vérifier dans Vercel.

## Étape 6 — livrée

- Authentification Supabase par email et mot de passe, avec formulaire de connexion en français.
- Middleware de protection des routes `/admin`, limité à l’adresse configurée dans `ADMIN_EMAIL`.
- Structure initiale de l’administration en français : navigation tactile, tableau de bord et cartes de sections à venir.
- Client Supabase admin avec clé `service_role`, protégé côté serveur uniquement.

## Étape 6b — livrée

- Page `/admin/login` refondue en panneau glass sur fond sombre, avec contrôle d’affichage du mot de passe et demande de réinitialisation par e-mail.
- Déconnexion réelle ajoutée via une route serveur `/api/auth/logout` et un bouton côté client.
- Instructions durables pour Copilot ajoutées dans `.github/copilot-instructions.md`.
- La page de réinitialisation et le SMTP Supabase restent à configurer.

## Correctif — RLS et ancres

- Politiques RLS versionnées dans `supabase/migrations/002_rls_policies.sql`.
- Section Journal masquée si aucun article n’est publié.
- Ancres vérifiées : `#top`, `#work`, `#services`, `#why-us`, `#how-it-works`, `#faq`, `#journal` (si affiché) et `#contact` correspondent à leurs éléments.
- Lien « Studio » du hero relié à `#top` au lieu d’un `href="#"` sans cible explicite.

## Décisions

- Stack : Next.js App Router, TypeScript, Tailwind CSS, avec Supabase pour le contenu CMS.
- Versions : Next.js 16.5.x, React 19.x, Tailwind CSS 4.3.x, TypeScript 5.x, Zod 3.23.x.
- Palette : fond `#032221`, cartes basées sur `#032221` et `#03624C`, accent `#2CC295`, texte `#F1F7F6`.
- Polices : Geist, Fraunces et Geist Mono.
- Interface mobile-first, sans animation et sans dépendance au modèle Humanly Studio.

## [À COMPLÉTER]

- Type de prestation des trois projets vitrine.
- Prix des services, si ces informations sont communiquées ultérieurement.
- Numéro WhatsApp (toujours à fournir).
- Liens sociaux à afficher dans le footer.
- Page de réinitialisation du mot de passe Supabase.
- Configuration SMTP Supabase.
