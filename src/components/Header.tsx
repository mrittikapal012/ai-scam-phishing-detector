import { ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onQuickStart: () => void;
}

export function Header({ onQuickStart }: HeaderProps) {
  return (
    <header className="bg-[#0A192F] text-white border-b border-[#1D3557]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] rounded-md"
        >
          <ShieldCheck className="w-5 h-5 text-[#60A5FA] shrink-0" aria-hidden="true" />
          <span>AI Scam &amp; Phishing Detector</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBD5E1]"
        >
          <a
            href="#analyzer"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Message Checker
          </a>
          <a
            href="#what-we-check"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            What We Check
          </a>
          <a
            href="#safety-guide"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Safety Tips
          </a>
          <a
            href="#disclaimer"
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Disclaimer
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onQuickStart}
            className="px-4 py-2 text-sm font-semibold text-[#0A192F] bg-[#E0EEFF] hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            Check Message
          </button>
        </div>
      </div>
    </header>
  );
}
