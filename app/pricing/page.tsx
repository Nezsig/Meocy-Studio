import type { Metadata } from 'next';
import { Page } from '../../components/Ui';
import { Pricing } from '../../components/Sections';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/pricing', title: 'Pricing — MEOCY Digital Agency', description: 'Project videos from €49 and monthly content from €249.' });

export default function PricingPage() {
  return (<Page><Pricing as="h1" /></Page>);
}
