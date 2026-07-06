import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader, PageSection } from "@/components/portfolio/page-layout";
import { ABOUT, SKILLS } from "@/lib/portfolio-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Jiyanna Maria" },
      { name: "description", content: "About Jiyanna Maria — B.Tech Computer Science student, engineer, and AI/ML developer." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <PageHeader eyebrow="01 / About" title={<>{ABOUT.headline}</>} />
      <PageSection>
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7 space-y-5 text-foreground/80 leading-relaxed text-lg">
            {ABOUT.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="md:col-span-5">
            <div className="grid grid-cols-3 gap-6 border border-border rounded-lg p-6">
              {ABOUT.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-4xl text-primary">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8">Toolkit</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {SKILLS.map((s) => (
            <div key={s.group} className="border-t border-border pt-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-primary mb-3">{s.group}</h3>
              <ul className="space-y-1.5">
                {s.items.map((it) => <li key={it} className="text-foreground/85">{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>
    </PageLayout>
  );
}
