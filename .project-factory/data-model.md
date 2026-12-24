# Data Model

## Base de données

Aucun changement. Table unique `contact_messages` (Prisma `ContactMessage`) :
`id` cuid, `name` varchar(120), `email` varchar(254), `message` text, `locale` enum fr/en,
`created_at` timestamp ; index sur `created_at`. Aucune migration pour la refonte.

## Modèle de contenu (`packages/content/src/types.ts`)

La refonte change la forme du contenu, pas la base.

### Supprimé

- `hero.layers` (`HeroLayer[]`), `hero.transitionLabel`, `hero.transitionTitle`, `hero.scrollHint`, `hero.portrait.placeholder` — liés au hero à strates.
- `skills.intro` actuel (« Les mêmes couches que l'architecture du hero… ») — remplacé.

### Ajouté

- `ide` (libellés de coque, traduits) :
  - `windowTitle`, `explorerTitle`, `outlineTitle`, `openFilesLabel`, `filesButton`, `filesClose`
  - `status`: `{ branch, availability, encoding }`
  - `imagePane`: `{ previewLabel, meta }` (ex. « 800 × 960 · JPG »)
  - `notFound`: `{ title, pathLabel, backLabel }`
- `hero.role` (`<Développeur Full-Stack />`), `hero.stack` (liste courte de puces).
- `skills.intro` (« Chaque compétence a servi sur un projet réel. ») et `skills.code` : groupes rendus par `CodeBlock`.
- `journey.steps[].commit` : `{ hash: string; lane: "main" | "branch"; refs?: string[]; head?: boolean; tag?: string }`, plus une étape `merge` dérivée (`kind: "commit" | "merge"`). Hashs : chaînes fixes de 7 caractères, identiques FR/EN.

### Conservé

`meta`, `person`, `links`, `a11y`, `nav.items` (ids de section = ancres), `projects`,
`about`, `certifications`, `contact` (+ messages d'erreur indexés par `ContactErrorCode`),
`footer`, `caseStudies`, `caseStudyChrome`.

## Stratégie de migrations

Aucune migration SQL. Changement de types de contenu fait en un commit avec FR et EN
mis à jour ensemble ; `tsc` vérifie que les deux langues respectent le type.

## Données sensibles

Inchangé : email/nom/message des visiteurs, côté API uniquement. L'adresse email d'Enzo
est déjà publique dans le contenu (choix existant).
