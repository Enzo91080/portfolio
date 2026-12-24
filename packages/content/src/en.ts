import { caseStudyChromeEn, creneoEn, webcmsEn } from "./case-studies/en.js";
import type { SiteContent } from "./types.js";

const email = "enzo.aime91@gmail.com";
const links = {
  cv: "/cv/enzo-aime-cv.pdf",
  linkedin: "https://www.linkedin.com/in/enzo-aime91/",
  github: "https://github.com/Enzo91080",
};

export const en: SiteContent = {
  ide: {
    windowTitle: "enzo-aime — portfolio",
    filesNavLabel: "Portfolio files",
    explorerTitle: "Explorer",
    openFilesLabel: "Open files",
    filesButton: "Files",
    filesClose: "Close",
    statusBarLabel: "Status bar",
    status: { branch: "main", availability: "available — full-time", encoding: "UTF-8" },
    imagePane: { preview: "preview", meta: "1145 × 1374 · PNG" },
    notFound: {
      title: "File not found",
      body: "This file does not exist or has been moved.",
      back: "Open README.md",
    },
  },
  caseStudyChrome: caseStudyChromeEn,
  caseStudies: { creneo: creneoEn, webcms: webcmsEn },
  meta: {
    title: "Enzo AIME — Full-Stack Developer",
    description:
      "Full-Stack developer based near Évry-Courcouronnes, focused on modern, fast and well-structured web applications.",
    ogLocale: "en_US",
  },
  person: {
    titleLines: ["Enzo", "AIME"],
    email,
  },
  links,
  a11y: {
    skipToContent: "Skip to content",
    language: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    switchToLocale: { fr: "Afficher en français", en: "View in English" },
  },
  nav: {
    themeNames: { dark: "Dark", light: "Light" },
    menuFooter: [email, "Évry-Courcouronnes — available"],
  },
  hero: {
    ariaLabel: "Introduction",
    meta: ["Full-Stack Developer", "24 y/o", "Évry-Courcouronnes area, France"],
    role: "Full-Stack Developer",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    lead: "I build complete web applications, from the first idea to deployment.",
    description:
      "Full-Stack developer based near Évry-Courcouronnes, focused on modern, fast and well-structured web applications.",
    ctaProjects: "See my work",
    ctaCv: "Download my resume",
    ctaContact: "Get in touch",
    availability: "Open to new opportunities — full-time",
    portrait: {
      src: "/images/portrait.png",
      alt: "Portrait of Enzo AIME",
      width: 1145,
      height: 1374,
    },
  },
  projects: {
    label: "02 — Selected work",
    title: "Two real products, in production.",
    summary: "2 live · 1 in progress",
    featured: {
      slug: "creneo",
      meta: ["Main project", "SaaS · Booking", "2025"],
      title: "Créneo",
      description:
        "A SaaS platform that lets beauty salons manage their calendar, services and online booking — designed, built and deployed end to end.",
      details: [
        { term: "Role", value: "Design, front end, back end, deployment" },
        {
          term: "Stack",
          value: "React · TypeScript · Node.js · Express · MongoDB · Docker · Nginx · GitLab CI",
        },
      ],
      status: "live",
      caseStudyCta: "Read the case study",
      demo: { label: "Live demo", href: "https://creneo.example.com" },
      repository: { label: "Code on GitHub", href: "https://github.com/prenom-nom/creneo" },
      media: { placeholder: "Créneo screenshot — salon calendar (desktop, 1600×1000)" },
    },
    secondary: {
      slug: "webcms",
      meta: ["Work-study", "Internal application"],
      title: "WebCMS",
      subtitle: "Arianespace",
      description:
        "Digitising and managing business processes in a demanding industrial environment: evolving, maintaining and hardening an existing application.",
      details: [
        { term: "Period", value: "2024 — 2026" },
        { term: "Role", value: "Full-Stack developer (work-study)" },
        { term: "Scope", value: "Processes, SIPOC, imports, audit, administration" },
        { term: "Environment", value: "React · TypeScript · Node.js · SSO / LDAP" },
      ],
      caseStudyCta: "Read the case study",
      media: { placeholder: "Anonymised WebCMS screenshot — process tree view" },
      captions: ["Anonymised interface — sample data", "Private codebase"],
    },
    upcoming: {
      title: "New project",
      status: "In progress — coming soon",
    },
  },
  about: {
    label: "03 — About",
    title: "The need first, the code second.",
    text: {
      before: "Junior Full-Stack developer, I enjoy turning a concrete need into an application that is ",
      highlight: "clear, robust and pleasant to use.",
      after: " I care as much about user experience as about architecture and code quality.",
    },
    details: [
      { term: "age", value: "24 y/o" },
      { term: "location", value: "Évry-Courcouronnes area" },
      { term: "languages", value: "French · English" },
    ],
    cvLink: "Resume (PDF)",
  },
  skills: {
    label: "Skills",
    intro: "Every skill has been used on a real project.",
    groups: [
      { key: "frontend", list: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
      { key: "backend", list: ["Node.js", "NestJS", "Express", "REST"] },
      { key: "data", list: ["PostgreSQL", "MongoDB", "Prisma"] },
      { key: "devops", list: ["Docker", "Git", "GitLab CI", "Nginx"] },
    ],
    codeLabel:
      "Skills. Frontend: TypeScript, React, Next.js, Tailwind CSS. Backend: Node.js, NestJS, Express, REST. Data: PostgreSQL, MongoDB, Prisma. DevOps: Docker, Git, GitLab CI, Nginx.",
  },
  journey: {
    label: "04 — Journey",
    command: "git log --graph",
    titleLines: ["Four years,", "one trajectory."],
    steps: [
      { period: "2022", title: "First projects and web development", commit: { hash: "0d1c3a8", lane: "main" } },
      {
        period: "2022 — 2024",
        commit: { hash: "5b2e7c9", lane: "branch", branch: "work-study/prezevent", refs: ["work-study/prezevent"] },
        title: "Full-Stack web developer, work-study — Prezevent",
      },
      { period: "2022 — 2024", title: "Level 6 certification — Cloud Campus", commit: { hash: "2b6f9d4", lane: "main", tag: "level-6" } },
      {
        period: "2024 — 2026",
        commit: { hash: "4e8a21f", lane: "branch", branch: "work-study/arianespace", refs: ["work-study/arianespace"] },
        title: "Full-Stack developer, work-study — Arianespace",
        caseStudy: { slug: "webcms", label: "See the WebCMS case study" },
      },
      {
        period: "2024 — 2026",
        title: "Software development expert, level 7 — Ynov Campus",
        commit: { hash: "8d5a3f2", lane: "main", tag: "level-7" },
      },
      {
        period: "Today",
        commit: { hash: "a1f9e2c", lane: "main", refs: ["HEAD → main"] },
        title: "Personal projects and new professional opportunities",
        current: true,
      },
    ],
    merges: [
      { hash: "7c3d0b1", period: "2026", message: "Merge branch", branch: "work-study/arianespace" },
      { hash: "9e4f1a6", period: "2024", message: "Merge branch", branch: "work-study/prezevent" },
    ],
  },
  certifications: {
    label: "Degrees & certifications",
    items: [
      {
        title: "Software development expert — Level 7 (master’s equivalent)",
        issuer: "Ynov Campus",
        period: "2024 — 2026",
      },
      {
        title: "Professional certification — Level 6 (bachelor’s equivalent)",
        issuer: "Cloud Campus",
        period: "2022 — 2024",
      },
    ],
  },
  contact: {
    label: "05 — Contact",
    title: "A project, an opportunity, or just want to talk?",
    channels: [
      { label: "LinkedIn", href: links.linkedin, kind: "external" },
      { label: "GitHub", href: links.github, kind: "external" },
      { label: "Resume — PDF", href: links.cv, kind: "download" },
    ],
    responseTime: "Reply within 48 h",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      privacy: "Your details are only used to reply to you.",
      submit: "Send message",
      submitting: "Sending…",
      errors: {
        required: "This field is required.",
        too_short: "This field is too short.",
        too_long: "This field is too long.",
        invalid_email: "Invalid email address.",
      },
      failure: `Sending failed. Try again or email me directly at ${email}.`,
      sentLabel: "Message sent",
      sentTitle: "Thank you — I’ll get back to you very soon.",
    },
  },
  footer: {
    copyright: "© 2026 Enzo AIME",
    credit: "Designed and built by me",
    backToTop: "Back to top",
  },
};
