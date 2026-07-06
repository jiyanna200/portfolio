import { createFileRoute } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { PageLayout, PageHeader, PageSection } from "@/components/portfolio/page-layout";
import { ACHIEVEMENTS } from "@/lib/portfolio-data";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Jiyanna Maria" },
      { name: "description", content: "Achievements and recognitions of Jiyanna Maria — hackathon finalist, PM-VIKAS selection, academic performance." },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="05 / Achievements"
        title={<>Milestones <span className="italic text-primary">along the way</span>.</>}
      />
      <PageSection>
        <ul className="divide-y divide-border border-y border-border">
          {ACHIEVEMENTS.map((a) => (
            <li key={a.title} className="py-6 flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Trophy className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <h3 className="font-display text-xl">{a.title}</h3>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{a.year}</span>
                </div>
                <p className="text-foreground/75 mt-1">{a.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>
    </PageLayout>
  );
}
