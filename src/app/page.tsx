import { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRightIcon, MailIcon, MapPinIcon, type LucideIcon } from "lucide-react";
import { CommandMenu } from "@/components/command-menu";
import { JotformStatus } from "@/components/jotform-status";
import { PrintButton } from "@/components/print-button";
import { RESUME_DATA } from "@/data/resume-data";
import { getDateDiff } from "@/lib/utils";

const title = `${RESUME_DATA.name} · ${RESUME_DATA.headline}`;

export const metadata: Metadata = {
  title,
  description: RESUME_DATA.summary,
  alternates: { canonical: "https://cv.cihat.dev" },
  openGraph: {
    title,
    description: RESUME_DATA.summary,
    url: "https://cv.cihat.dev",
    images: [{ url: "/avatar.jpg", width: 224, height: 224, alt: RESUME_DATA.name }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: RESUME_DATA.name,
  jobTitle: RESUME_DATA.headline,
  description: RESUME_DATA.summary,
  url: "https://cv.cihat.dev",
  image: "https://cv.cihat.dev/avatar.jpg",
  email: RESUME_DATA.contact.email,
  address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
  sameAs: RESUME_DATA.contact.social.map((social) => social.url),
  alumniOf: { "@type": "CollegeOrUniversity", name: "Firat University" },
  knowsAbout: Object.values(RESUME_DATA.skills).flat(),
};

function Row({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`grid gap-4 border-t border-hairline pt-8 md:grid-cols-[152px_1fr] md:gap-8 print:grid-cols-[120px_1fr] print:gap-6 print:pt-5 ${className}`}>
      <h2 className="text-[13px] font-medium leading-5 text-ink-3">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function IconTile({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "sm" | "md" }) {
  const box = size === "sm" ? "size-8 rounded-[10px] print:size-6 print:rounded-[7px]" : "size-10 rounded-xl print:size-7 print:rounded-lg";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center bg-brand-soft text-brand ${box}`}>
      <Icon className={size === "sm" ? "size-4 print:size-3" : "size-5 print:size-3.5"} strokeWidth={1.75} />
    </span>
  );
}

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, index) =>
        index % 2 ? (
          <strong key={index} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function host(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main className="mx-auto w-full max-w-[880px] px-6 py-16 md:px-10 md:py-24 print:max-w-none print:p-0">
        <header className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between print:flex-row">
          <div className="max-w-[560px]">
            <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.02em] text-ink md:text-[56px] print:text-[34px]">
              {RESUME_DATA.name}
            </h1>
            <p className="mt-3 text-lg leading-7 text-ink print:text-[14px] print:leading-5">{RESUME_DATA.headline}</p>
            <p className="mt-3 text-[15px] leading-6 text-ink-2 print:text-[12px] print:leading-[18px]">{RESUME_DATA.about}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-2 print:mt-3 print:text-[11px]">
              <span className="inline-flex items-center gap-2">
                <MapPinIcon className="size-4 text-ink-3" strokeWidth={1.5} />
                {RESUME_DATA.location}
              </span>
              <a href={`mailto:${RESUME_DATA.contact.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-ink">
                <MailIcon className="size-4 text-ink-3" strokeWidth={1.5} />
                {RESUME_DATA.contact.email}
              </a>
              {RESUME_DATA.contact.social.map((social) => (
                <a key={social.name} href={social.url} className="inline-flex items-center gap-2 transition-colors hover:text-ink">
                  <social.icon className="size-4 text-ink-3" />
                  <span className="print:hidden">{social.name}</span>
                  <span className="hidden print:inline">{host(social.url)}</span>
                </a>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 print:hidden">
              <PrintButton />
              <JotformStatus lastDay={RESUME_DATA.jotformLastDay} />
            </div>
          </div>
          <Image
            src="/avatar.jpg"
            alt={RESUME_DATA.name}
            width={112}
            height={112}
            priority
            className="size-24 rounded-2xl border border-hairline object-cover md:size-28 print:size-20"
          />
        </header>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:grid-cols-4 print:mt-6 print:grid-cols-4">
          {RESUME_DATA.highlights.map((item) => (
            <div key={item.label} className="bg-sheet p-5 print:p-3">
              <dt className="sr-only">{item.label}</dt>
              <dd className="mb-4 print:mb-2">
                <IconTile icon={item.icon} size="sm" />
              </dd>
              <dd className="font-serif text-[34px] leading-none tabular-nums text-ink print:text-[22px]">{item.value}</dd>
              <dd className="mt-2 text-[13px] leading-5 text-ink-2 print:text-[10px] print:leading-4">{item.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 space-y-12 print:mt-6 print:space-y-5">
          <Row label="About">
            <p className="max-w-[60ch] text-[15px] leading-7 text-ink-2 print:text-[11.5px] print:leading-[17px]">{RESUME_DATA.summary}</p>
          </Row>

          <Row label="Achievements">
            <div className="space-y-8 print:space-y-3">
              {RESUME_DATA.achievements.map((group) => (
                <div key={group.group}>
                  <h3 className="mb-4 text-[13px] font-medium text-ink-3 print:mb-2 print:text-[10px]">{group.group}</h3>
                  <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 print:grid-cols-2 print:gap-y-2.5">
                    {group.items.map((item) => (
                      <li key={item.title} className="avoid-break grid grid-cols-[40px_1fr] gap-4 print:grid-cols-[28px_1fr] print:gap-2.5">
                        <IconTile icon={item.icon} />
                        <div>
                          <p className="text-base font-semibold leading-6 text-ink print:text-[11.5px] print:leading-4">{item.title}</p>
                          <p className="mt-1 text-sm leading-[22px] text-ink-2 print:mt-0.5 print:text-[10px] print:leading-[14px]">
                            <Rich text={item.detail} />
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Row>

          <Row label="App studio">
            <p className="mb-6 max-w-[60ch] text-sm leading-6 text-ink-2 print:mb-3 print:text-[11px] print:leading-4">
              {RESUME_DATA.fieldsIntro}
            </p>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2 print:grid-cols-2 print:gap-y-2">
              {RESUME_DATA.fields.map((field) => (
                <div key={field.name} className="avoid-break grid grid-cols-[32px_1fr] gap-3 print:grid-cols-[24px_1fr] print:gap-2">
                  <IconTile icon={field.icon} size="sm" />
                  <div>
                    <dt className="text-[15px] font-semibold leading-6 text-ink print:text-[11px] print:leading-4">{field.name}</dt>
                    <dd className="text-sm leading-[22px] text-ink-2 print:text-[10px] print:leading-[14px]">{field.detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-6 text-ink-2 print:mt-3 print:text-[11px]">
              All apps at{" "}
              <a href="https://apps.cihat.dev" className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-brand">
                apps.cihat.dev
              </a>
            </p>
          </Row>

          <Row label="Experience">
            <ol className="space-y-10 print:space-y-4">
              {RESUME_DATA.work.map((work) => (
                <li key={work.company + work.start} className="avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="flex items-center gap-3 text-lg font-semibold leading-6 text-ink print:text-[13px]">
                      {work.logo ? (
                        <Image src={work.logo} alt="" width={40} height={40} className="size-10 rounded-xl border border-hairline bg-white object-contain p-1 print:size-6 print:rounded-md print:p-0.5" />
                      ) : null}
                      {work.link ? (
                        <a href={work.link} className="transition-colors hover:text-brand">{work.company}</a>
                      ) : (
                        work.company
                      )}
                      <span className="text-sm font-normal text-ink-3 print:text-[10px]">{work.location}</span>
                    </h3>
                    <p className="font-mono text-xs tabular-nums text-ink-3 print:text-[9.5px]">
                      {work.start} – {work.end} · {getDateDiff(work.start, work.end)}
                    </p>
                  </div>
                  <ol className="mt-4 space-y-4 border-l border-hairline pl-5 print:mt-2 print:space-y-2 print:pl-3">
                    {work.roles.map((role) => (
                      <li key={role.title + role.start} className="relative">
                        <span className="absolute -left-[23px] top-[9px] size-[5px] rounded-full bg-ink-3 print:-left-[15px]" />
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                          <p className="text-[15px] font-semibold leading-6 text-ink print:text-[11.5px] print:leading-4">{role.title}</p>
                          <p className="font-mono text-xs tabular-nums text-ink-3 print:text-[9px]">
                            {role.start} – {role.end}
                          </p>
                        </div>
                        <p className="mt-1 max-w-[62ch] text-sm leading-6 text-ink-2 print:text-[10.5px] print:leading-[15px]">{role.description}</p>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </Row>

          <Row label="Open source">
            <dl className="mb-4 flex flex-wrap gap-x-8 gap-y-2 print:mb-2">
              {RESUME_DATA.github.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <IconTile icon={item.icon} size="sm" />
                  </dd>
                  <dd className="font-serif text-2xl leading-none tabular-nums text-ink print:text-[16px]">{item.value}</dd>
                  <dd className="text-[13px] text-ink-2 print:text-[10px]">{item.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mb-6 text-sm leading-6 text-ink-2 print:mb-3 print:text-[10.5px] print:leading-4">{RESUME_DATA.githubNote}</p>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 print:grid-cols-2 print:gap-y-2">
              {RESUME_DATA.projects.map((project) => (
                <li key={project.title} className="avoid-break">
                  <a href={project.href} className="group inline-flex items-center gap-1 text-[15px] font-medium leading-6 text-ink print:text-[11.5px] print:leading-4">
                    <span className="font-semibold group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">{project.title}</span>
                    <ArrowUpRightIcon className="size-3.5 text-ink-3 transition-colors group-hover:text-brand print:hidden" strokeWidth={1.5} />
                  </a>
                  <p className="text-sm leading-[22px] text-ink-2 print:text-[10.5px] print:leading-[14px]">{project.description}</p>
                  <p className="mt-1 font-mono text-xs text-ink-3 print:text-[9px]">{project.techStack.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Writing and philosophy">
            <p className="mb-6 max-w-[60ch] font-serif text-xl leading-8 text-ink print:mb-3 print:text-[14px] print:leading-5">{RESUME_DATA.writingIntro}</p>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 print:grid-cols-2 print:gap-y-2">
              {RESUME_DATA.writing.map((item) => (
                <li key={item.title} className="avoid-break">
                  <a href={item.href} className="group grid grid-cols-[32px_1fr] gap-3 print:grid-cols-[24px_1fr] print:gap-2">
                    <IconTile icon={item.icon} size="sm" />
                    <div>
                      <p className="text-[15px] font-semibold leading-6 text-ink transition-colors group-hover:text-brand print:text-[11px] print:leading-4">{item.title}</p>
                      <p className="text-sm leading-[22px] text-ink-2 print:text-[10px] print:leading-[14px]">{item.detail}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Skills">
            <dl className="space-y-3 print:space-y-1">
              {Object.entries(RESUME_DATA.skills).map(([group, skills]) => (
                <div key={group} className="grid gap-1 sm:grid-cols-[136px_1fr] sm:gap-4 print:grid-cols-[110px_1fr]">
                  <dt className="text-sm leading-6 text-ink-3 print:text-[10.5px] print:leading-4">{group}</dt>
                  <dd className="text-sm leading-6 text-ink print:text-[10.5px] print:leading-4">{skills.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Row>

          <Row label="Education">
            {RESUME_DATA.education.map((education) => (
              <div key={education.school} className="flex flex-wrap items-baseline justify-between gap-x-4">
                <div>
                  <p className="text-[15px] font-medium leading-6 text-ink print:text-[12px]">{education.school}</p>
                  <p className="text-sm leading-6 text-ink-2 print:text-[10.5px]">{education.degree}</p>
                </div>
                <p className="font-mono text-xs tabular-nums text-ink-3 print:text-[9px]">
                  {education.start} – {education.end}
                </p>
              </div>
            ))}
          </Row>

        </div>

        <footer className="mt-16 border-t border-hairline pt-6 text-[13px] text-ink-3 print:hidden">
          Updated {RESUME_DATA.updated} · <a href="https://cihat.dev" className="transition-colors hover:text-ink">cihat.dev</a>
        </footer>

        <CommandMenu
          links={[
            { url: RESUME_DATA.personalWebsiteUrl, title: "Personal website" },
            { url: "https://apps.cihat.dev", title: "Apps" },
            ...RESUME_DATA.contact.social.map((social) => ({ url: social.url, title: social.name })),
          ]}
        />
      </main>
    </>
  );
}
