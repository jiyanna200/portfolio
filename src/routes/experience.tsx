import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader, PageSection } from "@/components/portfolio/page-layout";
import { EXPERIENCE } from "@/lib/portfolio-data";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Jiyanna Maria" },
      { name: "description", content: "Professional experience of Jiyanna Maria — Zendalona, IIIT Kottayam PM-VIKAS, IoT Assistant internship, RISS Technologies." },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="04 / Experience"
        title={<>Where I've <span className="italic text-primary">worked</span>.</>}
      />
      <PageSection>
        <div className="space-y-0">
          {EXPERIENCE.map((job, i) => (
            <article key={i} className="grid md:grid-cols-12 gap-6 py-10 border-t border-border first:border-t-0">
              <div className="md:col-span-3">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{job.period}</p>
                <p className="text-sm text-muted-foreground mt-1">{job.location}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-2xl md:text-3xl">{job.role}</h3>
                <p className="text-primary text-sm font-medium mt-1 mb-4">{job.company}</p>
                <ul className="space-y-2 text-foreground/80">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </PageLayout>
  );
}
