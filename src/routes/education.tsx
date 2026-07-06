import { createFileRoute } from "@tanstack/react-router";
import { PageLayout, PageHeader, PageSection } from "@/components/portfolio/page-layout";
import { EDUCATION } from "@/lib/portfolio-data";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: [
      { title: "Education — Jiyanna Maria" },
      { name: "description", content: "Academic background of Jiyanna Maria — B.Tech in Computer Science at Christ College of Engineering." },
    ],
  }),
  component: EducationPage,
});

function EducationPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="03 / Education"
        title={<>Academic <span className="italic text-primary">foundation</span>.</>}
      />
      <PageSection>
        <div className="space-y-0">
          {EDUCATION.map((e, i) => (
            <article key={i} className="grid md:grid-cols-12 gap-6 py-10 border-t border-border first:border-t-0">
              <div className="md:col-span-3">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{e.period}</p>
                <p className="text-sm text-muted-foreground mt-1">{e.location}</p>
              </div>
              <div className="md:col-span-9">
                <h3 className="font-display text-2xl md:text-3xl">{e.school}</h3>
                <p className="text-primary text-sm font-medium mt-1 mb-2">{e.degree}</p>
                <p className="text-foreground/80">{e.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </PageLayout>
  );
}
