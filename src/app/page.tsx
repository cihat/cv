import { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRightIcon, MailIcon, MapPinIcon, Rocket, type LucideIcon } from "lucide-react";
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
  image: RESUME_DATA.avatarUrl,
  email: RESUME_DATA.contact.email,
  address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
  sameAs: RESUME_DATA.contact.social.map((social) => social.url),
  alumniOf: { "@type": "CollegeOrUniversity", name: "Firat University" },
  knowsAbout: Object.values(RESUME_DATA.skills).flat(),
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className={`${label === "Experience" ? "" : "avoid-break "}grid gap-4 border-t border-hairline pt-8 md:grid-cols-[136px_1fr] md:gap-8 print:grid-cols-[96px_1fr] print:gap-5 print:pt-4`}>
      <h2 className="text-sm font-semibold leading-6 text-ink print:text-[11px] print:leading-4">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function IconTile({ icon: Icon, tone, size = "md" }: { icon: LucideIcon; tone: string; size?: "sm" | "md" }) {
  const box = size === "sm" ? "size-7 rounded-lg print:size-5 print:rounded-md" : "size-9 rounded-[11px] print:size-6 print:rounded-md";
  return (
    <span className={`tone-${tone} inline-flex shrink-0 items-center justify-center bg-tone text-tone-ink ${box}`}>
      <Icon className={size === "sm" ? "size-3.5 print:size-3" : "size-[18px] print:size-3.5"} strokeWidth={2} />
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

type Shot = { src: string; width: number; height: number; alt: string; url?: string };

function Gallery({ gallery }: { gallery: { kind: string; mascot?: boolean; images: readonly Shot[] } }) {
  if (gallery.kind === "phones") {
    return (
      <ul className="avoid-break mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6 print:mt-3 print:max-w-[78%] print:grid-cols-6 print:gap-2">
        {gallery.images.map((image) => (
          <li key={image.src} className="overflow-hidden rounded-[14px] border border-hairline bg-sheet shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <Image loading="eager" src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full" />
          </li>
        ))}
      </ul>
    );
  }

  if (gallery.kind === "browser") {
    return (
      <ul className={`avoid-break mt-4 grid gap-3 print:mt-3 ${gallery.images.length > 1 ? "sm:grid-cols-2 print:max-w-[78%]" : "sm:max-w-[60%] print:max-w-[40%]"}`}>
        {gallery.images.map((image) => (
          <li key={image.src} className="overflow-hidden rounded-xl border border-hairline bg-sheet shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
            <div className="flex items-center gap-1.5 border-b border-hairline px-3 py-2">
              <span className="size-2 rounded-full bg-[#ec6a5e]" />
              <span className="size-2 rounded-full bg-[#f4bf4f]" />
              <span className="size-2 rounded-full bg-[#61c554]" />
              <span className="ml-2 truncate font-mono text-[11px] text-ink-3">{image.url}</span>
            </div>
            <Image loading="eager" src={image.src} alt={image.alt} width={image.width} height={image.height} className="aspect-[16/10] h-auto w-full bg-white object-cover object-top" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={`avoid-break relative ${gallery.mascot ? "mt-12" : "mt-4"}`}>
      {gallery.mascot ? (
        <Image
          loading="eager"
          src="/jotform-apps/podo.webp"
          alt="Podo, the Jotform mascot"
          width={150}
          height={102}
          className="pointer-events-none absolute -top-[46px] right-3 z-10 w-[110px] drop-shadow-sm md:-top-[58px] md:w-[136px]"
        />
      ) : null}
      <div className="grid grid-cols-[1.6fr_1fr] gap-3 print:max-w-[78%]">
        {gallery.images.map((image) => (
          <Image
            key={image.src}
            loading="eager"
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-full w-full rounded-xl border border-hairline bg-white object-cover"
          />
        ))}
      </div>
    </div>
  );
}

function host(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main className="mx-auto w-full max-w-[840px] px-6 py-16 md:px-10 md:py-20 print:max-w-none print:p-0">
        <header className="flex flex-col-reverse gap-6 md:flex-row md:items-start md:justify-between print:flex-row">
          <div className="max-w-[580px]">
            <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-0.02em] text-ink md:text-[52px] print:text-[30px]">
              {RESUME_DATA.name}
            </h1>
            <p className="mt-2 text-lg font-medium leading-7 text-ink print:text-[13px] print:leading-5">{RESUME_DATA.headline}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 print:mt-1.5">
              <JotformStatus lastDay={RESUME_DATA.jotformLastDay} email={RESUME_DATA.contact.email} />
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-3 print:text-[10px]">
                <MapPinIcon className="size-4 print:size-3" strokeWidth={1.75} />
                {RESUME_DATA.location}
              </span>
            </div>
            <p className="mt-4 text-[15px] leading-6 text-ink-2 print:mt-2 print:text-[11px] print:leading-4">{RESUME_DATA.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2 print:mt-2 print:gap-x-3 print:gap-y-1">
              <li>
                <a href={`mailto:${RESUME_DATA.contact.email}`} className="group inline-flex h-9 items-center gap-2 rounded-full border border-hairline bg-sheet pl-1 pr-3.5 text-[13px] font-medium text-ink-2 transition-colors hover:border-ink/20 hover:bg-raised hover:text-ink print:h-auto print:gap-1 print:border-0 print:bg-transparent print:p-0 print:text-[10px]">
                  <span className="tone-amber inline-flex size-7 items-center justify-center rounded-full bg-tone text-tone-ink print:size-auto print:bg-transparent">
                    <MailIcon className="size-3.5 print:size-3" strokeWidth={1.75} />
                  </span>
                  {RESUME_DATA.contact.email}
                </a>
              </li>
              {RESUME_DATA.contact.social.map((social) => (
                <li key={social.name}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" className="group inline-flex h-9 items-center gap-2 rounded-full border border-hairline bg-sheet pl-1 pr-3.5 text-[13px] font-medium text-ink-2 transition-colors hover:border-ink/20 hover:bg-raised hover:text-ink print:h-auto print:gap-1 print:border-0 print:bg-transparent print:p-0 print:text-[10px]">
                    <span className={`tone-${social.tone} inline-flex size-7 items-center justify-center rounded-full bg-tone text-tone-ink print:size-auto print:bg-transparent`}>
                      <social.icon className="size-3.5 print:size-3" />
                    </span>
                    {host(social.url)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Image
            src="/avatar.jpg"
            alt={RESUME_DATA.name}
            width={112}
            height={112}
            priority
            className="size-24 rounded-2xl border border-hairline object-cover md:size-28 print:size-[72px]"
          />
        </header>

        <dl className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 print:mt-5 print:grid-cols-4 print:gap-2">
          {RESUME_DATA.highlights.map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-hairline bg-sheet p-4 print:gap-2 print:rounded-lg print:p-2">
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <IconTile icon={item.icon} tone={item.tone} />
              </dd>
              <dd className="min-w-0">
                <span className="block text-xl font-semibold leading-6 tabular-nums text-ink print:text-[13px] print:leading-4">{item.value}</span>
                <span className="block text-xs leading-4 text-ink-2 print:text-[8.5px] print:leading-3">{item.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 space-y-10 print:mt-5 print:space-y-4">
          <Row label="What I bring">
            <ul className="grid gap-3 sm:grid-cols-2 print:grid-cols-4 print:gap-2">
              {RESUME_DATA.strengths.map((item) => (
                <li key={item.title} className="flex items-start gap-3 rounded-2xl border border-hairline bg-sheet p-4 print:flex-col print:gap-1 print:rounded-lg print:p-2">
                  <IconTile icon={item.icon} tone={item.tone} size="sm" />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold leading-5 text-ink print:text-[10px] print:leading-[13px]">{item.title}</span>
                    <span className="mt-0.5 block text-[13px] leading-5 text-ink-2 print:text-[8.5px] print:leading-3">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Experience">
            <ol className="space-y-9 print:space-y-3">
              {RESUME_DATA.work.map((work) => (
                <li key={work.company + work.start}>
                  <div className="keep-next flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <h3 className="flex items-center gap-3 text-lg font-semibold leading-6 text-ink print:gap-2 print:text-[12.5px] print:leading-4">
                      {work.logo ? (
                        <Image
                          src={work.logo}
                          alt=""
                          width={44}
                          height={44}
                          loading="eager"
                          className="size-11 rounded-xl border border-hairline bg-white object-contain p-1 print:size-7 print:rounded-md print:p-0.5"
                        />
                      ) : (
                        <span className="tone-amber inline-flex size-11 items-center justify-center rounded-xl bg-tone text-tone-ink print:size-7 print:rounded-md">
                          <Rocket className="size-5 print:size-3.5" strokeWidth={2} />
                        </span>
                      )}
                      {work.link ? (
                        <a href={work.link} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brand">
                          {work.company}
                        </a>
                      ) : (
                        work.company
                      )}
                      <span className="text-sm font-normal text-ink-3 print:text-[9.5px]">{work.location}</span>
                    </h3>
                    <p className="font-mono text-xs tabular-nums text-ink-3 print:text-[8.5px]">
                      {work.start} – {work.end} · {getDateDiff(work.start, work.end)}
                    </p>
                  </div>
                  <ol className="ml-[21px] mt-3 space-y-4 border-l border-hairline pl-6 print:ml-[13px] print:mt-1.5 print:space-y-1.5 print:pl-4">
                    {work.roles.map((role) => (
                      <li key={role.title + role.start} className="avoid-break relative">
                        <span className="absolute -left-[28px] top-[8px] size-[8px] rounded-full border-2 border-paper bg-ink-3 print:-left-[19px] print:top-[4px] print:size-[6px]" />
                        <div className="flex flex-wrap items-center justify-between gap-x-4">
                          <p className="flex items-center gap-2 text-[15px] font-semibold leading-6 text-ink print:gap-1.5 print:text-[11px] print:leading-4">
                            {"product" in role ? (
                              <a href={role.product.href} target="_blank" rel="noopener noreferrer" aria-label={role.product.name} className="shrink-0">
                                <Image src={role.product.logo} alt="" width={24} height={24} loading="eager" className="size-6 rounded-md print:size-4" />
                              </a>
                            ) : null}
                            {role.title}
                          </p>
                          <p className="font-mono text-xs tabular-nums text-ink-3 print:text-[8.5px]">
                            {role.start} – {role.end}
                          </p>
                        </div>
                        <ul className="mt-1 space-y-1 print:mt-0.5 print:space-y-0">
                          {role.points.map((point) => (
                            <li key={point} className="relative pl-4 text-sm leading-[22px] text-ink-2 print:pl-3 print:text-[10px] print:leading-[14px]">
                              <span className="absolute left-0 top-[11px] h-px w-2 bg-ink-3 print:top-[7px] print:w-1.5" />
                              <Rich text={point} />
                            </li>
                          ))}
                        </ul>
                        {"gallery" in role ? <Gallery gallery={role.gallery} /> : null}
                        {work.company === "Independent" ? (
                          <ul className="mt-5 flex flex-wrap gap-2 print:mt-2 print:gap-1">
                            {RESUME_DATA.fields.map((field) => (
                              <li
                                key={field.name}
                                className={`tone-${field.tone} inline-flex items-center gap-1.5 rounded-full bg-tone py-1 pl-2 pr-3 text-xs font-medium text-tone-ink print:gap-1 print:py-0.5 print:pl-1.5 print:pr-2 print:text-[8.5px]`}
                              >
                                <field.icon className="size-3.5 print:size-2.5" strokeWidth={2} />
                                {field.name}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </Row>

          <Row label="Skills">
            <dl className="space-y-2 print:space-y-0.5">
              {Object.entries(RESUME_DATA.skills).map(([group, skills]) => (
                <div key={group} className="grid gap-1 sm:grid-cols-[128px_1fr] sm:gap-4 print:grid-cols-[96px_1fr] print:gap-3">
                  <dt className="text-sm font-medium leading-6 text-ink print:text-[10px] print:leading-4">{group}</dt>
                  <dd className="text-sm leading-6 text-ink-2 print:text-[10px] print:leading-4">{skills.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </Row>

          <Row label="Open source">
            <dl className="mb-4 flex flex-wrap gap-x-6 gap-y-2 print:mb-2">
              {RESUME_DATA.github.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <IconTile icon={item.icon} tone={item.tone} size="sm" />
                  </dd>
                  <dd className="text-sm text-ink-2 print:text-[10px]">
                    <strong className="font-semibold tabular-nums text-ink">{item.value}</strong> {item.label}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="avoid-break grid gap-x-6 gap-y-2 sm:grid-cols-3 print:grid-cols-3 print:gap-y-1">
              {RESUME_DATA.projects.map((project) => (
                <li key={project.title}>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-sm font-semibold leading-6 text-ink print:text-[10.5px] print:leading-4">
                    <span className="group-hover:underline group-hover:decoration-brand group-hover:underline-offset-4">{project.title}</span>
                    <ArrowUpRightIcon className="size-3.5 text-ink-3 transition-colors group-hover:text-brand print:hidden" strokeWidth={1.75} />
                  </a>
                  <p className="text-[13px] leading-5 text-ink-2 print:text-[9.5px] print:leading-[13px]">{project.description}</p>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Education">
            {RESUME_DATA.education.map((education) => (
              <div key={education.school} className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-sm leading-6 text-ink-2 print:text-[10px] print:leading-4">
                  <strong className="font-semibold text-ink">{education.school}</strong> · {education.degree}
                </p>
                <p className="font-mono text-xs tabular-nums text-ink-3 print:text-[8.5px]">
                  {education.start} – {education.end}
                </p>
              </div>
            ))}
          </Row>

          <Row label="Writing">
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 print:grid-cols-3 print:gap-y-1.5">
              {RESUME_DATA.writing.map((item) => (
                <li key={item.title}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 print:gap-2">
                    <IconTile icon={item.icon} tone={item.tone} size="sm" />
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-5 text-ink transition-colors group-hover:text-brand print:text-[10px] print:leading-[13px]">
                        {item.title}
                      </span>
                      <span className="block text-[13px] leading-5 text-ink-2 print:text-[9px] print:leading-3">{item.detail}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Row>
        </div>

        <footer className="mt-14 border-t border-hairline pt-6 text-[13px] text-ink-3 print:hidden">
          Updated {RESUME_DATA.updated} · <a href="https://cihat.dev" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">cihat.dev</a>
        </footer>

        <PrintButton floating />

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
