import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getPageMetadata } from '@/i18n/metadata';
import PageHero from '@/components/PageHero';
import WorkWithUsCulture from '@/app/[locale]/work-with-us/WorkWithUsCulture';
import WorkWithUsDevelopment from '@/app/[locale]/work-with-us/WorkWithUsDevelopment';
import WorkWithUsPaths from '@/app/[locale]/work-with-us/WorkWithUsPaths';
import WorkWithUsJoin from '@/app/[locale]/work-with-us/WorkWithUsJoin';
import WorkWithUsNext from '@/app/[locale]/work-with-us/WorkWithUsNext';
import CtaCards from '@/components/CtaCards';
import { contactFormHref } from '@/data/contact';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('work-with-us');
}

// Work With Us.
export default async function WorkWithUsPage() {
  const t = await getTranslations('WorkWithUsHero');
  const tPaths = await getTranslations('WorkWithUsCta');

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
        button={{ label: t('button'), href: '/job-opportunities' }}
      />
      <WorkWithUsCulture />
      <WorkWithUsDevelopment />
      <WorkWithUsPaths />
      <WorkWithUsJoin />
      <WorkWithUsNext />
      <CtaCards
        cards={[
          {
            title: {
              highlight: tPaths('join.titleOne'),
              rest: tPaths('join.titleTwo'),
            },
            description: tPaths('join.description'),
            button: {
              label: tPaths('join.button'),
              href: '/job-opportunities',
            },
          },
          {
            title: {
              highlight: tPaths('partner.titleOne'),
              rest: tPaths('partner.titleTwo'),
            },
            description: tPaths('partner.description'),
            button: { label: tPaths('partner.button'), href: contactFormHref },
          },
        ]}
      />
    </>
  );
}
