import { getTranslations } from 'next-intl/server';
import Title from '@/components/Title';
import Description from '@/components/Description';
import SectionTop from '@/components/SectionTop';
import Accordion from '@/components/Accordion';
import {
  Reveal,
  RevealItem,
  RevealLine,
  RevealWords,
} from '@/components/Motion';
import { wordsDuration } from '@/components/Motion/timing';
import { roleAnchors, type RoleKey } from '@/data/jobRoles';
import JobRole from './JobRole';

// Current Openings: the usual head, then the openings as an accordion
// (one open at a time).

// Standard reveal: divider draws → tag fades → title words rise one by
// one → copy fades up.
const TITLE_DELAY = 100;
const COPY_GAP = 200;

// Order of the openings; anchors in data/jobRoles.

const roles = (Object.keys(roleAnchors) as RoleKey[]).map((key) => ({
  key,
  anchor: roleAnchors[key],
}));

export default async function OpportunitiesOpenings() {
  const t = await getTranslations('OpportunitiesOpenings');

  const title = [
    { text: t('titleOne'), className: 'highlight' },
    { text: t('titleTwo') },
  ];
  const copyDelay = TITLE_DELAY + wordsDuration(title) + COPY_GAP;

  return (
    <Reveal className="mb-20 md:mb-24 lg:mb-30">
      <div className="container">
        <RevealLine className="h-px w-full bg-prime/15 mb-8 md:mb-10 lg:mb-14" />

        {/* 704 / 480 columns on desktop, bottoms aligned; stacked below. */}
        <div className="grid items-end gap-6 lg:grid-cols-[704fr_480fr] lg:gap-20 mb-8 md:mb-10 lg:mb-14">
          <div>
            <RevealItem distance={0} className="mb-5 md:mb-6">
              <SectionTop text={t('sectionTop')} hasSeparator={false} />
            </RevealItem>

            <Title>
              <RevealWords parts={title} delay={TITLE_DELAY} />
            </Title>
          </div>

          <RevealItem delay={copyDelay}>
            <Description className="text-base leading-6">
              {t('description')}
            </Description>
          </RevealItem>
        </div>

        <RevealItem delay={copyDelay}>
          <Accordion>
            {roles.map(({ key, anchor }, index) => (
              <JobRole
                key={key}
                anchor={anchor}
                number={String(index + 1).padStart(2, '0')}
                area={t(`roles.${key}.area`)}
                title={t(`roles.${key}.title`)}
                summary={t(`roles.${key}.summary`)}
                details={t(`roles.${key}.details`)}
                lists={[
                  {
                    title: t('responsibilitiesTitle'),
                    items: t.raw(`roles.${key}.responsibilities`) as string[],
                  },
                  {
                    title: t('candidateTitle'),
                    items: t.raw(`roles.${key}.candidate`) as string[],
                  },
                ]}
                applyLabel={t('apply')}
              />
            ))}
          </Accordion>
        </RevealItem>
      </div>
    </Reveal>
  );
}
