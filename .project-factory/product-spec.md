# Product spec — Refonte DA « IDE »

## Vision

Le portfolio d'Enzo devient un éditeur de code fictif et original : on « ouvre » le
développeur comme on ouvre un projet. La métaphore sert la lecture, elle ne la gêne
jamais.

## Utilisateurs

- **Recruteur non technique** : veut comprendre vite qui, quoi, disponible quand, et
  télécharger le CV. Ne doit jamais devoir lire du code.
- **Recruteur / manager technique** : veut des preuves concrètes (architecture,
  choix techniques, code, démo).

## Parcours principaux

1. Arriver → comprendre le profil en un écran → voir les projets.
2. Ouvrir une étude de cas → lire → passer au projet suivant ou revenir.
3. Contacter (formulaire) ou télécharger le CV.
4. Changer de langue ou de thème.

## Fonctionnalités

### MVP (refonte)

- Coque IDE : barre de titre, explorateur (navigation par ancres), onglets (section
  active), gouttière, status bar (disponibilité, langue, thème).
- Hero : `about.tsx` court et réel à côté du portrait ouvert dans un onglet image.
- Projets : Créneo (principal), WebCMS, projet à venir.
- À propos + compétences.
- Parcours.
- Contact : formulaire + canaux (LinkedIn, GitHub, CV).
- Études de cas Créneo et WebCMS dans la même coque.
- Thèmes sombre (défaut) et clair, préférence système, toggle.
- FR/EN.
- Responsive complet (coque simplifiée sur mobile).
- Accessibilité AA, `prefers-reduced-motion`.

### Reportées

- Palette de commandes Ctrl/Cmd + K — sympa, pas nécessaire pour décrocher un entretien.
- Raccourcis clavier avancés.
- Mini-terminal interactif (commandes tapées).
- Thèmes supplémentaires.

## Critères de réussite

- Remplace le portfolio en ligne (https://portfolio-dusky-ten-38.vercel.app) à la même URL, sans casser les URLs ni les ancres existantes.
- Un recruteur non technique identifie nom, métier, disponibilité et les 2 projets
  sans scroller sur desktop 1440×900.
- Tout le contenu actuel (FR + EN) est présent, sans perte.
- Lighthouse : accessibilité ≥ 95, performance ≥ 90 (mobile).
- Contraste AA dans les deux thèmes.
- Le formulaire de contact fonctionne comme aujourd'hui.
