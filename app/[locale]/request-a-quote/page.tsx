import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getPageMetadata } from '@/i18n/metadata';
import PageHero from '@/components/PageHero';
import QuoteForm from '@/app/[locale]/request-a-quote/QuoteForm';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('request-a-quote');
}

// Request a Quote (replaces Let's Talk). Not in the header menu: the
// header's Request a Quote button leads here.
export default async function RequestQuotePage() {
  const t = await getTranslations('RequestQuoteHero');

  return (
    <>
      {/* No button here; two intro paragraphs. */}
      <PageHero
        title={
          <>
            {t('titleStart')}{' '}
            <span className="inline-block">{t('titleHighlight')}</span>
          </>
        }
        description={[t('descriptionOne'), t('descriptionTwo')]}
      />
      <QuoteForm />
    </>
  );
}
