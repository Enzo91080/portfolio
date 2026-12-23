# Brief — Discovery

> Projet existant (brownfield). Il s'agit d'une refonte de la direction artistique du
> portfolio, pas d'un nouveau produit. Le contenu et le périmètre fonctionnel actuels
> servent de base.

**Problème à résoudre:** Le portfolio actuel (DA « portrait en couches » : éditorial,
sombre/clair, Manrope/Inter/Geist Mono, accent bleu, filets fins) ne convient plus à
Enzo. Il veut une identité visuelle complètement différente, plus marquée « développeur ».

**Cible:** Recruteurs (techniques et non techniques), managers techniques, prospects
pour un CDI de développeur Full-Stack.

**Contexte:** Visite courte (≈ 30 s pour le premier écran), desktop majoritaire côté
recruteurs, mais mobile fréquent depuis LinkedIn.

**Objectif principal:** Décrocher un CDI : le visiteur retient une image forte
(« c'est un dev ») et une preuve (Créneo, WebCMS), puis contacte ou télécharge le CV.

**Proposition de valeur:** Un développeur Full-Stack junior qui livre des produits
complets, de l'idée au déploiement, présenté dans un univers d'éditeur de code
cohérent avec son métier.

**Contraintes:**

- Garder la stack existante (Next.js 16, Tailwind 4, motion, next-intl, API contact via Resend).
- Garder le contenu existant (`packages/content`), FR + EN.
- Lisible par un recruteur non technique malgré la métaphore IDE.
- Accessibilité WCAG AA, `prefers-reduced-motion`, performances.
- Aucune marque d'éditeur existant (pas de logo ni de nom de produit réel).

**Plateforme cible:** Web responsive (desktop, tablette, mobile).

**Fonctionnalités essentielles (premier tri):**

- Accueil : hero, projets, à propos + compétences, parcours, contact.
- Études de cas Créneo et WebCMS.
- Thèmes sombre et clair, FR/EN.
- Formulaire de contact (API existante).
- Téléchargement du CV.

**Fonctionnalités secondaires:**

- Palette de commandes (Ctrl/Cmd + K).
- Raccourcis clavier façon éditeur.

**Données manipulées:** Contenu statique (`packages/content`) ; messages de contact
(nom, email, message, langue) enregistrés en PostgreSQL (`contact_messages`) et
notifiés par email via Resend. Inchangé par la refonte.

**Authentification / rôles utilisateurs:** Aucune.

**Contraintes légales / sécurité spécifiques:** RGPD minimal pour le formulaire de
contact (mention d'usage des données, déjà présente). Anti-spam déjà géré côté API.
