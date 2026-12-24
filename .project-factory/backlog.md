# Backlog — refonte DA « IDE »

> Branche dédiée `feat/ide-redesign`. Chaque lot se termine par `pnpm lint`,
> `pnpm typecheck`, `pnpm build` verts et un commit. Le site doit rester utilisable
> à la fin de chaque lot (pas d'état cassé entre deux commits).
> Constat : aucun test automatisé ni CI dans le repo aujourd'hui.

## Lot 0 — Préparation

- [x] Créer la branche `feat/ide-redesign` depuis `main`.
- [x] Vérifier l'état de départ : `pnpm lint`, `pnpm typecheck`, `pnpm build` verts (noter tout échec préexistant dans `progress.md`).

## Lot 1 — Fondations visuelles

- [x] `lib/fonts.ts` : JetBrains Mono (400/500/700/800) + IBM Plex Sans (400/500/600) via `next/font`, variables `--font-mono` / `--font-sans`.
- [x] `globals.css` : tokens IDE sombre (`:root`) + clair (`[data-theme="light"]`), `@theme inline` (couleurs `bg side surface line ink muted comment kw str fn num accent on-accent hover`), alias shadcn remappés, `scroll-padding-top`, `::selection`, focus ambre, reduced-motion.
- [x] `layout.tsx` : `themeColor` `#0E1015`.
- [x] Contrôle : les pages existantes buildent et s'affichent avec les nouvelles couleurs/polices (aucun token supprimé encore utilisé — `grep` des anciens noms).

## Lot 2 — Contenu

- [x] `packages/content/src/types.ts` : ajouter `ide`, `hero.role`, `hero.stack`, `skills.code`, `journey.steps[].commit` ; garder les anciens champs le temps de la migration.
- [x] `fr.ts` / `en.ts` : remplir les nouveaux champs (textes des maquettes ; EN traduit).
- [x] `apps/web/src/lib/ide-files.ts` : arbre de fichiers typé (sections, études de cas, CV, `a-venir.md`).

## Lot 3 — Coque IDE (`components/ide/`)

- [x] `active-file.tsx` (contexte + `useActiveSection`).
- [x] `title-bar.tsx`, `explorer.tsx` (+ repli tablette 52 px), `editor-header.tsx` (onglets + fil d'Ariane), `file-badge.tsx`, `file-link.tsx`.
- [x] `status-bar.tsx` : disponibilité, fichier actif, FR/EN (logique extraite dans `hooks/use-locale-switch.ts`), thème (`useTheme`).
- [x] Menu Fichiers (dans `title-bar.tsx`) : Dialog radix (focus piégé, Échap, fermeture au clic sur un lien puis défilement vers l'ancre).
- [x] `ide-shell.tsx` assemblant le tout ; branché sur l'accueil à la place de `SiteHeader` (`SiteFooter` reste dans l'éditeur jusqu'au lot 4).
- [x] Contrôle : ordre de tabulation (skip link → Fichiers/explorateur → contenu → status bar), `aria-current` suit le scroll, menu Fichiers à 375 px, thème clair à 768 px, pas de débordement horizontal.
- Reporté au lot 4 : `gutter.tsx` (numéros de ligne, dépend des sections).

## Lot 4 — Sections de l'accueil

- [x] `readme-section.tsx` + `ide/typed-lead.tsx` + `ide/image-pane.tsx` (remplacent `components/hero/*`, supprimés).
- [x] `projects-section.tsx` restylé (Créneo vedette, WebCMS, `a-venir.md`) + `ide/stack-line.tsx` (stack colorée par couche).
- [x] `about-section.tsx` + `ide/code-block.tsx` (compétences en `export const skills`, lecture `sr-only`, retour à la ligne au lieu d'un défilement).
- [x] `journey-section.tsx` + `ide/git-log.tsx` (graphe, HEAD ambre, branche alternance) ; `journey-timeline.tsx` supprimé.
- [x] `contact-section.tsx` en panneau terminal ; `contact-form.tsx` : rendu seulement (prompt `›`, erreurs, envoi, succès `$ ./contact.sh --send`, échec), logique et appel API inchangés.
- [x] `ide/file-section.tsx` (gouttière numérotée + titre en commentaire) et `ide/editor-footer.tsx` ; `site-header`, `mobile-menu`, `site-footer` supprimés ; `Button` restylé (rayon 6, mono).
- Restent jusqu'au lot 5 : `layout/locale-switcher.tsx` et `layout/theme-toggle.tsx` (utilisés par `case-study-header`).

## Lot 5 — Études de cas & 404

- [x] Gabarit commun : coque (`IdeShell` prend désormais `file`) + `ide/outline.tsx` (sommaire suivi au scroll, ≥ 1024 px) + `case-study/case-section.tsx` + « Fichier suivant » (`next-project.tsx`).
- [x] `creneo-case-study.tsx` restylé (architecture en couches + pipeline CI) ; 4 titres de section ajoutés au contenu FR/EN (fonctionnalités, choix, galerie, résultat) comme sur la maquette.
- [x] `webcms-case-study.tsx` restylé sur le même gabarit (ancres `w1…w7` → ids lisibles).
- [x] `not-found.tsx` : « Fichier introuvable » (`404.md`) dans la coque ; `[locale]/[...rest]` + `dynamicParams` par défaut pour que toute URL inconnue reçoive cette 404 (avant : 404 générique de Next).
- [x] Script de thème : `next/script` remplacé par `components/theme-script.tsx` (script en ligne du guide Next 16 + rattrapage client), sinon la 404 ignorait le thème clair.
- [x] Supprimés : `case-study-header`, `split-row`, `layout/locale-switcher`, `layout/theme-toggle`, `primitives/{availability,container,mono-label,reveal}`, CSS `container-site` et `[data-reveal]`.

## Lot 6 — Nettoyage contenu & code mort

- [x] Contenu (`types.ts`, `fr.ts`, `en.ts`) : retirés `HeroLayer`/`hero.layers`, `transition*`, `scrollHint`, `hero.mobile`, `nav.items` + `menuOpen/Close/Title`, `a11y.mainNav`, `person.fullName/initials`, `ide.outlineTitle`, numéros de projets, `mobileMedia`, `about.facts`, `skills.groups[].number/name/items` ; `hero.portrait` devient un `ImageAsset` (plus de placeholder).
- [x] CSS : alias transitoires retirés (`accent-soft`, `navbg`, `plate*`, `shadow-float`, `--breakpoint-wide`, `font-display`) ; alias shadcn gardés (voulus au lot 1, `components.json`).
- [x] Dépendance `motion` retirée (plus aucun import) ; variante `Button` `accent` (doublon de `primary`) et taille `lg` (inutilisée) retirées.

## Lot 7 — QA (Phase 8)

- [x] Parcours navigateur (prod `next start`) : accueil, études de cas, 404 FR/EN, thème clair/sombre ; 1440 / 1024 / 412 / 375 px vérifiés aux lots 3–7. 768 et 320 px non revérifiés à ce lot.
- [x] Accessibilité : Lighthouse 100 sur `/fr` (mobile, clair), `/en` (desktop, sombre), `/fr/projets/creneo`, `/en/projects/webcms`, 404 (snapshot) ; contraste de la gouttière corrigé (2,31:1 → ≈ 4,9:1) ; `prefers-reduced-motion` : lead affiché d'emblée, aucune animation ; clavier : lien d'évitement, ordre logique, honeypot hors tabulation, focus visible (outline ambre 2 px).
- [x] Performance : trace mobile (Slow 4G, CPU ×4) sur `/fr` : LCP 1 667 ms, CLS 0 ; desktop CLS 0,042. Pistes mineures non traitées : CSS bloquant (≈ 0,5 s FCP), image portrait (≈ 20 kB), polyfills (≈ 14 kB).
- [x] Best Practices 96 → 100 : favicon `app/icon.svg` ajouté (404 console).
- [ ] Décision tests automatisés : smoke test Playwright proposé, en attente de la décision d'Enzo.

## Données réelles à fournir par Enzo (bloquant avant mise en production)

- [ ] CV PDF : `apps/web/public/cv/` est vide alors que le site pointe vers `/cv/prenom-nom-cv.pdf` (FR) et `/cv/prenom-nom-resume.pdf` (EN) → lien 404, déjà le cas en ligne.
- [ ] URL LinkedIn réelle (actuellement `linkedin.com/in/prenom-nom`).
- [ ] URL GitHub réelle (actuellement `github.com/prenom-nom`) et dépôt Créneo.
- [ ] URL de démo Créneo (actuellement `creneo.example.com`).
- [ ] Captures d'écran Créneo / WebCMS (emplacements vides dans la maquette et le site).

## Lot 8 — Sécurité & livraison (Phases 9–11)

- [x] Revue `ecc:security-reviewer` : aucune faille introduite par la branche (pas de secret, aucun `target="_blank"`, honeypot + zod conservés, script de thème sans donnée utilisateur). Préexistant corrigé : `next` 16.3.8 → 16.4.5 (GHSA-2464-fhr4-w9xw, GHSA-673q-mjm6-r5xr, GHSA-p3m5-59mp-jv5r).
- [x] Revue `ecc:react-reviewer` : 2 moyens + 3 mineurs, tous corrigés (décalage du lead tapé, section active après saut d'ancre, `scroll-padding-bottom`, première frame de frappe, code mort).
- [x] Mise à jour README (coque éditeur, tokens, thème).
- [x] Push de la branche → preview Vercel ; validation visuelle par Enzo sur la preview (envoi du formulaire testé en local, CORS).
- [x] PR #1 vers `main`, fusionnée le 2026-12-24 après validation d'Enzo ; merge = mise en production Vercel à la même URL (action externe : confirmation explicite d'Enzo).
- [x] Contrôle post-déploiement (routes 200, 404 ok, API /health 200, CORS preflight ok depuis le domaine de prod ; envoi réel du formulaire non fait) : `/fr`, `/en`, ancres, études de cas, envoi réel du formulaire, Lighthouse en production ; rollback Vercel prêt si besoin.

## Suivi sécurité (PR séparée, hors refonte)

- [ ] Dépendances API/outillage signalées par `pnpm audit` (préexistant) : `multer` ≥ 2.5.0, `body-parser` ≥ 2.4.0, `zod` ≥ 4.6.6, `cross-spawn`, `effect`, `pnpm` ≥ 12.10.0, `fast-uri`, `minimatch`, `qs`, `semver`.

## Reporté (hors refonte)

- Palette de commandes Ctrl/Cmd + K, raccourcis avancés, mini-terminal interactif, thèmes supplémentaires.
