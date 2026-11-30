import { getTranslations } from 'next-intl/server';
import { cn } from 'cn';
import { Link } from '@/i18n/navigation';
import Title from '@/components/Title';
import Description from '@/components/Description';
import SectionTop from '@/components/SectionTop';
import {
  Reveal,
  RevealItem,
  RevealLine,
  RevealWords,
} from '@/components/Motion';

// How to Apply. Duplicated from the home "We Contribute" block ("Turning
// Ambition Into Real-World Experience"): head is just the tag and title
// (no description, no grid), then the step rows. No subtitle, no button.

// Standard reveal: divider draws → tag fades → title words rise one by one.
const TITLE_DELAY = 100;

// Step rows slide in from the left one after another, as the journey rows:
// 40 px (16 px on phones), 120 ms apart.
const STEP_DELAY = 100;
const STEP_STAGGER = 120;
const STEP_SLIDE = { mobile: 16, tabletUp: 40 };
// Hover (tap on phones): Tertialy → Prime, text turns light.
const inverts =
  'transition-colors duration-300 ease-in-out group-hover/row:text-background group-active/row:text-background';

const steps = ['choose', 'details', 'submit'];

export default async function OpportunitiesApply() {
  const t = await getTranslations('OpportunitiesApply');

  const title = [
    { text: t('titleOne'), className: 'highlight' },
    { text: t('titleTwo') },
  ];

  return (
    <Reveal className="mb-20 md:mb-24 lg:mb-30">
      <div className="container">
        <RevealLine className="h-px w-full bg-prime/15 mb-8 md:mb-10 lg:mb-14" />

        <div className="mb-8 md:mb-10 lg:mb-14">
          <RevealItem distance={0} className="mb-5 md:mb-6">
            <SectionTop text={t('sectionTop')} hasSeparator={false} />
          </RevealItem>

          <Title>
            <RevealWords parts={title} delay={TITLE_DELAY} />
          </Title>
        </div>

        {/* Rows reveal on their own, further down; 8 px apart. */}
        <Reveal className="space-y-2">
          {steps.map((key, index) => (
            <RevealItem
              key={key}
              delay={STEP_DELAY + index * STEP_STAGGER}
              from="left"
              distance={STEP_SLIDE}
              className="group/row grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-10 rounded-2xl bg-tertiary p-6 md:px-7 md:py-8 lg:px-10 transition-colors duration-300 ease-in-out hover:bg-prime active:bg-prime"
            >
              <div>
                <span
                  className={cn(
                    'mb-4 block font-mono text-sm leading-3.5 tracking-[-0.28px] text-prime',
                    inverts
                  )}
                >
                  {String(index + 1).padStart(2, '0')} /
                </span>
                <Title as="h3" className={inverts}>
                  {t(`steps.${key}.title`)}
                </Title>
              </div>

              <Description className={cn('text-base leading-6', inverts)}>
                {t.rich(`steps.${key}.description`, {
                  // "Apply for This Role": medium weight, links to Request a
                  // Quote; underlined, in the row's text colour.
                  strong: (chunks) => (
                    <Link
                      href="/request-a-quote"
                      className="inline font-medium underline underline-offset-4"
                    >
                      {chunks}
                    </Link>
                  ),
                })}
              </Description>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </Reveal>
  );
}
