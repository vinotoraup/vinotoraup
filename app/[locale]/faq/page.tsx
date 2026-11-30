import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getPageMetadata } from '@/i18n/metadata';
import PageHero from '@/components/PageHero';
import FaqGroups from '@/app/[locale]/faq/FaqGroups';
import PageCta from '@/components/PageCta';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('faq');
}

// FAQ.
export default async function FaqPage() {
  const t = await getTranslations('FaqHero');
  const tJoin = await getTranslations('FaqJoin');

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
        description={t('description')}
      />
      <FaqGroups />
      <PageCta
        title={{ highlight: tJoin('titleOne'), rest: tJoin('titleTwo') }}
        description={tJoin('description')}
        button={{ label: tJoin('button'), href: '/job-opportunities' }}
        secondaryButton={{ label: tJoin('secondaryButton') }}
        columns="lg:grid-cols-[664fr_520fr]"
        tone="light"
        // 24 px between all parts on tablet and phone; tablet padding
        // 80/48 (phone stays 48/24).
        overrides={{
          panel: 'md:max-lg:py-20',
          grid: 'md:gap-6',
          actions: 'md:max-lg:mt-6',
        }}
      />
    </>
  );
}
