import { ArrowUpRight, MapPin } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/profile';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#C5C9CE]/10 pt-14 pb-16 lg:pt-20 lg:pb-20"
    >
      {/* Faint minimalist upward zigzag line-chart background motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.065]"
      >
        <defs>
          <linearGradient id="heroChartLine" x1="0" y1="420" x2="1440" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8E959E" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#C5C9CE" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F8F9FA" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="heroChartFill" x1="720" y1="80" x2="720" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C5C9CE" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#121417" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 440 L180 410 L310 432 L490 345 L620 368 L790 250 L930 278 L1120 165 L1270 192 L1440 72 L1440 520 L0 520 Z"
          fill="url(#heroChartFill)"
        />
        <path
          d="M0 440 L180 410 L310 432 L490 345 L620 368 L790 250 L930 278 L1120 165 L1270 192 L1440 72"
          stroke="url(#heroChartLine)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="0" y1="180" x2="1440" y2="180" stroke="#C5C9CE" strokeOpacity="0.15" strokeDasharray="4 10" />
        <line x1="0" y1="300" x2="1440" y2="300" stroke="#C5C9CE" strokeOpacity="0.12" strokeDasharray="4 10" />
        <line x1="0" y1="420" x2="1440" y2="420" stroke="#C5C9CE" strokeOpacity="0.1" strokeDasharray="4 10" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Two-column executive split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#F8F9FA] to-[#8E959E]" aria-hidden="true" />
              <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold tracking-[0.14em] text-[#C5C9CE]">
                {PROFILE.headline}
              </p>
            </div>

            <h1 className="text-balance font-[family-name:var(--font-display)] text-[clamp(2.35rem,4.6vw,4rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#F8F9FA]">
              {PROFILE.sloganLead}
              <br />
              <span className="metallic-text">{PROFILE.sloganAccent}</span>
            </h1>

            <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.68] text-[#9CA3AF] sm:text-[17px]">
              {PROFILE.heroSummary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                className="metallic-surface metallic-sheen inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-[14px] font-semibold text-[#121417] shadow-[0_12px_28px_-10px_rgba(197,201,206,0.35)] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                View My Impact
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#C5C9CE]/35 bg-[#23272E]/50 px-6 py-3 text-[14px] font-medium text-[#F8F9FA] transition-colors duration-200 hover:border-[#F8F9FA]/70 hover:bg-[#23272E] whitespace-nowrap shrink-0"
              >
                Let&apos;s Connect
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5 text-[#C5C9CE]">
                <MapPin className="h-3.5 w-3.5 text-[#C5C9CE]" />
                {PROFILE.location}
              </span>
              <span aria-hidden="true" className="text-[#8E959E]/50">
                ·
              </span>
              <span>Amr Mohamed Yousef Korayem</span>
              <span aria-hidden="true" className="text-[#8E959E]/50">
                ·
              </span>
              <span>BI, Sales Ops &amp; S&amp;OP Advisory</span>
            </div>
          </div>

          {/* Right Column: Executive Monogram / Portrait Placeholder Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="metallic-border-card metallic-sheen w-full max-w-[390px] rounded-2xl p-5 sm:p-6">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#C5C9CE]/22 bg-[#171A1F] shadow-[inset_0_1px_0_rgba(248,249,250,0.12)]">
                {/* Executive Portrait Photo */}
                <img
                  src="/assets/aistudio/Amr_Photo_7576849c.png"
                  alt={PROFILE.fullName}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />

                {/* Subtle bottom contrast scrim matching the dark metallic theme */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#121417]/95 via-[#121417]/55 to-transparent"
                />

                {/* Subtle outer brushed-silver inner vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[#F8F9FA]/10"
                />

                {/* Name & capability ledger anchored over bottom scrim */}
                <div className="absolute inset-x-0 bottom-0">
                  <div className="px-5 pb-3.5 text-left">
                    <p className="font-[family-name:var(--font-display)] text-[16px] font-semibold tracking-[0.04em] text-[#F8F9FA]">
                      {PROFILE.displayName}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#C5C9CE]/90">
                      BI &amp; Commercial Operations
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#C5C9CE]/18 bg-[#121417]/82 px-5 py-3 text-[11.5px] text-[#C5C9CE] backdrop-blur-sm">
                    <span>Power BI · DAX</span>
                    <span aria-hidden="true" className="text-[#8E959E]/55">
                      /
                    </span>
                    <span>Sales Ops</span>
                    <span aria-hidden="true" className="text-[#8E959E]/55">
                      /
                    </span>
                    <span>S&amp;OP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Executive Proof Strip below the Hero Split */}
        <div className="mt-14 border-t border-[#C5C9CE]/15 pt-10">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="metallic-text font-[family-name:var(--font-display)] text-[clamp(1.65rem,2.5vw,2.2rem)] font-semibold tracking-[-0.02em] tabular-nums">
                  {metric.value}
                </span>
                <span className="mt-1.5 text-[14px] font-medium text-[#F8F9FA]">
                  {metric.label}
                </span>
                <span className="mt-1 font-[family-name:var(--font-mono)] text-[12px] text-[#8E959E]">
                  {metric.context}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
