import { cn } from 'cn';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import ArrowRight16 from '@/components/Icons/ArrowRight16';
import Title from '@/components/Title';
import Description from '@/components/Description';
import { Reveal, RevealScale } from '@/components/Motion';

type CtaCard = {
  /** Title split in two; the first part is highlighted. */
  title: { highlight: string; rest: string };
  description: string;
  button: { label: string; href: string };
};

type CtaCardsProps = {
  /** Two cards: the first is light (Additional), the second dark (Secondary). */
  cards: [CtaCard, CtaCard];
};

// Card looks, in order: Additional with a Secondary highlight, then
// Secondary with a Tertialy highlight.
const looks = [
  {
    className: 'bg-additional',
    textClassName: 'text-prime',
    highlightClassName: '[&_span]:text-secondary',
  },
  {
    className: 'bg-secondary',
    textClassName: 'text-background',
    highlightClassName: '[&_span]:text-tertiary',
  },
] as const;

// Cards scale in (0.96 → 1) with a fade, 500 ms each, 100 ms apart.
const CARD_DELAY = 100;
const CARD_STAGGER = 100;
const CARD_DURATION = 500;

/**
 * Two closing call-to-action cards side by side (Services, Work With Us).
 * Last block on a page, so no bottom margin.
 */
export default function CtaCards({ cards }: CtaCardsProps) {
  return (
    <Reveal>
      <div className="container">
        {/* Two columns on desktop (24 px apart), one below (12 px). Each
            card spans 3 rows via subgrid (title, copy, button), 25 px
            apart, so the two cards line up. */}
        <div className="grid gap-x-6 gap-y-3 lg:grid-cols-2 lg:gap-y-6">
          {cards.map((card, index) => {
            const look = looks[index];

            return (
              <RevealScale
                key={index}
                delay={CARD_DELAY + index * CARD_STAGGER}
                duration={CARD_DURATION}
                className={cn(
                  // Padding 40, 32/24 on phones; 24 px corners.
                  'row-span-3 grid grid-rows-subgrid items-start gap-6.25 rounded-3xl px-6 py-8 md:p-10',
                  look.className
                )}
              >
                {/* 40/44 desktop, 52/56 tablet, 36/40 phone. */}
                <Title
                  as="h3"
                  className={cn(
                    'text-4xl leading-10 tracking-[-0.8px] md:text-[52px] md:leading-14 md:tracking-[-1px] lg:text-[40px] lg:leading-11 lg:tracking-[-0.8px]',
                    look.textClassName,
                    look.highlightClassName
                  )}
                >
                  <span>{card.title.highlight}</span> {card.title.rest}
                </Title>

                <Description
                  className={cn('text-base leading-6', look.textClassName)}
                >
                  {card.description}
                </Description>

                <div>
                  <Button size="cta" render={<Link href={card.button.href} />}>
                    {card.button.label}
                    <ArrowRight16 color="currentColor" />
                  </Button>
                </div>
              </RevealScale>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
