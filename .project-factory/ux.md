# UX — Refonte DA « IDE »

## Principe

Approche A : une page longue scrollable, habillée en éditeur. La coque IDE (titre,
explorateur, onglets, status bar) est fixe. Le contenu défile dans la zone éditeur.
Chaque section est un « fichier », rendu en aperçu lisible (titres, paragraphes,
listes), avec des touches de code uniquement là où elles portent du sens.

## Sitemap

```
/[locale]                      Accueil (page longue)
  #accueil   → README.md        hero + portrait.jpg en onglet image à côté
  #projets   → projets/         index des projets (creneo.md, webcms.md, a-venir.md)
  #apropos   → about.tsx        à propos + compétences
  #parcours  → parcours.log     parcours façon historique git
  #contact   → contact.sh       formulaire + canaux
/[locale]/projets/creneo        Étude de cas (fichier projets/creneo.md ouvert)
/[locale]/projets/webcms        Étude de cas (fichier projets/webcms.md ouvert)
404                             « File not found » dans la même coque
```

## Coque (desktop ≥ 1024 px)

| Zone                         | Contenu                                                                | Comportement                                                                            |
| ---------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Barre de titre               | `enzo-aime — portfolio`, 3 pastilles neutres décoratives (aria-hidden) | Fixe                                                                                    |
| Explorateur (gauche, 240 px) | Arbre de fichiers = nav. Dossier `projets/` dépliable.                 | Clic = scroll vers ancre ; fichier actif surligné (scroll-spy). Liens `<a href>` réels. |
| Onglets                      | Onglet du fichier visible + `portrait.jpg` dans le hero                | L'onglet actif suit la section (pas d'onglets fermables : ce sont des liens).           |
| Fil d'Ariane                 | `enzo > projets > creneo.md`                                           | Informatif                                                                              |
| Gouttière                    | Numéros de ligne                                                       | Décoratif (aria-hidden), continue sur toute la page                                     |
| Status bar (bas)             | `● disponible — CDI` · section courante · FR/EN · thème · `UTF-8`      | FR/EN et thème sont de vrais boutons                                                    |

## Tablette (768–1023 px)

Explorateur replié en barre d'icônes (40 px) ; clic ouvre un panneau superposé.
Onglets et status bar conservés.

## Mobile (< 768 px)

- Barre du haut : nom du fichier actif + bouton « Fichiers » (ouvre l'explorateur plein écran, numéroté, focus piégé, Échap ferme).
- Pas de gouttière, pas d'onglet portrait : le portrait passe sous le titre du hero.
- Status bar fixe en bas, réduite : disponibilité + FR/EN + thème. Cibles ≥ 44 px.
- Aucun comportement au survol seul.

## Écrans

### README.md — Hero

- **Objectif** : en un écran, qui / quoi / disponible / où voir les preuves.
- **Infos** : nom (grand titre), « Développeur Full-Stack », lead, méta (24 ans, Évry, CDI), stack en 4 lignes courtes. À droite : onglet `portrait.jpg` avec la photo (métadonnées image : 1145×1374).
- **Actions** : Voir mes projets (CTA ambre), Télécharger mon CV, Me contacter.
- **Sortie** : #projets, CV PDF, #contact.

### projets/ — Index

- **Objectif** : donner envie d'ouvrir Créneo.
- **Infos** : Créneo en vedette (capture, description, rôle, stack, statut `prod`), WebCMS (alternance Arianespace, interface anonymisée), projet à venir (`a-venir.md` grisé, « en préparation »).
- **Actions** : Lire l'étude de cas, Démo, GitHub.
- **Sortie** : /projets/creneo, /projets/webcms, liens externes.

### about.tsx — À propos & compétences

- **Infos** : texte de présentation (aperçu lisible), faits (âge, lieu, langues), compétences en 4 groupes (Frontend, Backend, Data, DevOps) rendus comme un objet typé court et réel.
- **Actions** : CV en PDF.

### parcours.log — Parcours

- **Signature** : historique façon `git log --graph` : chaque étape est un commit (date, titre), la branche `alternance/arianespace` part et revient, `HEAD → aujourd'hui` en ambre.
- **Infos** : 4 étapes + certification niveau 6.
- **Actions** : lien vers l'étude de cas WebCMS.

### contact.sh — Contact

- **Infos** : titre, canaux (LinkedIn, GitHub, CV), « Réponse sous 48 h ».
- **Formulaire** : Nom, Email, Message (labels réels visibles, style prompt `nom:`). Validation au blur + à l'envoi, messages existants (`required`, `too_short`, `too_long`, `invalid_email`).
- **États** : repos, focus (curseur bloc ambre), erreur (message sous le champ + `aria-describedby`), envoi (bouton désactivé « Envoi en cours… »), succès (sortie terminal `✓ Message envoyé` + titre de remerciement), échec (message avec email direct).

### Études de cas (creneo.md, webcms.md)

- Même coque ; l'explorateur montre le fichier ouvert ; le sommaire (« Outline ») des sections 01–08 apparaît sous l'explorateur et suit le scroll.
- En-tête : titre, sous-titre, méta, liens Démo/GitHub.
- Sections numérotées existantes, titres en commentaire `// 01 — Contexte`.
- Bas de page : « Fichier suivant → webcms.md ».

### 404

- « File not found : `<chemin>` » + lien vers README.md.

## États globaux

- Chargement : contenu statique, pas de spinner. Images avec dimensions fixes (pas de CLS).
- Pas de JS : navigation par ancres fonctionne, thème suit le système.
- `prefers-reduced-motion` : pas de curseur clignotant, pas de frappe animée, transitions en fondu.
