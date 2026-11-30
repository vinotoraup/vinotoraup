'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { cn } from 'cn';
import { Button } from '@/components/ui/button';
import ApplyDialog from '@/components/ApplyDialog';
import ArrowRight16 from '@/components/Icons/ArrowRight16';
import Title from '@/components/Title';
import Description from '@/components/Description';
import SectionTop from '@/components/SectionTop';
import {
  AccordionPanel,
  AccordionToggleIcon,
  useAccordionItem,
} from '@/components/Accordion';

type JobRoleProps = {
  /** Anchor id: /job-opportunities#<anchor> opens this card and scrolls to it. */
  anchor: string;
  number: string;
  area: string;
  title: string;
  summary: ReactNode;
  details: ReactNode;
  /** Titled bullet lists under the details, e.g. Key Responsibilities. */
  lists: { title: string; items: string[] }[];
  applyLabel: string;
};

// Expanding takes 400 ms; the details, Key Responsibilities and Ideal
// Candidate then fade in 60 ms apart.
const OPEN_MS = 400;
const PART_STAGGER = 60;
const PART_DELAY = 100;

/** Fade-in class and delay for the n-th part of the open state. */
function part(open: boolean, index: number) {
  return {
    className: cn(
      'transition-opacity duration-200',
      open ? 'opacity-100' : 'opacity-0'
    ),
    style: {
      transitionDelay: open ? `${PART_DELAY + index * PART_STAGGER}ms` : '0ms',
    },
  };
}

// Body L 18/120% (−0.2) from tablet up, 16/24 on phones.
const copy =
  'text-base leading-6 tracking-[-0.2px] text-prime md:text-lg md:leading-[120%]';

/**
 * One opening in the Current Openings accordion. Top: number and area tag;
 * then the role title with the summary under it and, on the right, the
 * Apply button and the toggle. Opening the row reveals more details.
 */
export default function JobRole({
  anchor,
  number,
  area,
  title,
  summary,
  details,
  lists,
  applyLabel,
}: JobRoleProps) {
  const { open, toggle, show, buttonId, panelId } = useAccordionItem();
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Once expanded, bring the card into view below the fixed header (always
  // when `force`, otherwise only if it sticks out of the viewport).
  const scrollIntoViewSoon = (force = false) => {
    window.setTimeout(
      () => {
        const card = cardRef.current;
        if (!card) return;

        const headerBottom =
          parseFloat(
            getComputedStyle(document.documentElement).getPropertyValue(
              '--header-offset'
            )
          ) || 0;
        const rect = card.getBoundingClientRect();
        const offTop = rect.top < headerBottom;
        const offBottom = rect.bottom > window.innerHeight;
        if (!force && !offTop && !offBottom) return;

        window.scrollTo({
          top: window.scrollY + rect.top - headerBottom - 16,
          behavior: reduceMotion ? 'auto' : 'smooth',
        });
      },
      reduceMotion ? 0 : OPEN_MS
    );
  };

  const onToggle = () => {
    const opening = !open;
    toggle();
    if (opening) scrollIntoViewSoon();
  };

  // Arriving at /job-opportunities#<anchor> (e.g. from a home page role card):
  // open this card and scroll to it. Runs once, on arrival.
  useEffect(() => {
    if (window.location.hash !== `#${anchor}`) return;
    show();
    scrollIntoViewSoon(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    // Always White. Padding 48 desktop, 36/32 tablet, 28/24 phone.
    // A flex column so that, on phones, the Apply button can sit under the
    // summary while closed and move to the very end once opened (order).
    <div
      ref={cardRef}
      id={anchor}
      // Fallback offset for the browser's own jump to the anchor.
      className="scroll-mt-[calc(var(--header-offset,106px)+16px)] flex flex-col rounded-2xl border border-prime/15 bg-white px-6 py-7 md:px-8 md:py-9 lg:p-12"
    >
      {/* Top row, 16 px apart: number and area tag on the left; Apply and
          the toggle on the right (two equal columns). On phones only the
          toggle stays up here, next to the tag. */}
      <div className="mb-6 grid grid-cols-[1fr_auto] items-center gap-4 md:mb-5 md:grid-cols-2">
        {/* Number and area tag, 16 px apart. */}
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm leading-3.5 tracking-[-0.28px] text-prime">
            {number} /
          </span>
          <SectionTop text={area} variant="muted" hasSeparator={false} />
        </div>

        <div className="flex items-center gap-3 md:justify-self-end">
          {/* Opens the application dialog for this role. */}
          <ApplyDialog
            role={title}
            trigger={
              <Button type="button" size="cta" className="max-md:hidden">
                {applyLabel}
                <ArrowRight16 color="currentColor" />
              </Button>
            }
          />

          <button
            id={buttonId}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={title}
            onClick={onToggle}
            className="cursor-pointer"
          >
            {/* 44 × 44, 10 px padding, Background tile when closed. */}
            <AccordionToggleIcon
              open={open}
              className="size-11 p-2.5"
              closedClassName="bg-background"
            />
          </button>
        </div>
      </div>

      {/* Title, then the summary (max 820 px), below the top row (20 px,
          16 on phones). H3: 40/44 (−0.8), 24/28 (−0.2) on phones; 20 px
          above the summary, 16 on phones. */}
      <Title as="h3" className="order-1 mb-6 md:mb-5">
        {title}
      </Title>
      <Description className={cn(copy, 'order-2 max-w-205')}>
        {summary}
      </Description>

      {/* Phones only: Apply under the summary (20 px) while closed, at the
          very end (24 px below the lists) once opened. Full width. */}
      <div className={cn('md:hidden', open ? 'order-5 mt-6' : 'order-3 mt-5')}>
        <ApplyDialog
          role={title}
          trigger={
            <Button type="button" size="cta">
              {applyLabel}
              <ArrowRight16 color="currentColor" />
            </Button>
          }
        />
      </div>

      {/* Open state: details 12 px below the summary; then a Prime 15%
          divider with 32 px above and below (24 on phones); then the lists in two
          columns from tablet up (64 / 32 px apart), stacked on phones
          (24 px). */}
      <div className="order-4">
        <AccordionPanel
          open={open}
          id={panelId}
          labelledBy={buttonId}
          className="pt-3"
          duration={OPEN_MS}
          fadeContent={false}
        >
          <div {...part(open, 0)}>
            <Description className={cn(copy, 'max-w-205')}>
              {details}
            </Description>
          </div>

          <div aria-hidden className="my-6 h-px bg-prime/15 md:my-8" />

          <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8 lg:gap-16">
            {lists.map((list, index) => (
              <div key={list.title} {...part(open, index + 1)}>
                {/* Body/Medium in Secondary, 12 px above the list. */}
                <h4 className="mb-3 text-base leading-6 font-medium text-secondary">
                  {list.title}
                </h4>
                {/* Body/Regular items, 12 px apart; 6 px Secondary square as
                  the bullet, 12 px from the text, on the first line. */}
                <ul className="space-y-3">
                  {list.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-base leading-6 text-prime"
                    >
                      <span
                        aria-hidden
                        className="mt-[9px] size-1.5 shrink-0 rounded-[1px] bg-secondary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </AccordionPanel>
      </div>
    </div>
  );
}
