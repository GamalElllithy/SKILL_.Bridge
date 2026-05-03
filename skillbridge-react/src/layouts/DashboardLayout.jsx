import { Outlet, NavLink } from "react-router-dom";
import { Bell, ChevronRight } from "lucide-react";
import { ButtonLink } from "../components/ButtonLink";

export function DashboardLayout({ audience, heading, navItems, cta }) {
  return (
    <div className="app-grid min-h-screen">
      <div className="section-shell grid gap-6 py-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="glass-panel sticky top-6 hidden h-[calc(100vh-48px)] rounded-[32px] p-6 lg:block">
          <div className="border-b border-[var(--color-border)] pb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-ink)] text-sm font-extrabold text-white">
                SB
              </div>
              <div>
                <strong className="display-title text-lg font-bold text-[var(--color-ink)]">SkillBridge</strong>
                <p className="text-sm text-[var(--color-copy)]">{audience}</p>
              </div>
            </div>
            <p className="mt-6 text-sm leading-7 text-[var(--color-copy)]">{heading}</p>
          </div>

          <nav className="mt-6 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "bg-[var(--color-ink)] text-white"
                      : "text-[var(--color-copy)] hover:bg-white/70 hover:text-[var(--color-ink)]"
                  ].join(" ")
                }
              >
                {item.label}
                <ChevronRight size={16} />
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 rounded-[24px] bg-[linear-gradient(135deg,rgba(255,130,92,0.14),rgba(15,118,110,0.12))] p-5">
            <p className="text-sm font-semibold text-[var(--color-ink)]">Backend-ready layer</p>
            <p className="mt-2 text-sm leading-6 text-[var(--color-copy)]">
              API calls are already abstracted into service files so the mock data can be replaced endpoint by endpoint.
            </p>
          </div>
        </aside>

        <div className="space-y-6 pb-10">
          <header className="glass-panel rounded-[28px] px-5 py-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="pill inline-flex px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">
                  {audience}
                </span>
                <h1 className="mt-3 display-title text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">{heading}</h1>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white/85 text-[var(--color-ink)]"
                  aria-label="Notifications"
                >
                  <Bell size={18} />
                </button>
                <ButtonLink to={cta.to}>{cta.label}</ButtonLink>
              </div>
            </div>
          </header>

          <Outlet />
        </div>
      </div>
    </div>
  );
}
