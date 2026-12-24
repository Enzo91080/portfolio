# Architecture — refonte DA « IDE »

> Refonte de présentation uniquement. Le monorepo, l'API, la base et le déploiement
> ne changent pas. Seuls `apps/web` (UI) et `packages/content` (types + textes de
> coque) évoluent.

**Stack choisie:** inchangée — Next.js 16 (App Router, RSC), React 19, Tailwind CSS 4,
motion, next-intl, radix-ui, react-hook-form + zod (`@portfolio/contracts`). Aucune
dépendance ajoutée : la DA IDE n'a besoin que de CSS, de `next/font` et des primitives
déjà présentes (Dialog radix pour le menu Fichiers). _Raison:_ aucun besoin nouveau ne
justifie une lib (pas de coloration syntaxique dynamique : les extraits de code sont
statiques et écrits à la main).

**Architecture générale:** inchangée.

```
apps/web  (Next.js, SSG par locale)  ──POST /contact──▶  apps/api (NestJS)
   ▲ lit                                                    ├─ PostgreSQL (Prisma)
packages/content (textes FR/EN typés)                        └─ Resend (email)
packages/contracts (schémas zod partagés)
```

**Apps / packages / modules — ce qui change dans `apps/web/src`:**

| Zone                          | Action      | Détail                                                                                                                                                                                                                                            |
| ----------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/globals.css`             | réécrit     | Tokens IDE (12 couleurs × 2 thèmes, `:root` = sombre, `[data-theme="light"]`), échelle typo, `@theme inline` Tailwind, alias shadcn conservés. Suppression des tokens portrait/plate/navbg.                                                       |
| `lib/fonts.ts`                | réécrit     | `JetBrains_Mono` (400/500/700/800, `--font-mono`) + `IBM_Plex_Sans` (400/500/600, `--font-sans`). Manrope/Inter/Geist Mono retirés.                                                                                                               |
| `lib/theme*.ts`               | conservés   | Mécanisme `data-theme` + script anti-flash + `useTheme` inchangés.                                                                                                                                                                                |
| `app/[locale]/layout.tsx`     | ajusté      | `themeColor` `#0E1015`, enveloppe `IdeShell`.                                                                                                                                                                                                     |
| `components/ide/`             | **nouveau** | Coque réutilisée par l'accueil, les études de cas et la 404 (voir ci-dessous).                                                                                                                                                                    |
| `components/hero/*`           | remplacé    | `hero-desktop` (scroll épinglé + strates, 424 lignes), `hero-mobile`, `portrait` supprimés → `sections/readme-section.tsx` + `ide/image-pane.tsx`.                                                                                                |
| `components/sections/*`       | restylés    | projects, about (+ `ide/code-block.tsx`), journey → `ide/git-log.tsx`, contact (logique `contact-form.tsx` conservée, seul le rendu change).                                                                                                      |
| `components/layout/*`         | remplacés   | `site-header`, `mobile-menu`, `site-footer`, `theme-toggle`, `locale-switcher` absorbés par la coque (titre, explorateur, status bar, menu Fichiers). La logique de `locale-switcher` (changement de route next-intl) est déplacée, pas réécrite. |
| `components/case-study/*`     | restylés    | Même contenu ; `case-study-header`, `next-project` restylés ; sommaire = `ide/outline.tsx`.                                                                                                                                                       |
| `components/primitives/*`     | revus       | `reveal` gardé (respecte reduced-motion) ; `mono-label` → `ide/section-comment.tsx` ; `availability`, `media-frame`, `container` adaptés.                                                                                                         |
| `hooks/use-active-section.ts` | conservé    | Alimente le contexte « fichier actif ».                                                                                                                                                                                                           |

**Composants de la coque (`components/ide/`):**

| Composant                             | Type    | Rôle                                                                                                                   |
| ------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| `ide-shell.tsx`                       | serveur | Grille titre / explorateur / éditeur / status bar ; reçoit l'arbre de fichiers et les libellés.                        |
| `active-file-provider.tsx`            | client  | Contexte : fichier actif (scroll-spy via `useActiveSection`) et section d'étude de cas. Seul état partagé de la coque. |
| `title-bar.tsx`                       | serveur | Pastilles aria-hidden, titre, slot mobile (fichier actif + bouton Fichiers).                                           |
| `explorer.tsx`                        | client  | Arbre de `<a href>` ; `aria-current="location"` sur le fichier actif ; replié en colonne d'icônes 768–1023.            |
| `editor-tabs.tsx` + `breadcrumbs.tsx` | client  | Onglets = liens ; fil d'Ariane aria-hidden.                                                                            |
| `gutter.tsx`                          | serveur | Numéros de ligne décoratifs (aria-hidden), masqués < 768.                                                              |
| `status-bar.tsx`                      | client  | Disponibilité, fichier actif, FR/EN (next-intl `Link`), thème (`useTheme`). `role="contentinfo"`.                      |
| `files-sheet.tsx`                     | client  | Menu Fichiers mobile/tablette — `Dialog` radix (focus piégé, Échap).                                                   |
| `outline.tsx`                         | client  | Sommaire des études de cas, suit le chapitre.                                                                          |
| `code-block.tsx`                      | serveur | `<pre>` avec tokens colorés passés en props (pas de parser), `aria-label` lisible.                                     |
| `git-log.tsx`                         | serveur | Parcours en graphe : lanes CSS, HEAD ambre, branche bleue.                                                             |
| `image-pane.tsx`                      | serveur | Portrait en onglet image (`next/image`, priority, AVIF/WebP).                                                          |
| `typed-lead.tsx`                      | client  | Frappe du lead une fois ; texte complet en `sr-only` ; coupé si `prefers-reduced-motion` (écoute du `change`).         |

Arbre de fichiers : constante typée dans `apps/web/src/lib/ide-files.ts`
(`id`, `fileName`, `ext`, `href`, `kind: section | case-study | asset | placeholder`).
Les noms de fichiers (`README.md`, `about.tsx`…) sont identiques en FR et EN, donc
hors de `packages/content` ; les libellés traduisibles y restent.

**Séparation front/back:** inchangée. Le front n'appelle que `POST /contact`.

**Flux de données:** `getContent(locale)` (build, RSC) → props des sections →
seuls les composants clients reçoivent le strict nécessaire (libellés, ids). Formulaire :
react-hook-form + `contactMessageSchema` → `fetch` API → codes d'erreur traduits côté
client (inchangé).

**API:** inchangée (voir `api.md`).

**Authentification & permissions:** aucune (site public). Inchangé.

**Cache:** pages statiques par locale (SSG) ; `next/image` pour le portrait et les
captures. Pas de cache applicatif.

**Stockage:** PostgreSQL pour les messages de contact (inchangé). Assets dans
`apps/web/public` ; le portrait PNG 1,9 Mo reste la source, servi optimisé par `next/image`.

**Services externes:** Resend (email), Google Fonts via `next/font` (auto-hébergées au build). Inchangé.

**Observabilité:** inchangée (health check API). Pas d'ajout.

**Environnements:** inchangés.

- Production : site sur **Vercel** (https://portfolio-dusky-ten-38.vercel.app, `apps/web/vercel.json`, build `turbo --filter=@portfolio/web`) ; API sur **Render** (`render.yaml`, auto-deploy) ; base **Neon** (PostgreSQL).
- Le site en ligne est le `main` actuel (ancienne DA « portrait en couches »). La refonte le **remplace sur place** : même projet Vercel, même URL, même API.
- Local : docker-compose.

**Stratégie de configuration:** inchangée (`lib/env.ts`, `NEXT_PUBLIC_*` pour l'URL d'API et du site).

**Stratégie des secrets:** inchangée (clé Resend et DB côté API uniquement, jamais côté web).

## Remplacement du site en ligne

- Travail sur `feat/ide-redesign`. Si l'intégration Git Vercel est active, chaque push crée une **preview** ; validation visuelle sur la preview avant merge.
- Mise en production = merge dans `main` (déclenche le déploiement production Vercel). Action externe : uniquement avec l'accord explicite d'Enzo.
- **URLs conservées** : `/fr`, `/en`, `/fr/projets/creneo`, `/fr/projets/webcms` et les ancres `#accueil #projets #apropos #parcours #contact` (liens déjà partagés, ex. `/fr#parcours`, SEO).
- **Formulaire sur preview** : l'API n'autorise que l'origine de production (`CORS_ORIGIN`). Sur une URL de preview, l'envoi échouera par CORS : tester l'envoi en local (API locale) ou après mise en production. Pas de changement de config API pour la refonte.
- **Retour arrière** : redéployer le déploiement précédent depuis Vercel (Instant Rollback) ou `git revert` du merge.

## Risques & parades

- **Sticky + scroll fenêtre** : titre, onglets, fil d'Ariane et explorateur en `position: sticky`, status bar `fixed` ; `scroll-padding-top` = hauteur de la coque pour que les ancres ne passent pas dessous.
- **Hydratation thème** : rien ne dépend du thème au rendu serveur (tout passe par CSS variables), donc pas d'écart d'hydratation.
- **Accessibilité** : la métaphore ne doit pas casser la sémantique — `nav` explorateur, `main`, `aria-current`, gouttière et pastilles `aria-hidden`, code doublé d'un `aria-label`.
- **Régression contenu** : les types de `packages/content` changent ; `tsc` sur web + content garantit qu'aucun texte FR/EN ne manque.
- **WebCMS** : pas de maquette IDE dédiée ; elle reprend le gabarit Créneo (décision par défaut).
