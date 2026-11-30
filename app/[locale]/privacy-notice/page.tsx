import { getTranslations } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import LegalLayout from '@/components/LegalLayout';
import LegalIntro from '@/components/LegalLayout/LegalIntro';
import LegalSections from '@/components/LegalLayout/LegalSections';
import type { Metadata } from 'next';
import { getPageMetadata } from '@/i18n/metadata';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('privacy-notice');
}

// Sections listed under "On this page" (ids match the content blocks).
const TOC = [
  'whoWeAre',
  'scope',
  'collect',
  'use',
  'legalGrounds',
  'recruitment',
  'sharing',
  'retention',
  'security',
  'transfers',
  'rights',
  'cookies',
  'thirdParty',
  'children',
  'changes',
  'contact',
];

export default async function PrivacyNoticePage() {
  const t = await getTranslations('PrivacyHero');
  const tPage = await getTranslations('PrivacyPage');
  const toc = TOC.map((id) => ({ id, label: tPage(`toc.${id}`) }));

  return (
    <>
      {/* No button here. */}
      <PageHero title={t('title')} description={t('description')} />
      <LegalLayout toc={toc}>
        <LegalIntro paragraphs={tPage.raw('intro') as string[]} />
        <LegalSections namespace="PrivacyPage" toc={toc} />
      </LegalLayout>
    </>
  );
}
