import type { Metadata } from 'next';
import SupportClient from './SupportClient';

export const metadata: Metadata = {
  title: 'Writer Support Center | Inkfetish Publications',
  description:
    'Get fast help from Inkfetish Publications via WhatsApp (+91 92166 81908) or email (help@inkfetish.in) for book publishing, contests, certificates, orders, and refunds.',
};

export default function SupportPage() {
  return <SupportClient />;
}
