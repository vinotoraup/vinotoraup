import { getLocale, getTranslations } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import LegalLayout from '@/components/LegalLayout';
import LegalIntro from '@/components/LegalLayout/LegalIntro';
import LegalSections from '@/components/LegalLayout/LegalSections';
import type { Metadata } from 'next';
import { getPageMetadata } from '@/i18n/metadata';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('cookie-notice');
}

// Sections listed under "On this page" (ids match the content blocks).
const TOC = [
  'whatAre',
  'similar',
  'howUse',
  'essential',
  'preference',
  'analytics',
  'marketing',
  'thirdParty',
  'consent',
  'browser',
  'duration',
  'personalData',
  'international',
  'changes',
  'contact',
];

export default async function CookieNoticePage() {
  const locale = await getLocale();
  const t = await getTranslations('CookieHero');
  const tPage = await getTranslations('CookiePage');
  const toc = TOC.map((id) => ({ id, label: tPage(`toc.${id}`) }));

  const websiteUrl =
    locale === 'en'
      ? 'https://vinotoraup.com'
      : `https://vinotoraup.com/${locale}`;

  return (
    <>
      {/* No button here. */}
      <PageHero
        title={t('title')}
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
        <LegalSections namespace="CookiePage" toc={toc} />
      </LegalLayout>
    </>
  );
}
