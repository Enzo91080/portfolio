import { getContent } from "@portfolio/content";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { IdeShell } from "@/components/ide/ide-shell";
import { EditorFooter } from "@/components/ide/editor-footer";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { JourneySection } from "@/components/sections/journey-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ReadmeSection } from "@/components/sections/readme-section";
import { routing } from "@/i18n/routing";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const content = getContent(locale);

  return (
    <IdeShell locale={locale} content={content}>
      <main id="contenu">
        <ReadmeSection
          hero={content.hero}
          person={content.person}
          cvHref={content.links.cv}
          imagePane={content.ide.imagePane}
        />
        <ProjectsSection projects={content.projects} skillGroups={content.skills.groups} />
        <AboutSection about={content.about} skills={content.skills} cvHref={content.links.cv} />
        <JourneySection journey={content.journey} certifications={content.certifications} />
        <ContactSection contact={content.contact} email={content.person.email} locale={locale} />
      </main>
      <EditorFooter footer={content.footer} />
    </IdeShell>
  );
}
