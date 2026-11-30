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
import Diamond from '@/components/Diamond';

// Find Your Fit. Duplicated from the home About block ("Talent, Progress,
// and Possibilities"): a lead paragraph in Body L Secondary, then one in
// Body/Regular; no button. The diamond illustration draws with scroll.

// Scroll reveal, played once when 20% of the section is in view:
// divider draws → tag fades → title words rise one by one → copy fades up.
const TITLE_DELAY = 100;
const COPY_GAP = 200;

export default async function OpportunitiesFit() {
  const t = await getTranslations('OpportunitiesFit');

  const title = [
    { text: t('titleOne'), className: 'highlight' },
    { text: t('titleTwo') },
  ];
  const copyDelay = TITLE_DELAY + wordsDuration(title) + COPY_GAP;

  return (
    <Reveal className="mb-20 md:mb-24 lg:mb-30">
      <div className="container">
        <RevealLine className="h-px w-full bg-prime/15 mb-8 md:mb-10 lg:mb-14" />

        {/* Stacked on phones, icon beside the text from tablet up. */}
        <div className="grid items-start gap-8 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_0.675653fr] lg:gap-10">
          {/* The diamond draws with scroll (finished drawing on phones). */}
          <Diamond className="block size-20 md:size-24 lg:size-28.5" />

          <div className="flex flex-col items-start gap-6">
            <RevealItem distance={0}>
              <SectionTop text={t('sectionTop')} hasSeparator={false} />
            </RevealItem>

            <Title>
              <RevealWords parts={title} delay={TITLE_DELAY} />
            </Title>

            {/* Lead: Body L in Secondary, 24/110% desktop, 18/120% below. */}
            <RevealItem delay={copyDelay}>
              <Description className="text-lg leading-[120%] tracking-[-0.2px] text-secondary lg:text-2xl lg:leading-[110%] lg:tracking-[-0.5px]">
                {t('lead')}
              </Description>
            </RevealItem>
            <RevealItem delay={copyDelay}>
              <Description className="text-base leading-6">
                {t('description')}
              </Description>
            </RevealItem>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
