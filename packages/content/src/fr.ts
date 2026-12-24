import { caseStudyChromeFr, creneoFr, webcmsFr } from "./case-studies/fr.js";
import type { SiteContent } from "./types.js";

const email = "enzo.aime91@gmail.com";
const links = {
  cv: "/cv/enzo-aime-cv.pdf",
  linkedin: "https://www.linkedin.com/in/enzo-aime91/",
  github: "https://github.com/Enzo91080",
};

export const fr: SiteContent = {
  ide: {
    windowTitle: "enzo-aime — portfolio",
    filesNavLabel: "Fichiers du portfolio",
    explorerTitle: "Explorateur",
    openFilesLabel: "Fichiers ouverts",
    filesButton: "Fichiers",
    filesClose: "Fermer",
    statusBarLabel: "Barre d’état",
    status: { branch: "main", availability: "disponible — CDI", encoding: "UTF-8" },
    imagePane: { preview: "aperçu", meta: "1145 × 1374 · PNG" },
    notFound: {
      title: "Fichier introuvable",
      body: "Ce fichier n’existe pas ou a été déplacé.",
      back: "Ouvrir README.md",
    },
  },
  caseStudyChrome: caseStudyChromeFr,
  caseStudies: { creneo: creneoFr, webcms: webcmsFr },
  meta: {
    title: "Enzo AIME — Développeur Full-Stack",
    description:
      "Développeur Full-Stack basé dans la région d’Évry-Courcouronnes, spécialisé dans la création d’applications web modernes, performantes et bien structurées.",
    ogLocale: "fr_FR",
  },
  person: {
    titleLines: ["Enzo", "AIME"],
    email,
  },
  links,
  a11y: {
    skipToContent: "Aller au contenu",
    language: "Langue",
    themeToLight: "Passer en thème clair",
    themeToDark: "Passer en thème sombre",
    switchToLocale: { fr: "Afficher en français", en: "View in English" },
  },
  nav: {
    themeNames: { dark: "Sombre", light: "Clair" },
    menuFooter: [email, "Évry-Courcouronnes — disponible"],
  },
  hero: {
    ariaLabel: "Présentation",
    meta: ["Développeur Full-Stack", "24 ans", "Région d’Évry-Courcouronnes"],
    role: "Développeur Full-Stack",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    lead: "Je conçois des applications web complètes, de l’idée jusqu’au déploiement.",
    description:
      "Développeur Full-Stack basé dans la région d’Évry-Courcouronnes, spécialisé dans la création d’applications web modernes, performantes et bien structurées.",
    ctaProjects: "Voir mes projets",
    ctaCv: "Télécharger mon CV",
    ctaContact: "Me contacter",
    availability: "Disponible pour de nouvelles opportunités — CDI",
    portrait: {
      src: "/images/portrait.png",
      alt: "Portrait de Enzo AIME",
      width: 1145,
      height: 1374,
    },
  },
  projects: {
    label: "02 — Projets sélectionnés",
    title: "Deux produits réels, en production.",
    summary: "2 en ligne · 1 en préparation",
    featured: {
      slug: "creneo",
      meta: ["Projet principal", "SaaS · Réservation", "2025"],
      title: "Créneo",
      description:
        "Une plateforme SaaS qui permet aux instituts de gérer leur agenda, leurs prestations et la prise de rendez-vous en ligne — conçue, développée et déployée de bout en bout.",
      details: [
        { term: "Rôle", value: "Conception, front, back, déploiement" },
        {
          term: "Stack",
          value: "React · TypeScript · Node.js · Express · MongoDB · Docker · Nginx · GitLab CI",
        },
      ],
      status: "en ligne",
      caseStudyCta: "Lire l’étude de cas",
      demo: { label: "Démo en ligne", href: "https://creneo.example.com" },
      repository: { label: "Code sur GitHub", href: "https://github.com/prenom-nom/creneo" },
      media: { placeholder: "Capture Créneo — agenda de l’institut (desktop, 1600×1000)" },
    },
    secondary: {
      slug: "webcms",
      meta: ["Alternance", "Application interne"],
      title: "WebCMS",
      subtitle: "Arianespace",
      description:
        "Digitalisation et gestion de processus métier dans un environnement industriel exigeant : évolution, maintenance et fiabilisation d’une application existante.",
      details: [
        { term: "Période", value: "2024 — 2026" },
        { term: "Rôle", value: "Développeur Full-Stack alternant" },
        { term: "Périmètre", value: "Processus, SIPOC, imports, audit, administration" },
        { term: "Environnement", value: "React · TypeScript · Node.js · SSO / LDAP" },
      ],
      caseStudyCta: "Lire l’étude de cas",
      media: { placeholder: "Capture WebCMS anonymisée — vue arborescence des processus" },
      captions: ["Interface anonymisée — données fictives", "Code non public"],
    },
    upcoming: {
      title: "Nouveau projet",
      status: "En préparation — publication prochaine",
    },
  },
  about: {
    label: "03 — À propos",
    title: "Le besoin d’abord, le code ensuite.",
    text: {
      before: "Développeur Full-Stack junior, j’aime transformer un besoin concret en application ",
      highlight: "claire, robuste et agréable à utiliser.",
      after:
        " Je m’intéresse autant à l’expérience utilisateur qu’à l’architecture et à la qualité du code.",
    },
    details: [
      { term: "âge", value: "24 ans" },
      { term: "lieu", value: "Région d’Évry-Courcouronnes" },
      { term: "langues", value: "Français · Anglais" },
    ],
    cvLink: "CV en PDF",
  },
  skills: {
    label: "Compétences",
    intro: "Chaque compétence a servi sur un projet réel.",
    groups: [
      { key: "frontend", list: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
      { key: "backend", list: ["Node.js", "NestJS", "Express", "REST"] },
      { key: "data", list: ["PostgreSQL", "MongoDB", "Prisma"] },
      { key: "devops", list: ["Docker", "Git", "GitLab CI", "Nginx"] },
    ],
    codeLabel:
      "Compétences. Frontend : TypeScript, React, Next.js, Tailwind CSS. Backend : Node.js, NestJS, Express, REST. Données : PostgreSQL, MongoDB, Prisma. DevOps : Docker, Git, GitLab CI, Nginx.",
  },
  journey: {
    label: "04 — Parcours",
    command: "git log --graph",
    titleLines: ["Quatre ans,", "une trajectoire."],
    steps: [
      { period: "2022", title: "Premiers projets et développement web", commit: { hash: "0d1c3a8", lane: "main" } },
      {
        period: "2022 — 2024",
        commit: { hash: "5b2e7c9", lane: "branch", branch: "alternance/prezevent", refs: ["alternance/prezevent"] },
        title: "Développeur Web Full-Stack en alternance — Prezevent",
      },
      { period: "2022 — 2024", title: "Certification niveau 6 — Cloud Campus", commit: { hash: "2b6f9d4", lane: "main", tag: "niveau-6" } },
      {
        period: "2024 — 2026",
        commit: { hash: "4e8a21f", lane: "branch", branch: "alternance/arianespace", refs: ["alternance/arianespace"] },
        title: "Développeur Full-Stack en alternance — Arianespace",
        caseStudy: { slug: "webcms", label: "Voir l’étude de cas WebCMS" },
      },
      {
        period: "2024 — 2026",
        title: "Expert en développement logiciel — Niveau 7 — Ynov Campus",
        commit: { hash: "8d5a3f2", lane: "main", tag: "niveau-7" },
      },
      {
        period: "Aujourd’hui",
        commit: { hash: "a1f9e2c", lane: "main", refs: ["HEAD → main"] },
        title: "Projets personnels et nouvelles opportunités professionnelles",
        current: true,
      },
    ],
    merges: [
      { hash: "7c3d0b1", period: "2026", message: "Merge branch", branch: "alternance/arianespace" },
      { hash: "9e4f1a6", period: "2024", message: "Merge branch", branch: "alternance/prezevent" },
    ],
  },
  certifications: {
    label: "Diplômes & certifications",
    items: [
      {
        title: "Expert en développement logiciel — Niveau 7 (RNCP 39583)",
        issuer: "Ynov Campus",
        period: "2024 — 2026",
      },
      {
        title: "Certification professionnelle — Niveau 6",
        issuer: "Cloud Campus",
        period: "2022 — 2024",
      },
    ],
  },
  contact: {
    label: "05 — Contact",
    title: "Un projet, une opportunité ou simplement envie d’échanger ?",
    channels: [
      { label: "LinkedIn", href: links.linkedin, kind: "external" },
      { label: "GitHub", href: links.github, kind: "external" },
      { label: "CV — PDF", href: links.cv, kind: "download" },
    ],
    responseTime: "Réponse sous 48 h",
    form: {
      name: "Nom",
      email: "Email",
      message: "Message",
      privacy: "Vos données servent uniquement à vous répondre.",
      submit: "Envoyer le message",
      submitting: "Envoi en cours…",
      errors: {
        required: "Ce champ est requis.",
        too_short: "Ce champ est trop court.",
        too_long: "Ce champ est trop long.",
        invalid_email: "Adresse email invalide.",
      },
      failure: `L’envoi a échoué. Réessayez ou écrivez-moi directement à ${email}.`,
      sentLabel: "Message envoyé",
      sentTitle: "Merci — je reviens vers vous très vite.",
    },
  },
  footer: {
    copyright: "© 2026 Enzo AIME",
    credit: "Conçu et développé par mes soins",
    backToTop: "Retour en haut",
  },
};
