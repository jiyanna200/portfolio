import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { PageLayout, PageHeader, PageSection } from "@/components/portfolio/page-layout";
import { CERTIFICATIONS } from "@/lib/portfolio-data";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications — Jiyanna Maria" },
      { name: "description", content: "Certifications and courses completed by Jiyanna Maria — IBM, Google, NPTEL." },
    ],
  }),
  component: CertificationsPage,
});

function CertificationsPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="06 / Certifications"
        title={<>Courses & <span className="italic text-primary">credentials</span>.</>}
        intro="Verifiable certifications completed across AI, ML, and data disciplines."
      />
      <PageSection>
        <ul className="divide-y divide-border border-y border-border">
          {CERTIFICATIONS.map((c) => {
            const inner = (
              <div className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group">
                <div>
                  <p className="font-display text-xl flex items-center gap-2">
                    {c.name}
                    {c.url && (
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">{c.issuer}</p>
                </div>
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{c.date}</span>
              </div>
            );
            return (
              <li key={c.name}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="block hover:bg-secondary/40 transition-colors -mx-4 px-4">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
        <p className="text-xs text-muted-foreground mt-6 font-mono">
          Verification links are added as they're issued. Share yours and I'll wire them in.
        </p>
      </PageSection>
    </PageLayout>
  );
}
