import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getPageMetadata } from '@/i18n/metadata';
import PageHero from '@/components/PageHero';
import ServicesLines from '@/app/[locale]/services/ServicesLines';
import ServicesApproach from '@/app/[locale]/services/ServicesApproach';
import ServicesBehind from '@/app/[locale]/services/ServicesBehind';
import CtaCards from '@/components/CtaCards';
import { contactFormHref } from '@/data/contact';

export function generateMetadata(): Promise<Metadata> {
  return getPageMetadata('services');
}

// Services.
export default async function ServicesPage() {
  const t = await getTranslations('ServicesHero');
  const tPaths = await getTranslations('ServicesPaths');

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
        button={{ label: t('button'), href: '/our-mission' }}
      />
      <ServicesLines />
      <ServicesApproach />
      <ServicesBehind />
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
