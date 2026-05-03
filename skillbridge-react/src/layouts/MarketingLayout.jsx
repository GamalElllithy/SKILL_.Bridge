import { Link, Outlet } from "react-router-dom";
import { BarChart3, Building2, Sparkles, Users2 } from "lucide-react";
import { ButtonLink } from "../components/ButtonLink";

const navItems = [
  { label: "Student cockpit", to: "/app/student" },
  { label: "Company studio", to: "/app/company" },
  { label: "Matching", to: "/matching" },
  { label: "Profiles", to: "/profiles/student" }
];

export function MarketingLayout() {
  return (
    <div className="app-grid min-h-screen pb-14">
      <header className="sticky top-0 z-30 border-b border-white/55 bg-white/60 backdrop-blur-xl">
        <div className="section-shell flex items-center justify-between gap-4 py-4">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-ink)] text-sm font-extrabold text-white">
              SB
            </span>
            <div>
              <strong className="display-title text-lg font-bold text-[var(--color-ink)]">SkillBridge</strong>
              <p className="text-xs text-[var(--color-copy)]">Career intelligence platform</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="text-sm font-semibold text-[var(--color-copy)] transition hover:text-[var(--color-ink)]">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink to="/matching" variant="ghost" className="hidden sm:inline-flex">
              Explore demo
            </ButtonLink>
            <ButtonLink to="/app/student">Open app</ButtonLink>
          </div>
        </div>
      </header>

      <Outlet />

      <footer className="section-shell mt-16">
        <div className="glass-panel rounded-[32px] p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="pill inline-flex px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">
                Startup-ready foundation
              </span>
              <h2 className="display-title mt-4 text-3xl font-bold text-[var(--color-ink)]">
                Built to demo beautifully now and connect to a real backend later
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-copy)]">
                The new React architecture separates interface, services, and mock data so the product can graduate
                cleanly into Node.js, Supabase, or Firebase.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Sparkles, label: "Premium motion" },
                { icon: Users2, label: "Student and company flows" },
                { icon: Building2, label: "Profile-first hiring" },
                { icon: BarChart3, label: "Signal-rich dashboards" }
              ].map((item) => (
                <div key={item.label} className="rounded-[22px] border border-[var(--color-border)] bg-white/75 p-4">
                  <item.icon size={18} className="text-[var(--color-brand)]" />
                  <p className="mt-3 text-sm font-semibold text-[var(--color-ink)]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
