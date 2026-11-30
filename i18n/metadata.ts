import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export type MetaPage =
  | 'home'
  | 'our-mission'
  | 'services'
  | 'testimonials'
  | 'opportunities'
  | 'faq'
  | 'work-with-us'
  | 'request-a-quote'
  | 'use-cases'
  | 'handoff'
  | 'people'
  | 'lets-talk'
  | 'terms-of-service'
  | 'privacy-notice'
  | 'cookie-notice'
  | 'refund-policy';

export async function getPageMetadata(page: MetaPage): Promise<Metadata> {
  const t = await getTranslations(`Meta.${page}`);

  return {
    title: t('title'),
    description: t('description'),
  };
}
