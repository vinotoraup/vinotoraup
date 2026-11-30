import type { ReactNode } from 'react';
import { cn } from 'cn';
import { Link } from '@/i18n/navigation';
import { contactFormHref } from '@/data/contact';
import { Button } from '@/components/ui/button';
import ArrowRight16 from '@/components/Icons/ArrowRight16';
import Title from '@/components/Title';
import Description from '@/components/Description';
import {
  Magnetic,
  Reveal,
  RevealItem,
  RevealScale,
  RevealWords,
} from '@/components/Motion';

// Closing call to action used as the last block of a page (Let's Talk on
// the home page, Be Part of What We're Building on Our Mission, …):
// Secondary panel, title on the left, copy and button on the right.

// The panel scales in (0.96 → 1); then the title words rise one by one and
// the copy fades up. Hover (tap on phones) deepens the panel from
// Secondary to Prime over 600 ms; the button is magnetic (max 6 px).
const PANEL_DURATION = 700;
const TITLE_DELAY = 100;
const COPY_DELAY = 400;

type PageCtaProps = {
  /** Title split in two; the first part is highlighted (Tertialy). */
  title: { highlight: string; rest: string };
  /** One paragraph, or several (16 px apart). */
  description: ReactNode | ReactNode[];
  button: { label: ReactNode; href?: string };
  /** Optional second, outlined (transparent) button next to the first. */
  secondaryButton?: { label: ReactNode; href?: string };
  /** Desktop column split, as a Tailwind class (704 / 480 by default). */
  columns?: string;
  /** dark: Secondary panel, light text (default). light: Additional panel,
   *  Prime text, Secondary highlight, no hover tint. */
  tone?: keyof typeof tones;
  /** Spacing overrides for a block that differs from the default. */
  overrides?: { panel?: string; grid?: string; actions?: string };
};

const tones = {
  dark: {
    panel: 'bg-secondary hover:bg-prime active:bg-prime',
    title: 'text-background [&_[data-word].highlight]:text-tertiary',
    copy: 'text-background',
    outline: 'border-background text-background hover:bg-background/10',
  },
  light: {
    panel: 'bg-additional',
    title: 'text-prime [&_[data-word].highlight]:text-secondary',
    copy: 'text-prime',
    outline: 'border-prime text-prime hover:bg-prime/5',
  },
} as const;

export default function PageCta({
  title,
  description,
  button,
  secondaryButton,
  columns = 'lg:grid-cols-[704fr_480fr]',
  tone = 'dark',
  overrides = {},
}: PageCtaProps) {
  const colors = tones[tone];
  const parts = [
    { text: title.highlight, className: 'highlight' },
    { text: title.rest },
  ];

  // Last block on the page: no container and no bottom margin; the panel
  // runs almost edge to edge with 24 / 16 / 8 px at the sides.
  return (
    <Reveal className="px-2 md:px-4 lg:px-6">
      {/* Padding 80/64 desktop, 64/48 tablet, 48/24 phone. */}
      <RevealScale
        duration={PANEL_DURATION}
        className={cn(
          'rounded-3xl px-6 py-12 transition-colors duration-600 md:px-12 md:py-16 lg:px-16 lg:py-20',
          colors.panel,
          overrides.panel
        )}
      >
        {/* 704 / 480 columns on desktop, bottoms aligned; stacked below. */}
        <div
          className={cn(
            'grid items-end gap-6 md:gap-8 lg:gap-20',
            columns,
            overrides.grid
          )}
        >
          {/* Background text, highlight in Tertialy. */}
          <Title className={colors.title}>
            <RevealWords parts={parts} delay={TITLE_DELAY} />
          </Title>

          <div>
            <RevealItem delay={COPY_DELAY} className="space-y-4">
              {(Array.isArray(description) ? description : [description]).map(
                (paragraph, index) => (
                  <Description
                    key={index}
                    className={cn('text-base leading-6', colors.copy)}
                  >
                    {paragraph}
                  </Description>
                )
              )}
            </RevealItem>

            {/* 24 px above the button on desktop and phone, 32 on tablet.
                Defaults to the contact form, like the header's Request a
                Quote. */}
            {/* Buttons 12 px apart; stacked full width on phones. The
                second one is transparent with a light outline and text so
                it reads on the dark panel. */}
            <RevealItem
              delay={COPY_DELAY}
              className={cn(
                'mt-6 flex flex-col gap-3 md:max-lg:mt-8 md:flex-row md:flex-wrap',
                overrides.actions
              )}
            >
              <Magnetic className="max-md:w-full md:w-fit">
                <Button
                  size="cta"
                  render={<Link href={button.href ?? contactFormHref} />}
                >
                  {button.label}
                  <ArrowRight16 color="currentColor" />
                </Button>
              </Magnetic>
              {secondaryButton ? (
                <Magnetic className="max-md:w-full md:w-fit">
                  <Button
                    size="cta"
                    variant="secondary"
                    className={colors.outline}
                    render={
                      <Link href={secondaryButton.href ?? contactFormHref} />
                    }
                  >
                    {secondaryButton.label}
                    <ArrowRight16 color="currentColor" />
                  </Button>
                </Magnetic>
              ) : null}
            </RevealItem>
          </div>
        </div>
      </RevealScale>
    </Reveal>
  );
}
