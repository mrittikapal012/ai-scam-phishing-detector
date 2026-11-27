import { Eye, KeyRound, MailWarning, MousePointerClick } from 'lucide-react';

const CHECKED_SIGNALS = [
  {
    title: 'Phishing & Fake Logins',
    description:
      'Detects attempts to steer you toward lookalike sign-in pages designed to capture usernames, passwords, or passcodes.',
  },
  {
    title: 'Impersonation Tactics',
    description:
      'Spots messages pretending to be your bank, postal courier, mobile carrier, government office, or a well-known brand.',
  },
  {
    title: 'Urgent Pressure & Fear',
    description:
      'Identifies artificial deadlines like "account closes in 2 hours" meant to rush you into acting before thinking.',
  },
  {
    title: 'Fake Offers & Prizes',
    description:
      'Flags unexpected lottery wins, mystery gift rewards, or overly high-paying remote job offers sent out of the blue.',
  },
  {
    title: 'Urgent Payment Requests',
    description:
      'Catches demands for sudden redelivery fees, unpaid tolls, gift cards, wire transfers, or cryptocurrency.',
  },
  {
    title: 'Suspicious Web Links',
    description:
      'Inspects domain spelling, shortened URLs, and mismatched web addresses as plain text—never opening the link.',
  },
];

const SAFETY_HABITS = [
  {
    Icon: KeyRound,
    title: 'Never share passwords or OTPs',
    description:
      'Real banks and support teams will never ask for your password, PIN, or one-time verification code by SMS, WhatsApp, or email.',
  },
  {
    Icon: MousePointerClick,
    title: 'Skip links in unexpected messages',
    description:
      'Instead of tapping a link inside an alert, open a new browser tab and type the official website address yourself.',
  },
  {
    Icon: Eye,
    title: 'Verify through a trusted number',
    description:
      'If a message claims to be from your bank or courier, call the official phone number printed on your card or official app.',
  },
  {
    Icon: MailWarning,
    title: 'Watch for small spelling tricks',
    description:
      'Scammers often swap letters or numbers in links (such as using "1" instead of "l") or add extra words like "-verify-secure".',
  },
];

export function EducationalSection() {
  return (
    <div className="space-y-12">
      <section id="what-we-check" aria-labelledby="what-we-check-heading">
        <div className="mb-6">
          <h2
            id="what-we-check-heading"
            className="text-2xl font-bold text-[#0A192F] tracking-tight"
          >
            What the Detector Looks For
          </h2>
          <p className="text-sm sm:text-base text-[#475569] mt-1.5 max-w-2xl">
            Every message you submit is reviewed across six common scam patterns so you can understand why a message is risky.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHECKED_SIGNALS.map((item, idx) => (
            <div
              key={item.title}
              className="bg-white border border-[#CFE0F5] rounded-2xl p-5 sm:p-6"
            >
              <span className="text-xs font-bold font-mono tabular-nums text-[#1D4ED8]">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <h3 className="text-base font-bold text-[#0A192F] mt-1.5 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#334155] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="safety-guide"
        aria-labelledby="safety-guide-heading"
        className="bg-[#EAF2FC] border border-[#C7DCF5] rounded-2xl p-6 sm:p-8"
      >
        <div className="mb-6">
          <h2
            id="safety-guide-heading"
            className="text-2xl font-bold text-[#0A192F] tracking-tight"
          >
            Everyday Habits to Stay Safe
          </h2>
          <p className="text-sm sm:text-base text-[#334155] mt-1.5 max-w-2xl">
            Simple, practical checks you can use whenever an unfamiliar message arrives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SAFETY_HABITS.map(({ Icon, title, description }) => (
            <div
              key={title}
              className="bg-white border border-[#D4E3F5] rounded-xl p-5 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0A192F]">{title}</h3>
                <p className="text-sm text-[#334155] mt-1 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
