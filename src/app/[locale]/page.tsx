"use client";

import { ArrowUpRight, ChevronDown, Mail, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { UNIQUE_FIELDNOTES } from "@/data/fieldnotes";
import { RESEARCH_DIRECTIONS } from "@/data/research-directions";
import { KEYWORD_GROUPS } from "@/data/keywords";
import { UPDATES, UPDATE_TYPE_CONFIG } from "@/data/updates";
import { FEATURED_PROJECTS, OPENCLAW_SKILLS, CORE_LESSONS, METHODOLOGY } from "@/data/agent";
import ZoneSectionHeading from "@/components/ZoneSectionHeading";
import Subscribe from "@/components/Subscribe";
import { useDict } from "@/i18n/DictionaryContext";
import { localizedHref } from "@/lib/navigation";

/* ── i18n helper: pick localized field ── */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function t(item: any, field: string, locale: string): string {
  if (locale === "en") {
    const enField = `${field}En`;
    if (enField in item && item[enField]) return item[enField] as string;
  }
  return item[field] as string;
}

/* ── Direction card color mapping ── */
const DIRECTION_COLORS: Record<string, { border: string }> = {
  teal: { border: "border-l-[#4fd1c5]" },
  blue: { border: "border-l-[#3b82f6]" },
  purple: { border: "border-l-[#c4b5fd]" },
  amber: { border: "border-l-[#f59e0b]" },
};

/* ═══════════════════════════════════════════════════
   Main Page — Dual Soul Coexistence
   ═══════════════════════════════════════════════════ */

export default function Home() {
  const { dict, locale } = useDict();
  const sortedNotes = [...UNIQUE_FIELDNOTES].sort((a, b) => b.date.localeCompare(a.date));

  /* ── Confidence styles (for fieldnotes) — uses dict ── */
  const CONFIDENCE_STYLES: Record<string, { border: string; badge: string; label: string }> = {
    high: { border: "border-[#22c55e]", badge: "bg-[#22c55e]/10 text-[#22c55e]", label: dict.home.confidenceHigh },
    medium: { border: "border-[#eab308]", badge: "bg-[#eab308]/10 text-[#eab308]", label: dict.home.confidenceMedium },
    speculative: { border: "border-[#a78bfa]", badge: "bg-[#a78bfa]/10 text-[#a78bfa]", label: dict.home.confidenceSpeculative },
  };

  return (
    <div className="home-content page-enter">
      {/* ═══ HERO ═══ */}
      <section className="pb-8 pt-4 lg:pt-8" aria-label="Hero">
        <p className="text-sm text-[#8892b0] max-w-lg leading-relaxed">
          {dict.hero.text}
        </p>

        {/* Nav Links */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {[
            { label: dict.hero.projectsLink, href: `/${locale}/projects` },
            { label: dict.hero.aboutLink, href: `/${locale}/about` },
            { label: dict.hero.experienceLink, href: `/${locale}/experience` },
          ].map((cta) => (
            <Link
              key={cta.href}
              href={cta.href}
              className={`quiet-link inline-flex min-h-11 items-center rounded-md px-4 py-2 text-sm font-medium text-[#4fd1c5] ${cta.href.endsWith("/projects") ? "border border-[#4fd1c5]/40 bg-[#4fd1c5]/5" : "border border-transparent"}`}
            >
              {cta.label} →
            </Link>
          ))}
        </div>
      </section>

      {/* ═══ 东丞区域 — Featured Projects ═══ */}
      <div className="relative" style={{ background: "hsl(215 30% 12% / 0.3)" }}>
        <div className="absolute inset-0 pointer-events-none rounded-xl" style={{ boxShadow: "inset 0 1px 0 0 hsl(215 30% 20% / 0.2)" }} />
        <section id="dc-projects" className="scroll-mt-16 pb-10 pt-2 lg:scroll-mt-24" aria-label={dict.sections.featuredProjects}>
          <div>
            <ZoneSectionHeading index="01" subtitle="Highlights" persona="dc">
              {dict.sections.featuredProjects}
            </ZoneSectionHeading>
          </div>
          <div>
            <div className="space-y-4">
              {FEATURED_PROJECTS.map((project) => (
                <div key={project.title}>
                  <Link
                    href={`/${locale}/projects`}
                    className="interactive-card group block rounded-lg border-l-2 border-l-[#4fd1c5] border border-[#233554]/50 bg-[#112240]/30 p-5"
                  >
                    <h3 className="card-title font-semibold text-[#ccd6f6] inline-flex items-baseline gap-1">
                      {project.title}
                      <ArrowUpRight size={14} className="card-arrow ml-1 flex-shrink-0" />
                    </h3>
                    <p className="mt-1 text-xs font-mono text-[#8892b0]">{locale === "en" ? project.contextEn : project.context}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#8892b0]">{project.description}</p>
                    <div className="home-tags mt-3 flex flex-wrap gap-x-3 gap-y-1">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs text-[#8892b0]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link href={`/${locale}/projects`} className="quiet-link inline-flex min-h-11 items-center text-sm text-[#4fd1c5] hover:text-[#4fd1c5]/80 font-mono transition-colors">
              {dict.home.viewAllProjects}
            </Link>
          </div>
        </section>
      </div>

      <section id="research" className="scroll-mt-16 border-t border-[#233554]/50 py-10 lg:scroll-mt-24" aria-labelledby="research-heading">
        <h2 id="research-heading" className="mb-5 text-lg font-semibold text-[#ccd6f6]">{dict.about.researchDirections}</h2>
        <div className="research-grid grid grid-cols-1 gap-4 sm:grid-cols-2">
          {RESEARCH_DIRECTIONS.map((dir) => {
            const colors = DIRECTION_COLORS[dir.color];
            return (
              <article key={dir.title} className={`research-card min-w-0 rounded-lg border border-[#233554]/40 border-l-2 ${colors.border} bg-[#112240]/20 p-5`}>
                <h3 className="text-sm font-semibold leading-relaxed text-[#ccd6f6]">{dir.icon} {t(dir, "title", locale)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8892b0]">{t(dir, "brief", locale)}</p>
                <div className="home-tags mt-4 flex flex-wrap gap-x-3 gap-y-1">
                  {dir.tags.map((tag) => <span key={tag} className="text-xs text-[#8892b0]">{tag}</span>)}
                </div>
              </article>
            );
          })}
        </div>
        <details className="keyword-disclosure mt-6 border-y border-[#233554]/50">
          <summary className="disclosure-trigger flex min-h-11 cursor-pointer items-center gap-3 py-3 text-sm text-[#ccd6f6]">
            <span>{locale === "en" ? "Technical keywords" : "技术关键词"}</span>
            <span className="font-mono text-xs text-[#8892b0]">{KEYWORD_GROUPS.reduce((count, group) => count + group.keywords.length, 0)}</span>
            <ChevronDown size={16} className="disclosure-arrow ml-auto text-[#4fd1c5]" aria-hidden="true" />
          </summary>
          <div className="disclosure-content grid gap-5 pb-5 pt-2 sm:grid-cols-2">
            {KEYWORD_GROUPS.map((group) => (
              <div key={group.label}>
                <h3 className={`mb-2 text-xs font-semibold ${group.highlight ? "text-[#4fd1c5]" : "text-[#ccd6f6]"}`}>{locale === "en" ? group.labelEn : group.label}</h3>
                <p className="text-xs leading-relaxed text-[#8892b0]">{group.keywords.join(" · ")}</p>
              </div>
            ))}
          </div>
        </details>
      </section>

      {/* ═══ RECENT UPDATES ═══ */}
      <section id="updates" className="scroll-mt-16 py-12 lg:scroll-mt-24" aria-label={dict.sections.updates}>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#ccd6f6] mb-6">
            <span className="text-[#f59e0b] font-mono mr-2">◆</span>
            {dict.sections.updates}
          </h2>
        </div>
        <div>
          <div className="space-y-0 divide-y divide-[#233554]/30">
            {UPDATES.slice(0, 3).map((update) => {
              const cfg = UPDATE_TYPE_CONFIG[update.type];
              const inner = (
                <>
                  <div className="flex items-center gap-3 text-xs mb-1.5">
                    <span className="font-mono text-[#8892b0]">{update.date}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${cfg.color}`}>
                      {cfg.label}
                    </span>
                  </div>
                  <h3 className={`font-medium text-[#ccd6f6] text-sm ${update.link ? "card-title inline-flex items-baseline gap-1" : ""}`}>
                    {t(update, "title", locale)}
                    {update.link && (
                      <ArrowUpRight size={12} className="card-arrow ml-1 flex-shrink-0" />
                    )}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#8892b0]">{t(update, "brief", locale)}</p>
                </>
              );
              return update.link ? (
                <Link key={update.date + update.title} href={localizedHref(update.link, locale)} className="interactive-card group block py-4 -mx-3 px-3 rounded-lg">
                  {inner}
                </Link>
              ) : (
                <div key={update.date + update.title} className="block py-4">
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-4 text-center">
          <Link href={`/${locale}/updates`} className="quiet-link inline-flex min-h-11 items-center text-sm text-[#f59e0b] hover:text-[#f59e0b]/80 font-mono transition-colors">
            {dict.home.viewAllUpdates || `查看全部 ${UPDATES.length} 条动态 →`}
          </Link>
        </div>
      </section>

      {/* ═══ 晏区域 — Fieldnotes (2 latest) ═══ */}
      <div className="relative" style={{ background: "hsl(255 20% 11% / 0.3)" }}>
        <div className="absolute inset-0 pointer-events-none rounded-xl" style={{ boxShadow: "inset 0 1px 0 0 hsl(255 20% 20% / 0.2)" }} />
        <section id="fieldnotes" className="scroll-mt-16 py-20 lg:scroll-mt-24" aria-label={dict.sections.fieldnotes}>
          <div>
            <ZoneSectionHeading index="02" persona="yan">
              {dict.sections.fieldnotes}
            </ZoneSectionHeading>
          </div>
          <div>
            <div className="space-y-4">
              {sortedNotes.slice(0, 2).map((note) => {
                const style = CONFIDENCE_STYLES[note.confidence];
                return (
                  <Link
                    key={note.slug}
                    href={`/${locale}/fieldnotes/${note.slug}`}
                    className={`interactive-card interactive-card--ai group block border-l-2 ${style.border} bg-[#112240]/30 rounded-lg p-5`}
                  >
                    <h3 className="card-title font-medium italic leading-snug text-[#ccd6f6] inline-flex items-baseline gap-1">
                      {note.title}
                      <ArrowUpRight size={14} className="card-arrow ml-1 flex-shrink-0" />
                    </h3>
                    <p className="mt-2 text-sm leading-[1.8] text-[#8892b0]">{note.tldr}</p>
                    <div className="home-tags mt-3 flex flex-wrap gap-x-3 gap-y-1">
                      {note.tags.map((tag) => (
                        <span key={tag} className="text-xs text-[#8892b0]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center gap-3 text-xs">
                      <span className={`rounded-full px-2 py-0.5 ${style.badge}`}>{style.label}</span>
                      <span className="text-[#8892b0] font-mono">{note.date}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="flex justify-center pt-4 pb-2">
            <Link href={`/${locale}/fieldnotes`} className="quiet-link inline-flex min-h-11 items-center text-sm text-[#c4b5fd] hover:text-[#c4b5fd]/80 font-mono transition-colors">
              {dict.home.viewAllNotes.replace("{count}", String(UNIQUE_FIELDNOTES.length))}
            </Link>
          </div>
        </section>
      </div>

      {/* ═══ 共有区域 — Agent Overview + Contact ═══ */}
      <div className="relative" style={{ background: "hsl(220 15% 10% / 0.3)" }}>
        {/* Agent Overview (compact) */}
        <section id="agent-overview" className="scroll-mt-16 py-20 lg:scroll-mt-24" aria-label={dict.sections.agentOverview}>
          <div>
            <ZoneSectionHeading index="03" subtitle="OpenClaw · AI Agent OS" persona="shared">
              <span className="inline-flex items-center gap-3">
                {dict.sections.agentOverview}
                <span className="relative flex h-3 w-3" aria-hidden="true">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#c4b5fd]" />
                </span>
              </span>
            </ZoneSectionHeading>
          </div>
          <div>
            <p className="mb-6 text-sm leading-relaxed text-[#8892b0]">
              {dict.home.agentDesc.replace("{skillCount}", String(OPENCLAW_SKILLS.length))}
            </p>
            <div className="mb-6 flex flex-wrap gap-3">
              <span className="rounded-md bg-[#c4b5fd]/5 px-3 py-1.5 font-mono text-xs text-[#c4b5fd] border border-[#c4b5fd]/20">
                {dict.home.skillCount.replace("{count}", String(OPENCLAW_SKILLS.length))}
              </span>
              <span className="rounded-md bg-[#c4b5fd]/5 px-3 py-1.5 font-mono text-xs text-[#c4b5fd] border border-[#c4b5fd]/20">
                {dict.home.methodologyCount.replace("{count}", String(METHODOLOGY.length))}
              </span>
              <span className="rounded-md bg-[#c4b5fd]/5 px-3 py-1.5 font-mono text-xs text-[#c4b5fd] border border-[#c4b5fd]/20">
                {dict.home.lessonCount.replace("{count}", String(CORE_LESSONS.length))}
              </span>
            </div>
            <Link href={`/${locale}/agent`} className="quiet-link inline-flex min-h-11 items-center text-sm text-[#c4b5fd] hover:text-[#c4b5fd]/80 font-mono transition-colors">
              {dict.home.viewFullCapabilities}
            </Link>
          </div>
        </section>

        {/* Subscribe */}
        <div className="pb-8">
          <Subscribe />
        </div>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 py-20 lg:scroll-mt-24" aria-label={dict.sections.contact}>
          <div>
            <ZoneSectionHeading index="04" persona="shared">{dict.sections.contact}</ZoneSectionHeading>
          </div>
          <div>
            <p className="mb-6 text-sm leading-relaxed text-[#8892b0]">
              {dict.home.contactDesc}
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ContactCard
                name="🔷 Dario"
                borderColor="border-[#4fd1c5]/20"
                hoverColor="hover:text-[#4fd1c5]"
                links={[
                  { icon: "mail", label: "zdclink@gmail.com", href: "mailto:zdclink@gmail.com" },
                  { icon: "github", label: "dario-github", href: "https://github.com/dario-github" },
                  { icon: "linkedin", label: "dariozhang", href: "https://www.linkedin.com/in/dariozhang" },
                ]}
              />
              <ContactCard
                name="🪶 晏 (Yan)"
                borderColor="border-[#c4b5fd]/20"
                hoverColor="hover:text-[#c4b5fd]"
                links={[
                  { icon: "mail", label: "yanfeatherai@gmail.com", href: "mailto:yanfeatherai@gmail.com" },
                  { icon: "github", label: "yanfeatherai", href: "https://github.com/yanfeatherai" },
                  { icon: "x", label: "@yanfeather", href: "https://x.com/yanfeather" },
                ]}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Sub-components
   ═══════════════════════════════════════════════════ */

function ContactCard({
  name,
  borderColor,
  hoverColor,
  links,
}: {
  name: string;
  borderColor: string;
  hoverColor: string;
  links: { icon: string; label: string; href: string }[];
}) {
  return (
    <div className={`rounded-lg border ${borderColor} bg-[#112240]/40 p-5`}>
      <h3 className="text-sm font-semibold text-[#ccd6f6] mb-3">{name}</h3>
      <div className="space-y-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={link.href.startsWith("mailto") ? undefined : "_blank"}
            rel={link.href.startsWith("mailto") ? undefined : "noreferrer noopener"}
            className={`quiet-link group flex min-h-11 items-center gap-2 text-sm text-[#8892b0] ${hoverColor} transition-colors`}
          >
            {link.icon === "mail" && <Mail size={14} />}
            {link.icon === "github" && <Github size={14} />}
            {link.icon === "linkedin" && <Linkedin size={14} />}
            {link.icon === "x" && (
              <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" className="flex-shrink-0">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            )}
            <span>{link.label}</span>
            <ArrowUpRight size={12} className="card-arrow ml-auto" />
          </a>
        ))}
      </div>
    </div>
  );
}
