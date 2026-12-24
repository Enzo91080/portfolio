# STATE

**Phase actuelle:** Implementation — lot 8 en cours (revues faites, PR ouverte)

**Phases terminées:**

- Discovery — refonte DA d'un portfolio existant, contenu conservé (`brief.md`)
- Product & MVP — coque IDE + mêmes sections ; palette de commandes et terminal reportés (`product-spec.md`)
- UX — sitemap en fichiers, coque desktop/tablette/mobile, parcours en historique git (`ux.md`)
- Design — maquettes IDE validées (checkpoint C) dans https://claude.ai/artifact/UyuB1tdoNqgsYqXqRGoxam (`design.md`)
- Backlog — 9 lots ordonnés (`backlog.md`)
- Lot 8 (partiel) — revues sécurité et code corrigées, `next` 16.4.5, README
- Lot 7 — QA : Lighthouse 100 a11y/BP/SEO, LCP mobile 1,7 s, favicon et contraste gouttière corrigés
- Lot 6 — nettoyage contenu, CSS et dépendances de l'ancienne DA
- Lot 5 — études de cas et 404 dans la coque, sommaire, script de thème en ligne
- Lot 4 — sections de l'accueil en fichiers, ancienne DA de l'accueil supprimée
- Lot 3 — coque IDE branchée sur l'accueil
- Lot 2 — contenu IDE FR/EN + `lib/ide-files.ts`
- Lot 1 — polices + tokens IDE (alias transitoires jusqu'au lot 6)
- Lot 0 — branche `feat/ide-redesign`, base lint/typecheck/build verte (`progress.md`)
- Architecture — stack/API/DB inchangées ; nouvelle coque `components/ide/`, tokens et polices réécrits, types de contenu ajustés (`architecture.md`, `data-model.md`, `api.md`)

**Décisions validées:** voir `decisions.md` — objectif : remplacer le site en ligne (Vercel) à la même URL

**Blocages:**

- Avant production : CV PDF, URLs LinkedIn/GitHub/démo réelles, captures (voir backlog « Données réelles »)

- aucun (note : `format:check` déjà rouge sur `main`, préexistant)

**Prochaine action:**

- Validation visuelle par Enzo sur la preview Vercel de la PR ; fournir données réelles (CV, LinkedIn/GitHub, démo, captures) ; puis merge sur `main` (= prod) uniquement sur confirmation explicite, et contrôle post-déploiement.

**Dernière mise à jour:** 2026-12-23
