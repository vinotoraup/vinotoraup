import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import LegalSection, { type LegalBlock } from './LegalSection';
import type { LegalTocItem } from './LegalToc';

const linkClass = 'inline underline underline-offset-4';

const pageLink = (href: string) =>
  function PageLink(chunks: ReactNode) {
    return (
      <Link href={href} className={linkClass}>
        {chunks}
      </Link>
    );
  };

// Rich tags available in section text.
const tags = {
  opportunities: pageLink('/job-opportunities'),
  workWithUs: pageLink('/work-with-us'),
  quote: pageLink('/request-a-quote'),
  privacy: pageLink('/privacy-notice'),
  refund: pageLink('/refund-policy'),
  cookies: pageLink('/cookie-notice'),
  terms: pageLink('/terms-of-service'),
  /** External / absolute link; the text is the URL. */
  url: (chunks: ReactNode) => (
    <a href={String(chunks)} className={linkClass}>
      {chunks}
    </a>
  ),
  /** The site's address as text, linking to its home page. */
  site: (chunks: ReactNode) => (
    <a href="https://vinotoraup.com" className={linkClass}>
      {chunks}
    </a>
  ),
  /** Medium weight, e.g. a "Website:" label. */
  b: (chunks: ReactNode) => <span className="font-medium">{chunks}</span>,
};

/**
 * The numbered sections of a policy page, from <namespace>.sections.<id>:
 * strings are paragraphs, { heading } a subheading, { list } a bulleted
 * list. Sections without text
 * yet are skipped. Titles and numbers come from the "On this page" items.
 */
export default async function LegalSections({
  namespace,
  toc,
}: {
  namespace: string;
  toc: LegalTocItem[];
}) {
  const t = await getTranslations(namespace);

  const blocks = (id: string): LegalBlock[] =>
    (
      t.raw(`sections.${id}`) as (
        string | { heading: string } | { list: string[] }
      )[]
    ).map((block, index) =>
      typeof block === 'string'
        ? { paragraph: t.rich(`sections.${id}.${index}`, tags) }
        : 'heading' in block
          ? { heading: t.rich(`sections.${id}.${index}.heading`, tags) }
          : {
              list: block.list.map((_, item) =>
                t.rich(`sections.${id}.${index}.list.${item}`, tags)
              ),
            }
    );

  return toc.map(({ id, label }, index) =>
    t.has(`sections.${id}`) ? (
      <LegalSection
        key={id}
        id={id}
        number={index + 1}
        title={label}
        blocks={blocks(id)}
      />
    ) : null
  );
}
