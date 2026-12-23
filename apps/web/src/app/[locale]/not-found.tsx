import { getContent } from "@portfolio/content";
import { getLocale } from "next-intl/server";
import { CASE_PADDING } from "@/components/case-study/case-section";
import { IdeShell } from "@/components/ide/ide-shell";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { missingFile } from "@/lib/ide-files";

/** A missing page opens as a missing file, inside the same editor. */
export default async function NotFound() {
  const requested = await getLocale();
  const locale =
    routing.locales.find((candidate) => candidate === requested) ?? routing.defaultLocale;
  const content = getContent(locale);
  const { notFound } = content.ide;

  return (
    <IdeShell locale={locale} content={content} file={missingFile}>
      <main id="contenu" className={CASE_PADDING}>
        <p className="text-comment font-mono text-[13px]">{"// 404"}</p>
        <h1 className="mt-3.5 font-mono text-[length:clamp(40px,6vw,88px)] leading-[0.95] font-extrabold tracking-[-0.06em]">
          {notFound.title}
        </h1>
        <p className="text-muted mt-6 max-w-[52ch]">{notFound.body}</p>
        <div className="mt-8">
          <Button asChild>
            <Link href="/">{notFound.back}</Link>
          </Button>
        </div>
      </main>
    </IdeShell>
  );
}
