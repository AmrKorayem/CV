import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Printer,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { DownloadCvButton } from './DownloadCvButton';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <footer id="contact" className="relative border-t border-[#C5C9CE]/10 pt-20 pb-12 lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Standout Executive CTA Card */}
        <div className="metallic-border-card metallic-sheen relative overflow-hidden rounded-2xl p-8 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #C5C9CE 0%, transparent 70%)',
            }}
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold tracking-[0.14em] text-[#C5C9CE]">
                Executive Inquiry
              </p>
              <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-[clamp(1.85rem,3.4vw,2.7rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-[#F8F9FA]">
                Ready to turn your data into{' '}
                <span className="metallic-text">rare insights?</span>
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.68] text-[#9CA3AF]">
                Available for senior Business Intelligence, Sales &amp; Revenue Operations,
                Commercial Analytics, Demand Planning (S&amp;OP), and corporate analytics training
                engagements in Egypt and internationally.
              </p>

              <div className="no-print mt-8 flex flex-wrap items-center gap-3.5">
                <DownloadCvButton
                  label="Download Full CV (PDF)"
                  iconClassName="h-4 w-4 shrink-0"
                  className="metallic-surface inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-[14px] font-semibold text-[#121417] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                />

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#C5C9CE]/30 bg-[#171A1F]/70 px-5 py-3 text-[14px] font-medium text-[#F8F9FA] transition-colors duration-200 hover:border-[#F8F9FA]/60 hover:bg-[#171A1F] whitespace-nowrap shrink-0"
                >
                  <Printer className="h-4 w-4 text-[#C5C9CE]" />
                  Print Summary
                </button>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-3.5">
              {/* Email row with Copy affordance */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#C5C9CE]/18 bg-[#171A1F]/80 px-4 py-3.5 transition-colors hover:border-[#C5C9CE]/38">
                <a
                  href={PROFILE.emailHref}
                  className="flex min-w-0 items-center gap-3.5 text-[#F8F9FA]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#C5C9CE]" />
                  <span className="min-w-0">
                    <span className="block text-[11.5px] text-[#8E959E]">Email</span>
                    <span className="block truncate text-[14px] font-medium">
                      {PROFILE.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="no-print inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C5C9CE]/15 bg-[#23272E] text-[#C5C9CE] transition-colors hover:border-[#C5C9CE]/40 hover:text-[#F8F9FA]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#F8F9FA]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone & WhatsApp */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#C5C9CE]/18 bg-[#171A1F]/80 px-4 py-3.5 text-[#F8F9FA] transition-colors hover:border-[#C5C9CE]/38"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C5C9CE]" />
                    <span className="min-w-0">
                      <span className="block text-[11.5px] text-[#8E959E]">Phone</span>
                      <span className="block truncate font-[family-name:var(--font-mono)] text-[13px] font-medium tabular-nums">
                        {PROFILE.phoneDisplay}
                      </span>
                    </span>
                  </span>
                </a>

                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#C5C9CE]/18 bg-[#171A1F]/80 px-4 py-3.5 text-[#F8F9FA] transition-colors hover:border-[#C5C9CE]/38"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#C5C9CE]" />
                    <span className="min-w-0">
                      <span className="block text-[11.5px] text-[#8E959E]">WhatsApp</span>
                      <span className="block truncate text-[13px] font-medium">
                        Message Directly
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E959E]" />
                </a>
              </div>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#C5C9CE]/18 bg-[#171A1F]/80 px-4 py-3.5 text-[#F8F9FA] transition-colors hover:border-[#C5C9CE]/38"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <Linkedin className="h-5 w-5 shrink-0 text-[#C5C9CE]" />
                  <span className="min-w-0">
                    <span className="block text-[11.5px] text-[#8E959E]">LinkedIn</span>
                    <span className="block truncate text-[13.5px] font-medium">
                      {PROFILE.linkedinLabel}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E959E]" />
              </a>
            </div>
          </div>
        </div>

        {/* Minimalist Footer Line */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C5C9CE]/10 pt-8 text-[13px] text-[#8E959E] sm:flex-row">
          <p>© 2026 {PROFILE.displayName}. All rights reserved.</p>
          <p className="text-center sm:text-right">
            {PROFILE.location}
            <span aria-hidden="true" className="mx-2 text-[#8E959E]/45">
              ·
            </span>
            Business Intelligence &amp; Sales Operations
          </p>
        </div>
      </div>
    </footer>
  );
}
