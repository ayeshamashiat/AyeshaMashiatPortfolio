"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INTERESTS } from "@/lib/content";
import { useLang } from "@/lib/i18n";

/** Opens a story on the Projects page (ProjectsSection listens for this). */
const openProject = (title: string) => window.dispatchEvent(new CustomEvent("open-project", { detail: title }));

/** The opinion page: the questions the projects keep circling back to. */
export function ResearchSection() {
  const { t } = useLang();

  return (
    <section id="research" className="mx-auto max-w-6xl px-6 py-16 md:px-12 lg:px-24">
      <SectionHeading index="03" title="Research Interests" bn="গবেষণার আগ্রহ" />

      <AnimatedSection>
        <p className="max-w-3xl text-lg italic leading-relaxed">
          {t(
            "Most of what I build ends up being about AI, and two questions keep coming back. These are what I'd like to dig into properly.",
            "যা-ই বানাই, শেষমেশ সেটা এআই নিয়েই হয়ে যায়, আর দুটো প্রশ্ন বারবার ফিরে আসে। এগুলো নিয়েই আমি আরও গভীরে কাজ করতে চাই।",
          )}
        </p>
      </AnimatedSection>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-0">
        {INTERESTS.map((it, i) => (
          <AnimatedSection key={it.id} delay={i * 0.08} className={i > 0 ? "md:border-l md:border-foreground md:pl-10" : "md:pr-10"}>
            <article>
              <p className="kicker">{t(it.title.en, it.title.bn)}</p>
              <h3 className="mt-2 text-3xl font-black leading-tight tracking-tight md:text-4xl">{t(it.question.en, it.question.bn)}</h3>
              <p className="dropcap mt-5 border-t border-foreground pt-4 leading-relaxed">{t(it.body.en, it.body.bn)}</p>

              {it.areas && (
                <dl className="mt-4 space-y-3">
                  {it.areas.map((a) => (
                    <div key={a.name.en} className="border-l-[3px] border-[var(--red)] pl-3">
                      <dt className="font-display font-bold">{t(a.name.en, a.name.bn)}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground">{t(a.text.en, a.text.bn)}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-6 border-y-[3px] border-double border-foreground py-3">
                <h4 className="kicker">{it.work ? t("What I've worked on", "যা নিয়ে কাজ করেছি") : t("Where it started", "যেখান থেকে শুরু")}</h4>
                {it.work && <p className="mt-2 text-sm leading-relaxed">{t(it.work.en, it.work.bn)}</p>}
                <ul className="mt-2 space-y-1.5">
                  {it.evidence.map((e) => (
                    <li key={e.project} className="flex flex-wrap items-baseline gap-x-2">
                      <a
                        href="#projects"
                        onClick={() => openProject(e.project)}
                        className="font-display font-bold underline decoration-2 underline-offset-4 hover:text-[var(--red)]"
                      >
                        {e.project}
                      </a>
                      <span className="text-sm italic text-muted-foreground">{t(e.note.en, e.note.bn)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
