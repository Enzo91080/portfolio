import type { SiteContent } from "@portfolio/content";
import type { Locale } from "@portfolio/contracts";
import { FileSection, SectionHeading } from "@/components/ide/file-section";
import { ContactForm } from "./contact-form";

type ContactSectionProps = {
  contact: SiteContent["contact"];
  email: string;
  locale: Locale;
};

const channelClass =
  "border-line hover:text-accent flex h-14 items-center justify-between gap-4 border-b font-mono text-[15px] font-medium";

/** contact.sh: direct channels on one side, the form as a terminal session on the other. */
export function ContactSection({ contact, email, locale }: ContactSectionProps) {
  return (
    <FileSection id="contact" firstLine={249} labelledBy="contact-title">
      <div className="max-w-[960px]">
        <SectionHeading id="contact-title" comment={contact.label} title={contact.title} />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <ul className="border-line border-t">
              <li>
                <a href={`mailto:${email}`} className={channelClass}>
                  <span className="min-w-0 break-all">{email}</span>
                  <span aria-hidden="true" className="text-comment text-[12px]">
                    @
                  </span>
                </a>
              </li>
              {contact.channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    download={channel.kind === "download" || undefined}
                    className={channelClass}
                  >
                    {channel.label}
                    <span aria-hidden="true" className="text-comment text-[12px]">
                      {channel.kind === "download" ? "↓" : "↗"}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-comment mt-5 font-mono text-[13px]">{`// ${contact.responseTime}`}</p>
          </div>

          <div className="border-line bg-surface overflow-hidden rounded-md border">
            <div className="border-line text-muted flex h-[34px] items-center justify-between border-b px-3 font-mono text-[12px]">
              <span className="text-ink flex items-center gap-2">
                <span aria-hidden="true" className="text-str text-[10px] font-bold">
                  sh
                </span>
                contact.sh
              </span>
              <span aria-hidden="true">terminal</span>
            </div>
            <div className="px-[22px] pt-5 pb-6">
              <ContactForm copy={contact.form} locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </FileSection>
  );
}
