import { getLocale, getTranslations } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import LegalLayout from '@/components/LegalLayout';
import LegalIntro from '@/components/LegalLayout/LegalIntro';
import LegalSections from '@/components/LegalLayout/LegalSections';
import type { Metadata } from 'next';
import { getPageMetadata } from '@/i18n/metadata';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('terms-of-service');
}

// Sections listed under "On this page" (ids match the content blocks).
const TOC = [
  'about',
  'websiteUse',
  'careers',
  'applications',
  'enquiries',
  'agreements',
  'fees',
  'ip',
  'availability',
  'thirdParty',
  'confidentiality',
  'liability',
  'changes',
  'law',
  'contact',
];

export default async function TermsOfServicePage() {
  const locale = await getLocale();
  const t = await getTranslations('TermsHero');
  const tPage = await getTranslations('TermsPage');
  const toc = TOC.map((id) => ({ id, label: tPage(`toc.${id}`) }));

  const websiteUrl =
    locale === 'en'
      ? 'https://vinotoraup.com'
      : `https://vinotoraup.com/${locale}`;

  return (
    <>
      {/* No button here. */}
      <PageHero
        title={
          <>
            {t('titleStart')}{' '}
            <span className="inline-block">{t('titleHighlight')}</span>
          </>
        }
        // t.rich returns an array (text, link, text); a fragment keeps it
        // one paragraph, as PageHero treats arrays as separate paragraphs.
        description={
          <>
            {t.rich('description', {
              website: (chunks) => (
                <a
                  href={websiteUrl}
                  className="inline underline underline-offset-4"
                >
                  {chunks}
                </a>
              ),
            })}
          </>
        }
      />
      <LegalLayout toc={toc}>
        <LegalIntro paragraphs={tPage.raw('intro') as string[]} />

        <LegalSections namespace="TermsPage" toc={toc} />
      </LegalLayout>
    </>
  );
}
