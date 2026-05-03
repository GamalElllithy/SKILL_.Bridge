import { ArrowRight, BarChart3, Building2, CheckCircle2, Sparkles, Users2 } from "lucide-react";
import { AnimatedSection } from "../components/AnimatedSection";
import { ButtonLink } from "../components/ButtonLink";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { SectionHeading } from "../components/SectionHeading";
import { StatCard } from "../components/StatCard";
import { SurfaceCard } from "../components/SurfaceCard";
import { useAsyncData } from "../hooks/useAsyncData";
import { skillBridgeService } from "../services/api/skillBridgeService";

export function LandingPage() {
  const { data, error, isLoading, reload } = useAsyncData(skillBridgeService.getLandingSnapshot);
  const featureIcons = [Users2, Building2, BarChart3];

  if (isLoading) {
    return (
      <main className="section-shell pt-10">
        <LoadingState title="Composing the SkillBridge story" copy="Loading product metrics, features, and proof points." />
      </main>
    );
  }

  if (error) {
    return (
      <main className="section-shell pt-10">
        <ErrorState onRetry={reload} />
      </main>
    );
  }

  return (
    <main className="space-y-24 pt-8">
      <AnimatedSection className="section-shell">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-panel rounded-[36px] px-7 py-10 sm:px-10 sm:py-12">
            <span className="pill inline-flex px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">
              Competition-ready product vision
            </span>
            <h1 className="display-title mt-6 max-w-4xl text-5xl font-bold leading-[1.02] text-[var(--color-ink)] sm:text-6xl">
              The career platform that gives <span className="gradient-text">students momentum</span> and gives
              companies signal.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-copy)]">
              SkillBridge turns onboarding, readiness, portfolios, and job matching into one polished product
              experience that feels like a real startup, not a school project.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/app/student">Student dashboard</ButtonLink>
              <ButtonLink to="/app/company" variant="secondary">
                Company dashboard
              </ButtonLink>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold text-[var(--color-copy)]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--color-brand)]" />
                Vite + React + Tailwind
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--color-brand)]" />
                Framer Motion interactions
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--color-brand)]" />
                Axios service layer
              </span>
            </div>
          </div>

          <div className="grid gap-5">
            <SurfaceCard className="bg-[linear-gradient(135deg,rgba(15,118,110,0.95),rgba(27,58,78,0.94))] text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/72">Live product pulse</span>
                <Sparkles size={18} className="text-[#ffd7a8]" />
              </div>
              <h2 className="mt-4 display-title text-3xl font-bold leading-tight">One platform, two wow moments.</h2>
              <p className="mt-3 text-sm leading-7 text-white/74">
                Students see a guided path to readiness. Companies see a decision-ready talent picture. That symmetry is
                the product.
              </p>
            </SurfaceCard>
            <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
              {data.headlineMetrics.map((item) => (
                <StatCard key={item.label} label={item.label} value={item.value} change={item.detail} />
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell" delay={0.05}>
        <SectionHeading
          eyebrow="Why it feels premium"
          title="Designed as a startup product, not a static prototype"
          copy="The redesign centers clarity, momentum, and visual confidence. Each screen reduces noise and gives the user one sharp next move."
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {data.features.map((feature, index) => {
            const Icon = featureIcons[index];

            return (
            <SurfaceCard key={feature.title} className={index === 1 ? "lg:-translate-y-4" : ""}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                <Icon size={20} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[var(--color-ink)]">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-copy)]">{feature.copy}</p>
            </SurfaceCard>
            );
          })}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell" delay={0.1}>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SurfaceCard className="bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.7))]">
            <SectionHeading
              eyebrow="Trust layer"
              title="Partner companies and student outcomes stay visible"
              copy="The product highlights impact instead of hiding it behind admin-heavy interfaces."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {data.trustLogos.map((logo) => (
                <div key={logo} className="rounded-[22px] border border-[var(--color-border)] bg-white/75 px-4 py-5 text-sm font-bold text-[var(--color-ink)]">
                  {logo}
                </div>
              ))}
            </div>
          </SurfaceCard>

          <div className="grid gap-5">
            {data.milestones.map((item) => (
              <SurfaceCard key={item.label}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[var(--color-copy)]">{item.label}</p>
                    <strong className="mt-3 block text-3xl font-extrabold text-[var(--color-ink)]">{item.value}</strong>
                  </div>
                  <div
                    className={`rounded-full px-4 py-2 text-sm font-bold ${
                      item.direction === "up"
                        ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                        : "bg-[#fff0e8] text-[var(--color-warm)]"
                    }`}
                  >
                    {item.direction === "up" ? "Trending up" : "Tighter funnel"}
                  </div>
                </div>
              </SurfaceCard>
            ))}
            <SurfaceCard className="bg-[linear-gradient(135deg,rgba(255,130,92,0.94),rgba(255,182,118,0.78))] text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/84">Ready to present</p>
              <h3 className="mt-3 display-title text-3xl font-bold">Launch the redesigned experience live.</h3>
              <ButtonLink to="/matching" variant="secondary" className="mt-5 w-fit bg-white text-[var(--color-ink)]">
                Open smart matching
                <ArrowRight size={16} className="ml-2" />
              </ButtonLink>
            </SurfaceCard>
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}
