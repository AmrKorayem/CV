import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES, type ExperienceTrack } from '../data/profile';

const FILTER_OPTIONS: { id: ExperienceTrack; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'bi', label: 'BI & Analytics' },
  { id: 'sales', label: 'Sales Leadership' },
  { id: 'it', label: 'IT Foundation' },
];

export function ExperienceSection() {
  const [activeTrack, setActiveTrack] = useState<ExperienceTrack>('all');

  const visibleExperiences =
    activeTrack === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.track === activeTrack);

  return (
    <section id="experience" className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold tracking-[0.14em] text-[#8E959E]">
              Career Track Record
            </p>
            <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-[#F8F9FA]">
              Professional <span className="metallic-text">experience</span>
            </h2>
          </div>

          {/* Interactive Track Filter */}
          <div
            role="tablist"
            aria-label="Filter experience by focus area"
            className="no-print inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#C5C9CE]/15 bg-[#171A1F] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeTrack === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(option.id)}
                  className={`min-h-[34px] rounded-md px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#23272E] text-[#F8F9FA] shadow-[inset_0_1px_0_rgba(248,249,250,0.12)]'
                      : 'text-[#9CA3AF] hover:text-[#F8F9FA]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist Vertical Timeline */}
        <div className="relative mt-12">
          {/* Vertical metallic silver axis */}
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-px bg-gradient-to-b from-[#C5C9CE]/50 via-[#C5C9CE]/20 to-transparent md:left-[15px]"
          />

          <div className="space-y-8">
            {visibleExperiences.map((exp) => (
              <div key={exp.id} className="relative pl-10 md:pl-12">
                {/* Metallic silver node */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 left-[4px] flex h-[15px] w-[15px] items-center justify-center rounded-full border border-[#F8F9FA]/70 bg-[#121417] shadow-[0_0_0_4px_rgba(18,20,23,0.95)] md:left-[8px]"
                >
                  <span className="h-[5px] w-[5px] rounded-full bg-gradient-to-br from-[#F8F9FA] to-[#8E959E]" />
                </span>

                <article className="metallic-border-card metallic-sheen rounded-xl p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-[#9CA3AF]">
                        <span className="font-[family-name:var(--font-mono)] text-[#C5C9CE] tabular-nums">
                          {exp.period}
                        </span>
                        <span aria-hidden="true" className="text-[#8E959E]/50">
                          ·
                        </span>
                        <span>{exp.location}</span>
                        <span aria-hidden="true" className="text-[#8E959E]/50">
                          ·
                        </span>
                        <span className="text-[#C5C9CE]/85">{exp.trackLabel}</span>
                      </div>

                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-[19px] font-semibold leading-[1.3] text-[#F8F9FA] sm:text-[20px]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-[14.5px] font-medium text-[#C5C9CE]">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  {exp.highlight && (
                    <div className="mt-5 flex items-start gap-2.5 border-y border-[#C5C9CE]/15 py-3 text-[14px] font-medium text-[#F8F9FA]">
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#C5C9CE]" aria-hidden="true" />
                      <span>{exp.highlight}</span>
                    </div>
                  )}

                  <ul className="mt-5 space-y-2.5">
                    {exp.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#9CA3AF]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[10px] h-px w-3 shrink-0 bg-[#C5C9CE]/50"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
