import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageLayout, PageHeader, PageSection } from "@/components/portfolio/page-layout";
import { PROJECTS } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Jiyanna Maria" },
      { name: "description", content: "Selected projects by Jiyanna Maria — full-stack, AI/ML, and hackathon work." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="02 / Projects"
        title={<>Things I've <span className="italic text-primary">built</span>.</>}
        intro="A mix of production work, applied ML, and student-team hackathon projects."
      />
      <PageSection>
        <div className="grid md:grid-cols-2 gap-px bg-border border border-border rounded-lg overflow-hidden">
          {PROJECTS.map((p) => (
            <article key={p.name} className="bg-card p-8 md:p-10 flex flex-col gap-5 hover:bg-secondary/60 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{p.tag}</p>
                  <h3 className="font-display text-3xl mt-2">{p.name}</h3>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{p.year}</span>
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${p.name} on GitHub`}
                      className="shrink-0 rounded-full border border-border p-1.5 text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-foreground/75 leading-relaxed flex-1">{p.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {p.stack.map((s) => (
                  <span key={s} className="font-mono text-[11px] px-2.5 py-1 border border-border rounded-full text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </PageSection>
    </PageLayout>
  );
}