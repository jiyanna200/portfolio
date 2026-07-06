import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, LogOut, Mail, MapPin, Phone, Github, Linkedin, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAdmin } from "@/lib/admin-context";
import { PROFILE } from "@/lib/portfolio-data";

const NAV_LINKS = [
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Education", to: "/education" },
  { label: "Experience", to: "/experience" },
  { label: "Achievements", to: "/achievements" },
  { label: "Certifications", to: "/certifications" },
  { label: "PM-VIKAS", to: "/pm-vikas" },
] as const;

export function PortfolioNav() {
  const { isAdmin, login, logout } = useAdmin();
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const res = await login(pw);
    setBusy(false);
    if (res.ok) {
      toast.success("Admin active");
      setPw("");
      setLoginOpen(false);
    } else {
      toast.error(res.error ?? "Invalid password");
    }
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b border-border">
      <nav className="mx-auto max-w-6xl px-5 md:px-10 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-display text-xl tracking-tight shrink-0">
          Jiyanna<span className="text-primary">.</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-6 text-sm text-muted-foreground">
          {NAV_LINKS.map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                className="hover:text-foreground transition-colors"
                activeProps={{ className: "text-foreground font-medium" }}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {isAdmin ? (
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/30">
              <ShieldCheck className="w-3.5 h-3.5" /> Admin active
              <button
                onClick={() => { logout(); toast.info("Signed out"); }}
                className="ml-1 opacity-70 hover:opacity-100"
                aria-label="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
              <DialogTrigger asChild>
                <button className="hidden sm:inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-full border border-border">
                  <Lock className="w-3 h-3" /> Admin
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-sm">
                <DialogHeader>
                  <DialogTitle>Admin login</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleLogin} className="space-y-3">
                  <Input
                    type="password"
                    placeholder="Enter your password"
                    value={pw}
                    onChange={(e) => setPw(e.target.value)}
                    autoFocus
                  />
                  <Button type="submit" disabled={busy || !pw} className="w-full">
                    {busy ? "Verifying…" : "Sign in"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          )}

          <Dialog open={contactOpen} onOpenChange={setContactOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="rounded-full">Contact</Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">Let's connect</DialogTitle>
              </DialogHeader>
              <div className="space-y-3 pt-2">
                <ContactRow icon={Mail} label={PROFILE.email} href={`mailto:${PROFILE.email}`} />
                <ContactRow icon={Phone} label={PROFILE.phone} href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} />
                <ContactRow icon={MapPin} label={PROFILE.location} />
                <ContactRow icon={Linkedin} label="LinkedIn" href={PROFILE.linkedin} />
                <ContactRow icon={Github} label="GitHub" href={PROFILE.github} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </nav>

      {/* Mobile row */}
      <div className="lg:hidden border-t border-border overflow-x-auto">
        <ul className="flex items-center gap-4 px-5 py-2 text-xs text-muted-foreground whitespace-nowrap">
          {NAV_LINKS.map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                activeProps={{ className: "text-foreground font-medium" }}
                className="hover:text-foreground"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function ContactRow({
  icon: Icon,
  label,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href?: string;
}) {
  const inner = (
    <span className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
      <Icon className="w-4 h-4 text-primary shrink-0" />
      <span className="text-sm">{label}</span>
    </span>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block hover:text-primary transition-colors">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}
