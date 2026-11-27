import { Info, ShieldCheck } from 'lucide-react';

export function DisclaimerFooter() {
  return (
    <div className="mt-12 space-y-10">
      <section
        id="disclaimer"
        aria-labelledby="disclaimer-heading"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-white border border-[#CFE0F5] rounded-2xl p-5 sm:p-7 flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center shrink-0">
            <Info className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="disclaimer-heading"
              className="text-base font-bold text-[#0A192F]"
            >
              Important AI Disclaimer
            </h2>
            <p className="text-sm text-[#334155] mt-1.5 leading-relaxed">
              This tool uses AI to spot common scam and phishing patterns, so results are helpful guidance rather than a 100% guarantee. Sophisticated scams can occasionally appear harmless, and legitimate messages can sometimes trigger warnings. Always verify unexpected requests independently by contacting the organisation through its official website, app, or phone number—and never share passwords, OTPs, PINs, or bank details.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A192F] text-[#CBD5E1] border-t border-[#1D3557]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-white font-semibold text-sm">
            <ShieldCheck className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
            <span>AI Scam &amp; Phishing Detector</span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Links are never opened automatically · Your pasted text is analysed without asking for personal credentials.
          </p>
        </div>
      </footer>
    </div>
  );
}
