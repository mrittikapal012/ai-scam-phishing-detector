import { useRef, useState } from 'react';
import { DisclaimerFooter } from './components/DisclaimerFooter.tsx';
import { EducationalSection } from './components/EducationalSection.tsx';
import { Header } from './components/Header.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { MessageAnalyzer } from './components/MessageAnalyzer.tsx';
import { ResultsPanel } from './components/ResultsPanel.tsx';
import type { AnalysisResult, MessageChannel, SampleMessage } from './types/scam.ts';

export default function App() {
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<MessageChannel>('auto');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const resultsAnchorRef = useRef<HTMLDivElement | null>(null);

  const handleQuickStart = () => {
    textareaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    textareaRef.current?.focus();
  };

  const handleSelectSample = (sample: SampleMessage) => {
    setMessage(sample.text);
    setChannel(sample.channel);
    setError(null);
    setResult(null);
  };

  const handleClear = () => {
    setMessage('');
    setChannel('auto');
    setError(null);
    setResult(null);
    textareaRef.current?.focus();
  };

  const handleAnalyse = async () => {
    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setError('Please paste at least a few words (5 or more characters) before clicking Analyse Message.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 35000);

    try {
      const response = await fetch('/api/analyse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          channel,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const errorMessage =
          data && typeof data.error === 'string'
            ? data.error
            : 'Unable to analyse the message right now. Please try again.';
        setError(errorMessage);
        return;
      }

      setResult(data as AnalysisResult);
      requestAnimationFrame(() => {
        resultsAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('The request timed out before receiving a reply from the server. Please try again.');
      } else {
        setError('Network error while connecting to the analyser. Please check your connection and try again.');
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F8FD] text-[#0A192F]">
      <Header onQuickStart={handleQuickStart} />
      <HeroBanner />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        <MessageAnalyzer
          message={message}
          channel={channel}
          isLoading={isLoading}
          hasResults={Boolean(result || error)}
          textareaRef={textareaRef}
          onMessageChange={(value) => {
            setMessage(value);
            if (error) setError(null);
          }}
          onChannelChange={setChannel}
          onSelectSample={handleSelectSample}
          onAnalyse={handleAnalyse}
          onClear={handleClear}
        />

        <div ref={resultsAnchorRef} className="scroll-mt-6">
          <ResultsPanel result={result} isLoading={isLoading} error={error} />
        </div>

        <EducationalSection />
      </main>

      <DisclaimerFooter />
    </div>
  );
}
