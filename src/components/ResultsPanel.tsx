import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Link2Off,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
} from 'lucide-react';
import type { AnalysisResult, RiskLevel } from '../types/scam.ts';

interface ResultsPanelProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
}

function getRiskTheme(riskLevel: RiskLevel) {
  switch (riskLevel) {
    case 'High Risk':
      return {
        cardBg: 'bg-white border-[#FECACA]',
        headerBg: 'bg-[#FEF2F2] border-b border-[#FECACA]',
        titleColor: 'text-[#991B1B]',
        badgeText: 'text-[#B91C1C]',
        Icon: ShieldAlert,
        iconColor: 'text-[#DC2626]',
        labelText: 'High Risk — Likely Scam or Phishing',
      };
    case 'Medium Risk':
      return {
        cardBg: 'bg-white border-[#FDE68A]',
        headerBg: 'bg-[#FFFBEB] border-b border-[#FDE68A]',
        titleColor: 'text-[#92400E]',
        badgeText: 'text-[#B45309]',
        Icon: AlertTriangle,
        iconColor: 'text-[#D97706]',
        labelText: 'Medium Risk — Treat With Caution',
      };
    case 'Low Risk':
      return {
        cardBg: 'bg-white border-[#A7F3D0]',
        headerBg: 'bg-[#ECFDF5] border-b border-[#A7F3D0]',
        titleColor: 'text-[#065F46]',
        badgeText: 'text-[#047857]',
        Icon: ShieldCheck,
        iconColor: 'text-[#059669]',
        labelText: 'Low Risk — No Clear Scam Signs Found',
      };
  }
}

export function ResultsPanel({ result, isLoading, error }: ResultsPanelProps) {
  if (isLoading) {
    return (
      <section aria-live="polite" aria-busy="true" className="space-y-5">
        <div className="bg-white border border-[#CFE0F5] rounded-2xl p-6 sm:p-8 animate-pulse">
          <div className="h-5 w-44 bg-[#DBEAFE] rounded mb-3" />
          <div className="h-7 w-72 bg-[#EFF6FF] rounded mb-3" />
          <div className="h-4 w-full bg-[#F1F5F9] rounded mb-2" />
          <div className="h-4 w-4/5 bg-[#F1F5F9] rounded" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-[#CFE0F5] rounded-2xl p-6 animate-pulse h-56" />
          <div className="bg-white border border-[#CFE0F5] rounded-2xl p-6 animate-pulse h-56" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section
        role="alert"
        className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-5 sm:p-6 flex items-start gap-3.5"
      >
        <AlertCircle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-base font-bold text-[#991B1B]">
            Could not complete analysis
          </h3>
          <p className="text-sm text-[#7F1D1D] mt-1 leading-relaxed">{error}</p>
        </div>
      </section>
    );
  }

  if (!result) {
    return null;
  }

  const theme = getRiskTheme(result.riskLevel);
  const RiskIcon = theme.Icon;
  const detectedCount = result.indicators.filter((item) => item.detected).length;

  return (
    <section
      aria-live="polite"
      aria-label="Analysis results"
      className="space-y-6"
    >
      {/* Card 1: Risk Classification Card */}
      <article className={`border rounded-2xl shadow-sm overflow-hidden ${theme.cardBg}`}>
        <div className={`px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${theme.headerBg}`}>
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white border border-black/5 flex items-center justify-center shrink-0">
              <RiskIcon className={`w-6 h-6 ${theme.iconColor}`} aria-hidden="true" />
            </div>
            <div>
              <p className={`text-xs font-bold uppercase tracking-wider ${theme.badgeText}`}>
                Risk Classification
              </p>
              <h2 className={`text-xl sm:text-2xl font-bold ${theme.titleColor}`}>
                {result.riskLevel}
              </h2>
            </div>
          </div>

          <div className="text-sm font-medium text-[#334155] tabular-nums">
            {detectedCount} of {result.indicators.length} warning categories flagged
          </div>
        </div>

        <div className="px-5 sm:px-8 py-6">
          <h3 className="text-lg sm:text-xl font-bold text-[#0A192F] mb-2">
            {result.headline}
          </h3>
          <p className="text-base text-[#334155] leading-relaxed">
            {result.summary}
          </p>
        </div>
      </article>

      {/* Card 2: Threat Category Breakdown (6 categories) */}
      <article className="bg-white border border-[#CFE0F5] rounded-2xl shadow-sm p-5 sm:p-8">
        <div className="mb-5">
          <h3 className="text-lg sm:text-xl font-bold text-[#0A192F]">
            Threat Signals Checked
          </h3>
          <p className="text-sm text-[#475569] mt-1">
            Breakdown of the six most common scam and phishing tactics in this message.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {result.indicators.map((indicator) => {
            const isFlagged = indicator.detected;
            return (
              <div
                key={indicator.key}
                className={`rounded-xl border p-4 ${
                  isFlagged
                    ? 'bg-[#F8FBFF] border-[#93C5FD]'
                    : 'bg-[#FAFBFD] border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-sm font-bold text-[#0A192F]">
                    {indicator.label}
                  </h4>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      isFlagged ? 'text-[#B91C1C]' : 'text-[#047857]'
                    }`}
                  >
                    {isFlagged ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Spotted</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Clear</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {indicator.note}
                </p>
              </div>
            );
          })}
        </div>
      </article>

      {/* Card 3 & Card 4 Grid: Warning Signs + Suspicious URLs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 3: Warning Signs in Simple English */}
        <article className="bg-white border border-[#CFE0F5] rounded-2xl shadow-sm p-5 sm:p-7 flex flex-col">
          <div className="mb-4">
            <h3 className="text-lg sm:text-xl font-bold text-[#0A192F]">
              Warning Signs Explained
            </h3>
            <p className="text-sm text-[#475569] mt-1">
              What stands out in plain, everyday English.
            </p>
          </div>

          {result.warningSigns.length > 0 ? (
            <ul className="space-y-4">
              {result.warningSigns.map((sign, index) => (
                <li
                  key={`${sign.title}-${index}`}
                  className="pb-4 last:pb-0 border-b last:border-b-0 border-[#E8F1FB]"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-bold font-mono tabular-nums text-[#1D4ED8] bg-[#EFF6FF] border border-[#DBEAFE] rounded-md px-2 py-0.5 mt-0.5 shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-[#0A192F]">
                        {sign.title}
                      </h4>
                      <p className="text-sm text-[#334155] mt-1 leading-relaxed">
                        {sign.explanation}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex items-start gap-3 text-sm text-[#334155] bg-[#F8FBFF] border border-[#DCE8F7] rounded-xl p-4">
              <ShieldQuestion className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
              <p>No specific red flags were extracted, though you should still confirm unexpected requests directly.</p>
            </div>
          )}
        </article>

        {/* Card 4: Suspicious URLs & Links Inspection (Strictly Non-Clickable) */}
        <article className="bg-white border border-[#CFE0F5] rounded-2xl shadow-sm p-5 sm:p-7 flex flex-col">
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#0A192F]">
                Web Links &amp; URL Check
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A5F]">
                <Link2Off className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                <span>Links disabled for safety</span>
              </span>
            </div>
            <p className="text-sm text-[#475569] mt-1">
              Any links found in the message are shown below as plain text and are never opened.
            </p>
          </div>

          {result.suspiciousUrls.length > 0 ? (
            <ul className="space-y-4">
              {result.suspiciousUrls.map((item, index) => (
                <li
                  key={`${item.url}-${index}`}
                  className={`rounded-xl border p-4 ${
                    item.isSuspicious
                      ? 'bg-[#FEF2F2]/60 border-[#FECACA]'
                      : 'bg-[#F8FBFF] border-[#DCE8F7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-bold ${
                        item.isSuspicious ? 'text-[#B91C1C]' : 'text-[#1E3A5F]'
                      }`}
                    >
                      {item.isSuspicious ? 'Suspicious URL Detected' : 'URL Found — Verify Domain'}
                    </span>
                  </div>
                  <code className="block font-mono text-xs sm:text-sm text-[#0A192F] bg-white border border-[#CBDDF2] rounded-lg px-3 py-2 break-all select-all mb-2.5">
                    {item.url}
                  </code>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {item.assessment}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex-1 flex items-center bg-[#F8FBFF] border border-[#DCE8F7] rounded-xl p-5">
              <div>
                <p className="text-sm font-semibold text-[#0A192F]">
                  No web links or URLs found
                </p>
                <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                  Scammers can still ask you to reply by text or call a fake phone number, so always double-check who sent the message.
                </p>
              </div>
            </div>
          )}
        </article>
      </div>

      {/* Card 5: Practical Safety Recommendations */}
      <article className="bg-[#0F2744] text-white border border-[#1E3A5F] rounded-2xl shadow-sm p-5 sm:p-8">
        <div className="mb-5">
          <h3 className="text-lg sm:text-xl font-bold text-white">
            Practical Safety Recommendations
          </h3>
          <p className="text-sm text-[#BFDBFE] mt-1">
            Follow these straightforward steps to protect your accounts and personal information.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {result.recommendations.map((rec, index) => (
            <div
              key={`${rec.action}-${index}`}
              className="bg-[#16365D] border border-[#274F80] rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <span className="text-xs font-bold font-mono tabular-nums text-[#0A192F] bg-[#93C5FD] rounded-md px-2 py-0.5 mt-0.5 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white">
                    {rec.action}
                  </h4>
                  <p className="text-sm text-[#DBEAFE] mt-1 leading-relaxed">
                    {rec.reason}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0A192F] border border-[#274F80] rounded-xl p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#93C5FD] mb-1">
            How to Verify Independently
          </p>
          <p className="text-sm sm:text-base text-white leading-relaxed">
            {result.verificationNote}
          </p>
        </div>
      </article>
    </section>
  );
}
