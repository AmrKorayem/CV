import { CAREER_BRIDGE, PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-y border-[#C5C9CE]/10 bg-[#171A1F]/55 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold tracking-[0.14em] text-[#8E959E]">
              Executive Profile
            </p>
            <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#F8F9FA]">
              An engineer&apos;s rigor.{' '}
              <span className="metallic-text">A sales leader&apos;s instinct.</span>
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-[#9CA3AF]">
              <p>
                Most data specialists have never carried a revenue quota. Most sales managers have
                never architected a Star Schema or debugged enterprise infrastructure. My 20-year
                career bridges both worlds.
              </p>
              <p>
                Starting with a B.Sc. in Electronics &amp; Communications Engineering and leading
                large-scale IT deployments at ACCIT, I built deep technical systems discipline
                before transitioning into commercial leadership—directing pricing architecture for
                Straumann Swiss dental implants, launching an unrecognized imaging brand from zero
                to ~25 units/month in six months, and doubling company revenue over a four-year
                tenure at Tiara Professional Supplies.
              </p>
              <p>
                Today, I pair real-world commercial acumen with Power BI, Advanced DAX, SQL,
                Tableau, and AI-assisted analytics workflows to turn noisy operational records into
                clear revenue, pricing, and S&amp;OP decisions—and train teams to do the same.
              </p>
            </div>

            <div className="mt-9 border-t border-[#C5C9CE]/12 pt-6">
              <p className="text-[12.5px] font-medium tracking-[0.04em] text-[#C5C9CE]">
                Target Leadership &amp; Advisory Roles
              </p>
              <p className="mt-2.5 text-[14px] leading-[1.75] text-[#9CA3AF]">
                {PROFILE.targetRoles.join('  ·  ')}
              </p>
            </div>
          </div>

          {/* Right Career Bridge Timeline */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="metallic-border-card rounded-xl p-7">
              <p className="font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[0.08em] text-[#C5C9CE]">
                The Hybrid Trajectory
              </p>
              <div className="mt-7 space-y-7">
                {CAREER_BRIDGE.map((stage, idx) => (
                  <div key={stage.era} className="relative pl-6">
                    {idx < CAREER_BRIDGE.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 bottom-[-24px] left-[5px] w-px bg-gradient-to-b from-[#C5C9CE]/45 to-[#C5C9CE]/12"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full border border-[#F8F9FA]/75 bg-[#23272E]"
                    />
                    <p className="font-[family-name:var(--font-mono)] text-[12px] text-[#8E959E] tabular-nums">
                      {stage.era}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#F8F9FA]">
                      {stage.phase}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#9CA3AF]">
                      {stage.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
