import { BarChart3, Compass, Layers, TrendingUp } from 'lucide-react';
import { CORE_PILLARS, type CorePillar } from '../data/profile';

function PillarIcon({ icon }: { icon: CorePillar['icon'] }) {
  const cls = 'h-5 w-5 text-[#F8F9FA]';
  switch (icon) {
    case 'chart':
      return <BarChart3 className={cls} />;
    case 'operations':
      return <Layers className={cls} />;
    case 'strategy':
      return <Compass className={cls} />;
  }
}

export function ExpertiseSection() {
  return (
    <section id="expertise" className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold tracking-[0.14em] text-[#8E959E]">
              Core Pillars
            </p>
            <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-[#F8F9FA]">
              Three disciplines united for{' '}
              <span className="metallic-text">commercial precision</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.6] text-[#9CA3AF]">
            Built at the intersection of enterprise IT architecture, frontline B2B sales leadership,
            and executive decision analytics.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CORE_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="metallic-border-card metallic-sheen flex flex-col justify-between rounded-xl p-7 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#C5C9CE]/20 bg-[#171A1F]">
                    <PillarIcon icon={pillar.icon} />
                  </div>
                  <div className="flex items-center gap-2 text-[#8E959E]">
                    <span className="font-[family-name:var(--font-mono)] text-[12px] tabular-nums">
                      {pillar.index}
                    </span>
                    <TrendingUp className="h-3.5 w-3.5 text-[#C5C9CE]/70" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-[19px] font-semibold leading-[1.3] text-[#F8F9FA]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[13px] font-medium text-[#C5C9CE]">
                  {pillar.subtitle}
                </p>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#9CA3AF]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-7 border-t border-[#C5C9CE]/12 pt-5">
                <ul className="space-y-2">
                  {pillar.capabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between text-[13px] text-[#C5C9CE]/90"
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-gradient-to-r from-[#C5C9CE]/40 to-transparent"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
