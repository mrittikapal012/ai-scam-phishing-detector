export type RiskLevel = 'Low Risk' | 'Medium Risk' | 'High Risk';

export type MessageChannel = 'auto' | 'sms' | 'whatsapp' | 'email' | 'other';

export type ThreatCategoryKey =
  | 'phishing_signs'
  | 'suspicious_language'
  | 'fake_offers'
  | 'impersonation'
  | 'urgent_payment'
  | 'suspicious_urls';

export interface ThreatIndicator {
  key: ThreatCategoryKey;
  label: string;
  detected: boolean;
  severity: 'none' | 'low' | 'medium' | 'high';
  note: string;
}

export interface WarningSign {
  title: string;
  explanation: string;
}

export interface UrlFinding {
  url: string;
  isSuspicious: boolean;
  assessment: string;
}

export interface SafetyRecommendation {
  action: string;
  reason: string;
}

export interface AnalysisResult {
  riskLevel: RiskLevel;
  headline: string;
  summary: string;
  indicators: ThreatIndicator[];
  warningSigns: WarningSign[];
  suspiciousUrls: UrlFinding[];
  recommendations: SafetyRecommendation[];
  verificationNote: string;
}

export interface SampleMessage {
  id: string;
  title: string;
  channel: MessageChannel;
  channelLabel: string;
  expectedHint: string;
  text: string;
}
