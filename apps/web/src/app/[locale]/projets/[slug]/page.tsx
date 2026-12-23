import { getContent, isProjectSlug, projectSlugs } from "@portfolio/content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { CreneoCaseStudy, creneoOutline } from "@/components/case-study/creneo-case-study";
import { NextProject } from "@/components/case-study/next-project";
import { WebcmsCaseStudy, webcmsOutline } from "@/components/case-study/webcms-case-study";
import { IdeShell } from "@/components/ide/ide-shell";
import { Outline } from "@/components/ide/outline";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { caseStudyFiles } from "@/lib/ide-files";

// Known case studies are prerendered; any other slug renders on request and
// calls notFound(), so it gets the localized 404 inside the editor shell.

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projets/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isProjectSlug(slug)) return {};
  const { seo } = getContent(locale).caseStudies[slug];
  const pathFor = (target: (typeof routing.locales)[number]) =>
    getPathname({ locale: target, href: { pathname: "/projets/[slug]", params: { slug } } });

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: pathFor(locale),
      languages: { fr: pathFor("fr"), en: pathFor("en"), "x-default": pathFor("fr") },
    },
    openGraph: {
      type: "article",
      title: seo.title,
      description: seo.description,
      url: pathFor(locale),
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[locale]/projets/[slug]">) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale) || !isProjectSlug(slug)) notFound();
  setRequestLocale(locale);

  const content = getContent(locale);
  const study = content.caseStudies[slug];

  const chrome = content.caseStudyChrome;
  const skillGroups = content.skills.groups;
  const outline = study.kind === "product" ? creneoOutline(study) : webcmsOutline(study);

  return (
    <IdeShell
      locale={locale}
      content={content}
      file={caseStudyFiles[slug]}
      explorerPanel={<Outline title={chrome.tocLabel} items={outline} />}
    >
      <main id="contenu">
        {study.kind === "product" ? (
          <CreneoCaseStudy study={study} counter={chrome.counter} skillGroups={skillGroups} />
        ) : (
          <WebcmsCaseStudy study={study} counter={chrome.counter} skillGroups={skillGroups} />
        )}
      </main>
      <NextProject
        navLabel={`${chrome.backLabel} · ${chrome.nextLabel}`}
        backLabel={chrome.backLabel}
        nextLabel={chrome.nextLabel}
        next={study.next}
      />
    </IdeShell>
  );
}
