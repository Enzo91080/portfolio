# Design — DA « IDE »

## 4a. Brief

**Positionnement** : un développeur Full-Stack junior qui livre des produits complets.
Le site est son « projet ouvert » : on lit le développeur comme on lit un repo bien tenu.

**Personnalité** : précis, calme, outillé, un peu joueur dans les détails. Jamais gadget.

**Direction artistique** : éditeur de code fictif et original. Barre de titre,
explorateur, onglets, fil d'Ariane, gouttière numérotée, status bar. Le contenu est
rendu comme un « aperçu » lisible (titres, paragraphes, listes), le code n'apparaît
que là où il porte du sens et reste court et vrai.

**Idée graphique propre au produit** :

1. Le site **est** le repo d'Enzo : l'arbre de fichiers est la navigation
   (`README.md`, `projets/`, `about.tsx`, `parcours.log`, `contact.sh`).
2. Le **parcours en historique git** : chaque étape est un commit, l'alternance
   Arianespace est une branche qui part et revient, `HEAD → aujourd'hui` en ambre.
3. Le **portrait ouvert comme fichier image** dans un onglet à côté du README,
   avec ses métadonnées (dimensions, poids) comme un aperçu d'image d'éditeur.

### Palette (contrastes vérifiés WCAG AA)

| Token          | Sombre (défaut)    | Clair             | Usage                                   |
| -------------- | ------------------ | ----------------- | --------------------------------------- |
| bg             | `#0E1015`          | `#FAFAF7`         | zone éditeur                            |
| side           | `#0A0B0F`          | `#F3F3EF`         | explorateur, barre de titre, status bar |
| surface        | `#151821`          | `#FFFFFF`         | panneaux, captures, champs              |
| line           | `#242833`          | `#E2E2DA`         | filets, bordures                        |
| ink            | `#E4E7ED` (15.4:1) | `#16181D` (17:1)  | texte principal                         |
| muted          | `#8A92A3` (6.1:1)  | `#5B6170` (5.9:1) | texte secondaire                        |
| comment        | `#7A8396` (5.0:1)  | `#626876` (5.3:1) | titres en commentaire, méta             |
| kw (rose)      | `#FF8FA3`          | `#B4235A`         | mots-clés, tags de rôle                 |
| str (vert)     | `#B5E48C`          | `#3D7A17`         | chaînes, statut « en ligne »            |
| fn (bleu)      | `#7CC7FF`          | `#0B6BB0`         | noms de fichiers, liens de code         |
| num (orange)   | `#FFC46B`          | `#975A00`         | dates, nombres                          |
| accent (ambre) | `#FFB224`          | `#A15C00`         | curseur, onglet actif, CTA, focus, HEAD |

Ajustements par rapport à la proposition validée : commentaire sombre `#6B7385` →
`#7A8396` (4.0:1 échouait AA) ; accent clair `#B86E00` → `#A15C00` (3.9:1 échouait).
Texte sur bouton ambre : `#0E1015` en sombre (10.5:1), `#FFFFFF` en clair (5.2:1).

Règles couleur : les teintes de syntaxe codent du sens (type d'info), jamais de la
déco. L'ambre est le seul signal d'action / d'état actif. Pas de dégradé, pas de glow,
pas de scanlines, pas d'ombre sauf menus superposés.

### Typographie

- **JetBrains Mono** (400/500/700/800) : UI, titres, labels, code. Titres très serrés
  (letter-spacing −0.04 à −0.05 em).
  - Display (nom hero) : 800, clamp(56, 7vw, 112), line-height 0.92.
  - H2 section : 700, clamp(28, 3.2vw, 44).
  - Commentaire de section : 400, 13, couleur `comment` : `// 02 — Projets`.
  - UI (explorateur, onglets, status) : 400/500, 12–13.
- **IBM Plex Sans** (400/500/600) : paragraphes longs, 16/1.65, max 64ch.

### Grille & espacement

- Coque desktop : explorateur 248 px, gouttière 56 px, contenu max 920 px.
- Échelle 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 ; entre sections 120 px (desktop) / 72 (mobile).
- Rayons : 6 px (panneaux, captures, boutons), 999 seulement pour la pastille de disponibilité.

### Composants

- Barre de titre (pastilles neutres aria-hidden, titre centré `enzo-aime — portfolio`).
- Explorateur : arbre, icônes de type de fichier en glyphes colorés (`md` bleu, `tsx` rose, `log` orange, `sh` vert), fichier actif = fond surface + barre ambre 2 px à gauche.
- Onglets : onglet actif = texte ink + soulignement ambre 2 px ; pas de bouton fermer (ce sont des liens).
- Fil d'Ariane mono 12.
- Gouttière : numéros de ligne `comment`, aria-hidden.
- Boutons : primaire ambre plein ; secondaire bordure `line` ; tous ≥ 40 px desktop, 44 px mobile ; focus = outline ambre 2 px.
- Tag stack : mono 12, couleur syntaxe selon couche.
- Champ formulaire : prompt mono (`nom ›`) + label réel, bordure bas, focus = curseur bloc ambre et bordure ambre.
- Status bar : `● disponible — CDI` (vert str), branche `main`, section courante, FR/EN, thème, `UTF-8`.
- Historique git (parcours) : colonne graphe SVG + lignes commit (hash court, date num, titre ink).

### Iconographie

Pas de librairie d'icônes de marque. Glyphes simples dessinés en SVG inline 16 px
(dossier, fichier, image, branche), trait 1.5.

### Animations & micro-interactions

- Chargement : le README se « tape » une fois (lead uniquement, 1,2 s) ; curseur bloc ambre clignote (1 s) en fin de lead.
- Scroll : l'onglet actif, l'entrée active de l'explorateur, le fil d'Ariane et la status bar suivent la section visible.
- Hover projet : capture monte de 4 px, nom de fichier passe en ambre.
- `prefers-reduced-motion` : texte affiché d'emblée, curseur fixe, aucune translation.

### Responsive

- ≥ 1024 : coque complète.
- 768–1023 : explorateur réduit à une colonne d'icônes 48 px, panneau superposé au clic.
- < 768 : pas de gouttière ni d'explorateur latéral ; barre haute « fichier actif + bouton Fichiers », status bar réduite en bas ; portrait sous le titre du hero.

### Accessibilité

Liens `<a href>` réels dans l'explorateur et les onglets (`aria-current="location"`), status bar en `<footer>`, gouttière et pastilles `aria-hidden`, contrastes AA, focus visible ambre, skip link « Aller au contenu », formulaire avec labels visibles et `aria-describedby` sur les erreurs.

## 4b. Génération

Maquettes produites directement dans le projet Claude Design existant
(https://claude.ai/artifact/UyuB1tdoNqgsYqXqRGoxam), pages préfixées `IDE —` :

- `IDE — Direction.dc.html` : DA, palette, typo, composants, aperçus responsive.
- `IDE — Accueil.dc.html` : page d'accueil complète, thèmes sombre/clair fonctionnels.
- `IDE — Créneo.dc.html` : étude de cas (gabarit réutilisé pour WebCMS).
  Les anciennes pages restent pour comparaison.

## 4c. Analyse

- Pages créées dans le projet Claude Design (version 1798046835-23ff) : `IDE — Direction`, `IDE — Accueil`, `IDE — Créneo` + `portrait.jpg` (800×960, 78 Ko, converti depuis `apps/web/public/images/portrait.png` 1,9 Mo).
- Final (à reprendre en code) : tokens couleur des deux thèmes, échelle typo, coque (titre / explorateur / onglets / fil d'Ariane / gouttière / status bar), parcours git, formulaire terminal, sommaire d'étude de cas, breakpoints 1024 / 768.
- Prototype seulement (ne pas copier tel quel) : logique DCLogic, `image-slot` (emplacements de captures), FR/EN qui ne change que l'état du bouton, validation du formulaire simplifiée (le code garde les contracts + API Resend existants).
- Points d'attention pour le code : scroll-spy via IntersectionObserver ; frappe du lead avec texte complet en `sr-only` ; `aria-current` sur explorateur + onglets ; portrait à servir via `next/image` (AVIF/WebP) au lieu du PNG de 1,9 Mo ; page WebCMS IDE à dériver du gabarit Créneo.

## 4d. Validation

Validé par Enzo le 2026-12-23 (checkpoint C) sans retour : maquettes IDE acceptées telles quelles.
