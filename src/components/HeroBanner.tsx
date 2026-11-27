export function HeroBanner() {
  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#0A192F] via-[#0F2744] to-[#14335A] text-white border-b border-[#1E3A5F]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#93C5FD] mb-2.5 tracking-wide">
            SMS · WhatsApp · Email · Suspicious Text
          </p>
          <h1
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.15] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Check suspicious messages before you click, reply, or pay
          </h1>
          <p className="text-base sm:text-lg text-[#DBEAFE] leading-relaxed max-w-2xl mb-6">
            Paste any unexpected text message, WhatsApp chat, or email below. Our AI looks for phishing tricks, impersonation, fake offers, urgent payment pressure, and risky web links—and explains everything in plain English.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#BFDBFE]">
            <span>Links are never opened</span>
            <span aria-hidden="true">·</span>
            <span>Passwords &amp; OTPs are never requested</span>
            <span aria-hidden="true">·</span>
            <span>Beginner-friendly safety advice</span>
          </div>
        </div>
      </div>
    </section>
  );
}
