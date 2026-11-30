import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import LegalLayout from '@/components/LegalLayout';
import LegalIntro from '@/components/LegalLayout/LegalIntro';
import LegalSections from '@/components/LegalLayout/LegalSections';
import type { Metadata } from 'next';
import { getPageMetadata } from '@/i18n/metadata';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('refund-policy');
}

// Sections listed under "On this page" (ids match the content blocks).
const TOC = [
  'scope',
  'fees',
  'whenRefund',
  'provided',
  'cancellation',
  'changesServices',
  'incorrect',
  'request',
  'review',
  'approved',
  'disputes',
  'changes',
  'contact',
];

export default async function RefundPolicyPage() {
  const t = await getTranslations('RefundHero');
  const tPage = await getTranslations('RefundPage');
  const toc = TOC.map((id) => ({ id, label: tPage(`toc.${id}`) }));

  return (
    <>
      {/* No button here. */}
      <PageHero title={t('title')} description={t('description')} />
      <LegalLayout toc={toc}>
        <LegalIntro paragraphs={tPage.raw('intro') as string[]} />
        <LegalSections namespace="RefundPage" toc={toc} />
      </LegalLayout>
    </>
  );
}
