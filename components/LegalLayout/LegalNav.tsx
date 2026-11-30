'use client';

import { useTranslations } from 'next-intl';
import { cn } from 'cn';
import { Link, usePathname } from '@/i18n/navigation';
import { legalMenu } from '@/data/menu';

/**
 * Links to the four policy pages as pills: 12/18 px padding, fully round,
 * Prime 15% border, Prime UI/Nav text (16/16, −0.3). The current page is
 * filled Prime with white text; the others fill White on hover (150 ms). Full-width pills stacked 8 px apart; on tablet a wrapping row, 8 px gaps.
 */
export default function LegalNav() {
  const t = useTranslations('Legal');
  const pathname = usePathname();

  return (
    <nav aria-label={t('nav')}>
      <ul className="space-y-2 md:flex md:flex-wrap md:gap-2 md:space-y-0 lg:block lg:space-y-2">
        {legalMenu.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'block rounded-full border border-prime/15 px-4.5 py-3 hover:bg-white text-base leading-4 font-normal tracking-[-0.3px] text-prime transition-colors duration-150',
                  active && 'border-prime bg-prime text-white'
                )}
              >
                {t(item.id)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
