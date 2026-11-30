import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getPageMetadata } from '@/i18n/metadata';
import PageHero from '@/components/PageHero';
import OpportunitiesOpenings from '@/app/[locale]/job-opportunities/OpportunitiesOpenings';
import OpportunitiesFit from '@/app/[locale]/job-opportunities/OpportunitiesFit';
import OpportunitiesApply from '@/app/[locale]/job-opportunities/OpportunitiesApply';
import PageCta from '@/components/PageCta';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('opportunities');
}

// Job Opportunities.
export default async function OpportunitiesPage() {
  const t = await getTranslations('OpportunitiesHero');
  const tMore = await getTranslations('OpportunitiesMore');

  return (
    <>
      <PageHero
        title={
          <>
            {t('titleStart')}{' '}
            <span className="inline-block">{t('titleHighlight')}</span>
          </>
        }
        description={t('description')}
        button={{ label: t('button'), href: '/work-with-us' }}
      />
      <OpportunitiesOpenings />
      <OpportunitiesFit />
      <OpportunitiesApply />
      <PageCta
        title={{ highlight: tMore('titleOne'), rest: tMore('titleTwo') }}
        description={tMore('description')}
        button={{ label: tMore('button'), href: '/work-with-us' }}
      />
    </>
  );
}
