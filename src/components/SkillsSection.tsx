import { Award, GraduationCap, Globe } from 'lucide-react';
import { CREDENTIALS, LANGUAGES, SKILL_GROUPS } from '../data/profile';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#C5C9CE]/10 bg-[#171A1F]/45 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold tracking-[0.14em] text-[#8E959E]">
            Capabilities
          </p>
          <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.02em] text-[#F8F9FA]">
            Key skills &amp; <span className="metallic-text">tech stack</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#9CA3AF]">
            Organized across analytics engineering, commercial operations, and enterprise
            leadership—verified across 20 years of hands-on delivery.
          </p>
        </div>

        {/* 3-Column Skills Matrix */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="metallic-border-card rounded-xl p-7">
              <h3 className="font-[family-name:var(--font-display)] text-[18px] font-semibold text-[#F8F9FA]">
                {group.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#9CA3AF]">
                {group.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md border border-[#C5C9CE]/16 bg-[#171A1F] px-3 py-1.5 text-[12.5px] font-medium text-[#C5C9CE] transition-colors duration-200 hover:border-[#C5C9CE]/40 hover:text-[#F8F9FA]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education, Certifications & Languages Editorial Row */}
        <div className="mt-14 border-t border-[#C5C9CE]/12 pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h3 className="font-[family-name:var(--font-display)] text-[18px] font-semibold text-[#F8F9FA]">
                Education &amp; Certifications
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {CREDENTIALS.map((cred) => (
                  <div
                    key={cred.title}
                    className="flex items-start gap-3.5 border-b border-[#C5C9CE]/10 pb-5"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#C5C9CE]/18 bg-[#23272E]">
                      {cred.type === 'Education' ? (
                        <GraduationCap className="h-4 w-4 text-[#C5C9CE]" aria-hidden="true" />
                      ) : (
                        <Award className="h-4 w-4 text-[#C5C9CE]" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-[14px] font-medium leading-[1.4] text-[#F8F9FA]">
                        {cred.title}
                      </p>
                      <p className="mt-1 text-[12.5px] text-[#9CA3AF]">
                        {cred.institution}
                        <span aria-hidden="true" className="mx-1.5 text-[#8E959E]/50">
                          ·
                        </span>
                        <span className="text-[#8E959E]">{cred.type}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#C5C9CE]" aria-hidden="true" />
                <h3 className="font-[family-name:var(--font-display)] text-[18px] font-semibold text-[#F8F9FA]">
                  Languages
                </h3>
              </div>
              <div className="mt-6 divide-y divide-[#C5C9CE]/10 border-t border-b border-[#C5C9CE]/10">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between py-4 text-[14px]"
                  >
                    <span className="font-medium text-[#F8F9FA]">{lang.name}</span>
                    <span className="text-right text-[13px] text-[#9CA3AF]">{lang.level}</span>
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
