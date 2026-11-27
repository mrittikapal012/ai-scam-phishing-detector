import type { SampleMessage } from '../types/scam.ts';

export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    id: 'bank-sms',
    title: 'Urgent Bank Alert',
    channel: 'sms',
    channelLabel: 'SMS',
    expectedHint: 'Impersonation & phishing link',
    text: 'SECURITY ALERT: Your National Bank debit card has been temporarily suspended due to an unrecognised login attempt from London. Verify your identity within 2 hours to avoid permanent closure: https://nat1onal-bank-verify-secure.com/login',
  },
  {
    id: 'parcel-email',
    title: 'Unpaid Delivery Fee',
    channel: 'email',
    channelLabel: 'Email',
    expectedHint: 'Urgent payment & lookalike URL',
    text: 'Subject: Final Notice - Parcel #UK94821 Held at Depot\n\nDear Customer,\nYour package could not be delivered today because an unpaid customs and redelivery fee of £2.99 is pending. Confirm your address and pay the fee within 24 hours or your parcel will be returned to sender:\nhttp://royal-parcel-redelivery-fee.info/track?id=94821',
  },
  {
    id: 'whatsapp-offer',
    title: 'WhatsApp Prize & Job Offer',
    channel: 'whatsapp',
    channelLabel: 'WhatsApp',
    expectedHint: 'Fake offer & advance-fee lure',
    text: 'Congratulations!! Your WhatsApp number was randomly selected in our 2026 Global Loyalty Draw to receive $2,500 cash + a part-time remote reviewer role paying $350/day! To claim your reward immediately, send your full name and tap our fast-claim portal: https://bit.ly/claim-bonus-now-26',
  },
  {
    id: 'legit-clinic',
    title: 'Appointment Reminder',
    channel: 'sms',
    channelLabel: 'SMS',
    expectedHint: 'Standard reminder check',
    text: 'Reminder from Westside Dental Clinic: Your routine check-up with Dr. Patel is scheduled for Tuesday, 24 November at 10:30 AM. Please reply YES to confirm or call our main reception desk at the number listed on our official website if you need to reschedule.',
  },
];
