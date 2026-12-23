# STATE

**Phase actuelle:** Implementation — lots 0–6/8 terminés

**Phases terminées:**

- Discovery — refonte DA d'un portfolio existant, contenu conservé (`brief.md`)
- Product & MVP — coque IDE + mêmes sections ; palette de commandes et terminal reportés (`product-spec.md`)
- UX — sitemap en fichiers, coque desktop/tablette/mobile, parcours en historique git (`ux.md`)
- Design — maquettes IDE validées (checkpoint C) dans https://claude.ai/artifact/UyuB1tdoNqgsYqXqRGoxam (`design.md`)
- Backlog — 9 lots ordonnés (`backlog.md`)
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

- Lot 7 : QA — Lighthouse (a11y ≥ 95, perf ≥ 90) sur `/fr`, `/en`, études de cas et 404, navigation clavier complète, `prefers-reduced-motion`, contrastes clair/sombre ; test e2e Playwright optionnel (parcours accueil → étude de cas → contact).

**Dernière mise à jour:** 2026-12-23
