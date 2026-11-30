import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import SectionTop from '@/components/SectionTop';
import LegalNav from './LegalNav';
import LegalToc, { type LegalTocItem } from './LegalToc';
import LegalTocDropdown from './LegalTocDropdown';

/**
 * Body of a policy page: divider, then the Legal tag and the links to the
 * four policies and the "On this page" section links on the left, the
 * page's text on the right.
 * Desktop: 340 / 760 columns pushed to the edges; tablet and phones:
 * stacked, 40 / 32 px apart.
 */
export default async function LegalLayout({
  toc,
  children,
}: {
  /** Sections of the page, for the "On this page" links. */
  toc: LegalTocItem[];
  children: ReactNode;
}) {
  const t = await getTranslations('Legal');

  return (
    <section>
      <div className="container">
        <div className="h-px w-full bg-prime/15 mb-8 md:mb-10 lg:mb-14" />

        <div className="grid gap-8 md:gap-10 lg:grid-cols-[minmax(0,340px)_minmax(0,760px)] lg:justify-between">
          {/* Tag, policy links and what follows: 24 px apart on desktop,
              16 on tablet, 20 on phones.
              Desktop: the sidebar sticks 32 px below the header while the
              text scrolls. It never grows taller than the viewport (32 px
              clear at the bottom); the section list scrolls inside it. */}
          <div className="space-y-5 md:space-y-4 lg:space-y-6 lg:sticky lg:top-[calc(var(--header-offset,106px)+32px)] lg:flex lg:max-h-[calc(100dvh-var(--header-offset,106px)-64px)] lg:flex-col lg:self-start">
            <SectionTop text={t('tag')} hasSeparator={false} />

            <LegalNav />

            {/* Tablet and phones: the section list as a dropdown. Last
                visible item there, so no space-y margin below it (the grid
                gap follows); the hidden desktop list comes after it. */}
            <div className="mb-0 lg:hidden">
              <LegalTocDropdown label={t('onThisPage')} items={toc} />
            </div>

            {/* Desktop only (tablet and phones get the dropdown above).
                32 px down to a divider, 32 px to the label, 32 px to the
                section links; space-y gives 24, topped up to 32. */}
            <div className="hidden lg:flex lg:min-h-0 lg:flex-col lg:pt-2">
              <div className="mb-8 h-px w-full shrink-0 bg-prime/15" />
              <p className="mb-8 shrink-0 text-xs leading-4 font-medium text-tertiary-text">
                {t('onThisPage')}
              </p>
              <LegalToc items={toc} />
            </div>
          </div>

          {/* Each direct child is a block: Prime 15% dividers between
              them, 40 px on each side (32 on phones). */}
          <div className="divide-y divide-prime/15 *:py-8 md:*:py-10 *:first:pt-0 *:last:pb-0">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
