# Decisions

- **2026-12-23** — Refonte de la DA uniquement, contenu et périmètre fonctionnel conservés — _Raison:_ brownfield, contenu déjà validé — _Type:_ décision par défaut
- **2026-12-23** — Livrable : maquette (projet Claude Design existant) puis code — _Raison:_ valider visuellement avant de réécrire apps/web — _Type:_ validée par l'utilisateur
- **2026-12-23** — Direction : Terminal / technique, variante IDE moderne (éditeur fictif original, sans marque existante) — _Raison:_ choix de l'utilisateur ; familier pour recruteurs tech, lisible — _Type:_ validée par l'utilisateur
- **2026-12-23** — Thèmes sombre (défaut) + clair, toggle et préférence système — _Type:_ validée par l'utilisateur
- **2026-12-23** — Portrait affiché comme fichier image `portrait.jpg` ouvert dans un onglet du hero — _Type:_ validée par l'utilisateur
- **2026-12-23** — Approche A : page longue scrollable habillée en IDE (explorateur = nav par ancres, onglet actif = section visible, contenu en aperçu lisible) — _Raison:_ SEO, a11y, mobile, réutilise la structure actuelle — _Type:_ validée par l'utilisateur
- **2026-12-23** — Passage du brainstorming superpowers au workflow project-factory en gardant les décisions ci-dessus — _Type:_ validée par l'utilisateur
- **2026-12-23** — Palette de commandes, raccourcis avancés, mini-terminal interactif, thèmes supplémentaires : reportés — _Raison:_ YAGNI, pas nécessaires à l'objectif (CDI) — _Type:_ décision par défaut
- **2026-12-23** — Parcours rendu comme un historique git (signature visuelle) — _Raison:_ idée propre au produit, chronologie lisible — _Type:_ décision par défaut
- **2026-12-23** — Nouvelles pages de maquette ajoutées au projet Claude Design existant, anciennes pages conservées pour comparaison — _Raison:_ garder l'historique — _Type:_ décision par défaut
- **2026-12-23** — Ajustement contraste : comment sombre #7A8396, accent clair #A15C00 (les valeurs proposées échouaient AA) — _Type:_ décision par défaut
- **2026-12-23** — Maquettes IDE (Direction, Accueil, Créneo) validées au checkpoint C — _Type:_ validée par l'utilisateur
- **2026-12-23** — Aucune dépendance ajoutée ; stack, API, base et déploiement inchangés ; refonte limitée à apps/web + types/textes de packages/content — _Raison:_ besoin purement visuel — _Type:_ décision par défaut
- **2026-12-23** — Nouvelle coque dans `apps/web/src/components/ide/` ; hero à strates et header/menu actuels supprimés — _Type:_ décision par défaut
- **2026-12-23** — Extraits de code écrits à la main (tokens en props), pas de lib de coloration syntaxique — _Raison:_ contenu statique, poids JS nul — _Type:_ décision par défaut
- **2026-12-23** — Noms de fichiers de l'arbre (README.md, about.tsx…) dans `apps/web/src/lib/ide-files.ts`, hors contenu traduit — _Raison:_ identiques en FR/EN — _Type:_ décision par défaut
- **2026-12-23** — Page WebCMS IDE dérivée du gabarit Créneo, sans maquette dédiée — _Type:_ décision par défaut
- **2026-12-23** — La refonte remplace le portfolio en ligne (Vercel, https://portfolio-dusky-ten-38.vercel.app) à la même URL ; API Render et base Neon inchangées — _Type:_ validée par l'utilisateur
- **2026-12-23** — URLs et ancres de section conservées (`/fr`, `/en`, `/projets/*`, `#accueil #projets #apropos #parcours #contact`) — _Raison:_ liens déjà partagés, SEO — _Type:_ décision par défaut
- **2026-12-23** — Mise en production = merge `feat/ide-redesign` → `main` après validation de la preview Vercel — _Type:_ décision par défaut

## Archivées

- DA « Le portrait en couches » (Manrope/Inter/Geist Mono, accent bleu #4D7CFE, hero épinglé à strates) — remplacée par la DA IDE le 2026-12-23.
