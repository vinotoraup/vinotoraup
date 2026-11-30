import { getTranslations } from 'next-intl/server';
import Title from '@/components/Title';
import Description from '@/components/Description';
import SectionTop from '@/components/SectionTop';
import {
  Reveal,
  RevealItem,
  RevealLine,
  RevealWords,
} from '@/components/Motion';
import { wordsDuration } from '@/components/Motion/timing';
import QuoteFormFields from './QuoteFormFields';

// Tell Us What You Need: intro on the left, the quote form on the right.

// Standard reveal: divider draws → tag fades → title words rise one by
// one → copy fades up.
const TITLE_DELAY = 100;
// Rise: 16 px on desktop and phones, 12 px on tablet (−25%).
const RISE = { mobile: 16, tabletUp: 16, tablet: 12 };
const COPY_GAP = 200;

export default async function QuoteForm() {
  const t = await getTranslations('QuoteForm');

  const title = [
    { text: t('titleOne'), className: 'highlight' },
    { text: t('titleTwo') },
  ];
  const copyDelay = TITLE_DELAY + wordsDuration(title) + COPY_GAP;

  return (
    <Reveal>
      <div className="container">
        <RevealLine className="h-px w-full bg-prime/15 mb-8 md:mb-10 lg:mb-14" />

        {/* 424 / 760 columns on desktop (80 px apart); stacked below (40 / 32). */}
        <div className="grid gap-8 md:gap-10 lg:grid-cols-[424fr_760fr] lg:gap-20">
          <div className="space-y-5 md:space-y-6">
            <RevealItem distance={0}>
              <SectionTop text={t('sectionTop')} hasSeparator={false} />
            </RevealItem>

            {/* 52/56 (−1) on desktop and tablet, 36/40 (−0.8) on phones;
                the lg: values override Title's desktop H2 size. */}
            <Title className="lg:text-[52px] lg:leading-14 lg:tracking-[-1px]">
              <RevealWords parts={title} delay={TITLE_DELAY} distance={RISE} />
            </Title>

            <RevealItem delay={copyDelay} distance={RISE}>
              <Description className="text-base leading-6">
                {t('description')}
              </Description>
            </RevealItem>
          </div>

          <RevealItem delay={copyDelay} distance={RISE}>
            <QuoteFormFields />
          </RevealItem>
        </div>
      </div>
    </Reveal>
  );
}
