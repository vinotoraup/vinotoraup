import type { ReactNode } from 'react';
import Title from '@/components/Title';

/** A paragraph, a subheading or a bulleted list (text may include links). */
export type LegalBlock =
  { paragraph: ReactNode } | { heading: ReactNode } | { list: ReactNode[] };

type LegalSectionProps = {
  /** Anchor for the "On this page" links. */
  id: string;
  number: number;
  title: string;
  blocks: LegalBlock[];
};

/**
 * One numbered section of a policy page: H4 title (number in Secondary,
 * text in Prime), then Body/Regular paragraphs and lists (16/24, Prime)
 * and H5 subheadings (e.g. "3.1 …");
 * 16 px between all of them. List items: 6 px Prime square, 12 px from the
 * text, centred on the first line; items 10 px apart.
 */
export default function LegalSection({
  id,
  number,
  title,
  blocks,
}: LegalSectionProps) {
  return (
    <section
      id={id}
      // Land below the fixed header when jumped to by hash.
      className="scroll-mt-[calc(var(--header-offset,106px)+32px)] space-y-4"
    >
      <Title as="h2" size="h4" className="[&_span]:text-secondary">
        <span>{number}.</span> {title}
      </Title>

      {blocks.map((block, index) =>
        'heading' in block ? (
          // H5: 20/28 medium (18/26 on phones), Prime.
          <h3
            key={index}
            className="text-lg leading-6.5 font-medium text-prime md:text-xl md:leading-7"
          >
            {block.heading}
          </h3>
        ) : 'paragraph' in block ? (
          <p key={index} className="text-base leading-6 text-prime">
            {block.paragraph}
          </p>
        ) : (
          <ul key={index} className="space-y-2.5">
            {block.list.map((item, itemIndex) => (
              // Square via ::before: 6 px, 9 px from the top (centred on
              // the first line); text 12 px after it.
              <li
                key={itemIndex}
                className="relative pl-4.5 text-base leading-6 text-prime before:absolute before:top-2.25 before:left-0 before:size-1.5 before:bg-prime"
              >
                {item}
              </li>
            ))}
          </ul>
        )
      )}
    </section>
  );
}
