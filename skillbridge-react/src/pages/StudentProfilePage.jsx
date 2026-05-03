import { AnimatedSection } from "../components/AnimatedSection";
import { ErrorState } from "../components/ErrorState";
import { LoadingState } from "../components/LoadingState";
import { SectionHeading } from "../components/SectionHeading";
import { SurfaceCard } from "../components/SurfaceCard";
import { useAsyncData } from "../hooks/useAsyncData";
import { skillBridgeService } from "../services/api/skillBridgeService";

export function StudentProfilePage() {
  const { data, error, isLoading, reload } = useAsyncData(skillBridgeService.getStudentProfile);

  if (isLoading) {
    return (
      <main className="section-shell pt-10">
        <LoadingState title="Loading student profile" copy="Assembling summary, proof, and strengths." />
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
          <div className="grid gap-8 bg-[linear-gradient(120deg,rgba(255,255,255,0.92),rgba(210,245,239,0.8))] p-8 lg:grid-cols-[1fr_0.75fr]">
            <div>
              <span className="pill inline-flex px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">Student profile</span>
              <h1 className="display-title mt-5 text-4xl font-bold text-[var(--color-ink)] sm:text-5xl">{data.basics.name}</h1>
              <p className="mt-3 text-lg font-semibold text-[var(--color-brand)]">{data.basics.title}</p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-copy)]">{data.basics.summary}</p>
            </div>
            <div className="rounded-[28px] border border-[var(--color-border)] bg-white/85 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-copy)]">Availability</p>
              <p className="mt-3 text-2xl font-bold text-[var(--color-ink)]">{data.basics.availability}</p>
              <p className="mt-4 text-sm text-[var(--color-copy)]">{data.basics.location}</p>
            </div>
          </div>
        </SurfaceCard>
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <SectionHeading
          eyebrow="Profile narrative"
          title="A stronger story than a plain CV snapshot"
          copy="The profile reframes student talent around proof, strengths, and growth edge."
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
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <SurfaceCard>
            <SectionHeading eyebrow="Experience" title="Highlighted portfolio moments" />
            <div className="mt-7 space-y-4">
              {data.experience.map((item) => (
                <div key={item.title} className="rounded-[22px] border border-[var(--color-border)] bg-white/80 p-5">
                  <h3 className="text-lg font-bold text-[var(--color-ink)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-copy)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <SectionHeading eyebrow="Strength map" title="Signal that recruiters can scan instantly" />
            <div className="mt-7 space-y-4">
              {data.strengths.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm font-semibold text-[var(--color-ink)]">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-[#e6ecef]">
                    <div className="h-3 rounded-full bg-[linear-gradient(90deg,#0f766e,#ff825c)]" style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </div>
      </AnimatedSection>
    </main>
  );
}
