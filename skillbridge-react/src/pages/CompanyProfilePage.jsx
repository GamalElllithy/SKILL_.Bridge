import { AnimatedSection } from "../components/AnimatedSection";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { SectionHeading } from "../components/SectionHeading";
import { SurfaceCard } from "../components/SurfaceCard";
import { useAsyncData } from "../hooks/useAsyncData";
import { skillBridgeService } from "../services/api/skillBridgeService";

export function CompanyProfilePage() {
  const { data, error, isLoading, reload } = useAsyncData(skillBridgeService.getCompanyProfile);

  if (isLoading) {
    return (
      <main className="section-shell pt-10">
        <LoadingState title="Loading company profile" copy="Pulling culture, role, and hiring signal data." />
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
    <main className="section-shell space-y-8 pt-10">
      <AnimatedSection>
        <SurfaceCard className="overflow-hidden p-0">
          <div className="grid gap-8 bg-[linear-gradient(120deg,rgba(16,32,51,0.94),rgba(255,130,92,0.84))] p-8 text-white lg:grid-cols-[1fr_0.8fr]">
            <div>
              <span className="inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/76">
                Company profile
              </span>
              <h1 className="display-title mt-5 text-4xl font-bold sm:text-5xl">{data.basics.name}</h1>
              <p className="mt-3 text-lg font-semibold text-[#ffe1c2]">{data.basics.title}</p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/76">{data.basics.summary}</p>
            </div>
            <div className="rounded-[28px] border border-white/12 bg-white/10 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/72">Hiring now</p>
              <p className="mt-3 text-2xl font-bold">{data.basics.availability}</p>
              <p className="mt-4 text-sm text-white/72">{data.basics.location}</p>
            </div>
          </div>
        </SurfaceCard>
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <SectionHeading
          eyebrow="Company story"
          title="A profile that tells students why this team matters"
          copy="The redesign makes the company feel legible and aspirational without reading like a marketing brochure."
        />
        <div className="mt-8 grid gap-5 xl:grid-cols-3">
          {data.pillars.map((pillar) => (
            <SurfaceCard key={pillar.title}>
              <h3 className="text-xl font-bold text-[var(--color-ink)]">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-copy)]">{pillar.body}</p>
            </SurfaceCard>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <SurfaceCard>
            <SectionHeading eyebrow="Open roles" title="What the team is looking for right now" />
            <div className="mt-7 space-y-4">
              {data.openRoles.map((item) => (
                <div key={item.title} className="rounded-[22px] border border-[var(--color-border)] bg-white/80 p-5">
                  <h3 className="text-lg font-bold text-[var(--color-ink)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-copy)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionHeading eyebrow="Hiring signals" title="Numbers that build trust with candidates" />
            <div className="mt-7 grid gap-4">
              {data.signals.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-[20px] border border-[var(--color-border)] bg-white/74 px-4 py-4">
                  <span className="text-sm font-medium text-[var(--color-copy)]">{item.label}</span>
                  <strong className="text-lg font-bold text-[var(--color-ink)]">{item.value}</strong>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </div>
      </AnimatedSection>
    </main>
  );
}
