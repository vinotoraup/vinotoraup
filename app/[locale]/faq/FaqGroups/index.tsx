import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Title from '@/components/Title';
import SectionTop from '@/components/SectionTop';
import Accordion, { AccordionItem } from '@/components/Accordion';
import {
  Reveal,
  RevealItem,
  RevealLine,
  RevealWords,
} from '@/components/Motion';
import { wordsDuration } from '@/components/Motion/timing';

// FAQ groups: one block, three topics. Each topic is laid out like the
// home FAQ (tag and title on the left, accordion on the right) without the
// View All button, and reveals on its own as it scrolls in.
const groups = [
  { key: 'positions', questions: ['types', 'skills', 'otherField'] },
  {
    key: 'applications',
    questions: ['howToApply', 'afterApplying', 'several'],
  },
  {
    key: 'working',
    questions: ['remote', 'leadership', 'environment', 'training'],
  },
] as const;

const TITLE_DELAY = 100;
const COPY_GAP = 200;

export default async function FaqGroups() {
  const t = await getTranslations('FaqGroups');

  return (
    // Topics are spaced like separate sections (120 / 96 / 80).
    <section className="mb-20 space-y-20 md:mb-24 md:space-y-24 lg:mb-30 lg:space-y-30">
      {groups.map((group) => {
        const title = [
          { text: t(`${group.key}.titleOne`), className: 'highlight' },
          { text: t(`${group.key}.titleTwo`) },
        ];
        const listDelay = TITLE_DELAY + wordsDuration(title) + COPY_GAP;

        return (
          <Reveal key={group.key} className="container">
            <RevealLine className="h-px w-full bg-prime/15 mb-8 md:mb-10 lg:mb-14" />

            {/* 424 / 760 columns on desktop; stacked below (40 / 32 px). */}
            <div className="grid gap-8 md:gap-10 lg:grid-cols-[424fr_760fr] lg:gap-20">
              {/* Desktop: the title column sticks 24 px under the fixed
                  header while the list scrolls past. */}
              <div className="flex flex-col items-start gap-5 md:gap-6 lg:sticky lg:top-[calc(var(--header-offset,106px)+24px)] lg:self-start">
                <RevealItem distance={0}>
                  <SectionTop
                    text={t(`${group.key}.sectionTop`)}
                    hasSeparator={false}
                  />
                </RevealItem>

                {/* Tablet/H2 on desktop too: 52/56 (−1), 36/40 (−0.8) on
                    phones; highlight in Tertiary text. The lg: values
                    override Title's desktop H2 size. */}
                <Title className="lg:text-[52px] lg:leading-14 lg:tracking-[-1px]">
                  <RevealWords parts={title} delay={TITLE_DELAY} />
                </Title>
              </div>

              <RevealItem delay={listDelay}>
                {/* 12 px between questions, 8 px on phones. */}
                <Accordion className="space-y-2 md:space-y-3">
                  {group.questions.map((key) => (
                    <AccordionItem
                      key={key}
                      question={t(`${group.key}.questions.${key}.question`)}
                      answer={t.rich(`${group.key}.questions.${key}.answer`, {
                        link: (chunks) => (
                          <Link
                            href="/opportunities"
                            className="inline text-prime underline underline-offset-2"
                          >
                            {chunks}
                          </Link>
                        ),
                      })}
                    />
                  ))}
                </Accordion>
              </RevealItem>
            </div>
          </Reveal>
        );
      })}
    </section>
  );
}
