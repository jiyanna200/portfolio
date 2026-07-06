import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import { PageLayout } from "@/components/portfolio/page-layout";
import { PROFILE, PROJECTS } from "@/lib/portfolio-data";
import profilePhoto from "@/assets/professional_brown.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jiyanna Maria — Software Engineer & AI/ML Developer" },
      {
        name: "description",
        content:
          "Portfolio of Jiyanna Maria — CS student, software engineer intern at Zendalona, and AI/ML developer. Contact, projects, and PM-VIKAS internship tracker.",
      },
      { property: "og:title", content: "Jiyanna Maria — Portfolio" },
      { property: "og:description", content: "Software Engineer & AI/ML Developer. Projects, experience, and internship tracker." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <PageLayout>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 pt-16 md:pt-28 pb-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8">
          {PROFILE.location} · Available for opportunities
        </p>
        <h1 className="font-display text-5xl sm:text-7xl md:text-[8.5rem] leading-[0.95] tracking-tight">
          Jiyanna <span className="italic text-primary">Maria</span>
        </h1>
        <div className="mt-10 grid md:grid-cols-12 gap-8 items-end">
          <p className="md:col-span-7 text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl">
            Computer Science student, software engineer, and AI/ML developer building
            production-ready tools — currently engineering a commercial NGO bookkeeping platform
            and shipping ML systems with measurable impact.
          </p>
          <div className="md:col-span-5 md:justify-self-end flex flex-col items-end gap-6">
            <img
              src={profilePhoto}
              alt="Jiyanna Maria"
              className="w-64 h-80 md:w-72 md:h-96 rounded-2xl object-cover border border-border shadow-sm"
            />
            <div className="flex flex-wrap gap-3 justify-end">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-3 rounded-full text-sm font-medium hover:bg-primary transition-colors"
              >
                View work <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pm-vikas"
                className="inline-flex items-center gap-2 border border-border px-5 py-3 rounded-full text-sm font-medium hover:border-foreground transition-colors"
              >
                PM-VIKAS tracker
              </Link>
              </div>
            </div>
          </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 py-10 border-t border-border">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
          Get in touch
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <ContactCard icon={Mail} label="Email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} />
          <ContactCard icon={Phone} label="Phone" value={PROFILE.phone} href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} />
          <ContactCard icon={MapPin} label="Location" value={PROFILE.location} />
          <ContactCard icon={Linkedin} label="LinkedIn" value="jiyanna-maria" href={PROFILE.linkedin} />
          <ContactCard icon={Github} label="GitHub" value="jiyanna200" href={PROFILE.github} />
        </div>
      </section>

      {/* PROJECT HIGHLIGHTS */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
              Selected work
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Projects that <span className="italic text-primary">shipped</span>.
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
          >
            See all <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-border border border-border rounded-lg overflow-hidden">
          {PROJECTS.slice(0, 4).map((p) => (
            <article key={p.name} className="bg-card p-8 md:p-10 flex flex-col gap-4 hover:bg-secondary/60 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{p.tag}</p>
                  <h3 className="font-display text-3xl mt-2">{p.name}</h3>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap pt-1">{p.year}</span>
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
      </section>
    </PageLayout>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="border border-border rounded-lg p-4 hover:border-primary transition-colors h-full">
      <div className="flex items-center gap-2 text-muted-foreground mb-2">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-[11px] font-mono uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-sm break-all">{value}</p>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}
