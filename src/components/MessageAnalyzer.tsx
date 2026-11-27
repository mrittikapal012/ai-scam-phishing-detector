import type { RefObject } from 'react';
import { Loader2, Lock, RotateCcw, SearchCheck } from 'lucide-react';
import { SAMPLE_MESSAGES } from '../data/sampleMessages.ts';
import type { MessageChannel, SampleMessage } from '../types/scam.ts';

interface MessageAnalyzerProps {
  message: string;
  channel: MessageChannel;
  isLoading: boolean;
  hasResults: boolean;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  onMessageChange: (value: string) => void;
  onChannelChange: (channel: MessageChannel) => void;
  onSelectSample: (sample: SampleMessage) => void;
  onAnalyse: () => void;
  onClear: () => void;
}

const CHANNEL_OPTIONS: { value: MessageChannel; label: string }[] = [
  { value: 'auto', label: 'Auto-detect' },
  { value: 'sms', label: 'SMS' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'Email' },
  { value: 'other', label: 'Other Text' },
];

const MAX_LENGTH = 8000;

export function MessageAnalyzer({
  message,
  channel,
  isLoading,
  hasResults,
  textareaRef,
  onMessageChange,
  onChannelChange,
  onSelectSample,
  onAnalyse,
  onClear,
}: MessageAnalyzerProps) {
  const trimmedLength = message.trim().length;
  const canAnalyse = trimmedLength >= 5 && !isLoading;
  const canClear = message.length > 0 || hasResults;

  return (
    <section
      id="analyzer"
      aria-labelledby="analyzer-heading"
      className="bg-white border border-[#CFE0F5] rounded-2xl shadow-sm p-5 sm:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h2
            id="analyzer-heading"
            className="text-xl sm:text-2xl font-bold text-[#0A192F] tracking-tight"
          >
            Analyse a Suspicious Message
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Paste the text you received or try one of the sample messages below.
          </p>
        </div>

        <div
          role="group"
          aria-label="Message source type"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#EFF6FF] border border-[#DBEAFE] rounded-xl self-start lg:self-auto"
        >
          {CHANNEL_OPTIONS.map((option) => {
            const active = channel === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChannelChange(option.value)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  active
                    ? 'bg-[#0F2744] text-white shadow-xs'
                    : 'text-[#334155] hover:text-[#0A192F] hover:bg-white/70'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sample Messages */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-[#334155] mb-2.5">
          Test with a sample message:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {SAMPLE_MESSAGES.map((sample) => {
            const isSelected = message === sample.text;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => onSelectSample(sample)}
                disabled={isLoading}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isSelected
                    ? 'bg-[#E0EEFF] border-[#2563EB] text-[#0A192F]'
                    : 'bg-[#F8FBFF] border-[#DCE8F7] text-[#0F172A] hover:bg-[#EFF6FF] hover:border-[#93C5FD]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold truncate">{sample.title}</span>
                  <span className="text-xs font-medium text-[#1D4ED8] shrink-0">
                    {sample.channelLabel}
                  </span>
                </div>
                <p className="text-xs text-[#475569] mt-0.5 truncate">
                  {sample.expectedHint}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Large Text Area */}
      <div className="mb-4">
        <label htmlFor="suspicious-message-input" className="sr-only">
          Paste suspicious SMS, WhatsApp message, email, or text
        </label>
        <textarea
          ref={textareaRef}
          id="suspicious-message-input"
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          maxLength={MAX_LENGTH}
          rows={7}
          placeholder="Paste the suspicious SMS, WhatsApp message, email body, or link text here..."
          className="w-full min-h-[180px] sm:min-h-[210px] p-4 rounded-xl bg-[#FAFCFF] border border-[#BFD6F2] text-[#0A192F] placeholder:text-[#64748B] text-base leading-relaxed resize-y focus:outline-none focus:bg-white focus:border-[#1D4ED8] focus:ring-3 focus:ring-[#DBEAFE] transition-colors"
        />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mt-2.5 text-xs text-[#475569]">
          <p className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" aria-hidden="true" />
            <span>
              Safety reminder: Never paste your passwords, one-time passcodes (OTPs), PINs, or bank account numbers.
            </span>
          </p>
          <span className="tabular-nums text-[#475569] shrink-0 self-end sm:self-auto">
            {message.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()} characters
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-[#E6F0FA]">
        <button
          type="button"
          onClick={onClear}
          disabled={!canClear || isLoading}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-[#1E3A5F] bg-[#F1F6FC] hover:bg-[#E2EDF9] disabled:opacity-45 disabled:cursor-not-allowed border border-[#CBDDF2] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Clear</span>
        </button>

        <button
          type="button"
          onClick={onAnalyse}
          disabled={!canAnalyse}
          className="inline-flex items-center justify-center gap-2 px-7 py-2.5 min-h-[44px] text-sm sm:text-base font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:bg-[#1E3A8A] disabled:bg-[#93B4E8] disabled:cursor-not-allowed rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A192F]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              <span>Analysing Message...</span>
            </>
          ) : (
            <>
              <SearchCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Analyse Message</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
