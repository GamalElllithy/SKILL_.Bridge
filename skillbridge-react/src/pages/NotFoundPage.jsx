import { ButtonLink } from "../components/ButtonLink";
import { SurfaceCard } from "../components/SurfaceCard";

export function NotFoundPage() {
  return (
    <main className="section-shell flex min-h-screen items-center justify-center py-16">
      <SurfaceCard className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-copy)]">404</p>
        <h1 className="display-title mt-4 text-4xl font-bold text-[var(--color-ink)]">This page drifted off the product map.</h1>
        <p className="mt-4 text-sm leading-7 text-[var(--color-copy)]">
          Head back to the landing page or jump straight into the student dashboard.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink to="/">Home</ButtonLink>
          <ButtonLink to="/app/student" variant="secondary">
            Student dashboard
          </ButtonLink>
        </div>
      </SurfaceCard>
    </main>
  );
}
