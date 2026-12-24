import type { Metadata } from 'next';
import { Page, Heading, wrap } from '../../components/Ui';
import { ProjectForm } from '../../components/ProjectForm';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata({ path: '/contact', title: 'Start a Project — MEOCY Digital Agency', description: 'Tell us about your project and receive a quotation.' });

export default function Contact() {
  return (
    <Page>
      <section className={`${wrap} py-16 sm:py-24`}>
        <Heading as="h1" eyebrow="Start a project" title="Tell us what you need." />
        <p className="mt-4 max-w-xl text-slate2">No payment now. We review your request and reply with a quotation.</p>
        <ProjectForm />
      </section>
    </Page>
  );
}
