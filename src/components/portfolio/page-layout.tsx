import type { ReactNode } from "react";
import { PortfolioNav } from "./nav";
import { PROFILE } from "@/lib/portfolio-data";

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <PortfolioNav />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border mt-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-8 flex flex-col sm:flex-row justify-between gap-3 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono text-xs uppercase tracking-wider">Crafted with care</p>
        </div>
      </footer>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 md:px-10 pt-16 md:pt-24 pb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight max-w-4xl">
        {title}
      </h1>
      {intro && (
        <p className="mt-6 text-lg text-foreground/80 max-w-2xl leading-relaxed">{intro}</p>
      )}
    </section>
  );
}

export function PageSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-6xl px-6 md:px-10 py-8 md:py-14 ${className}`}>
      {children}
    </section>
  );
}
