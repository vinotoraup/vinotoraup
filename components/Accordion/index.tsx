'use client';

import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from 'react';
import { cn } from 'cn';

type AccordionContextValue = {
  openId: string | null;
  toggle: (id: string) => void;
  /** Opens the row (no-op if it already is). */
  show: (id: string) => void;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

/**
 * Open state for one accordion row. Inside <Accordion> only one row is
 * open at a time; on its own a row keeps its own state.
 */
export function useAccordionItem() {
  const context = useContext(AccordionContext);
  const id = useId();
  const [ownOpen, setOwnOpen] = useState(false);

  const open = context ? context.openId === id : ownOpen;
  const toggle = () =>
    context ? context.toggle(id) : setOwnOpen((value) => !value);
  const show = () => (context ? context.show(id) : setOwnOpen(true));

  return {
    open,
    toggle,
    show,
    buttonId: `${id}-button`,
    panelId: `${id}-panel`,
  };
}

/**
 * The toggle tile (40 px, 8 px padding by default): plus when closed
 * (White tile unless `closedClassName` says otherwise), minus on Prime when
 * open; the icon turns 180° while the vertical bar folds away (350 ms).
 */
export function AccordionToggleIcon({
  open,
  className,
  closedClassName = 'bg-white',
}: {
  open: boolean;
  /** Size / padding overrides, e.g. 'size-11 p-2.5'. */
  className?: string;
  /** Tile colour when closed. */
  closedClassName?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-10 shrink-0 items-center justify-center rounded-xl p-2 transition-colors duration-350 ease-in-out',
        className,
        open ? 'bg-prime' : closedClassName
      )}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className={cn(
          'transition-[rotate] duration-350 ease-in-out motion-reduce:transition-none',
          open ? 'rotate-180' : 'rotate-0'
        )}
      >
        <rect
          x="4"
          y="11.2"
          width="16"
          height="1.6"
          className={cn(
            'transition-colors duration-350',
            open ? 'fill-background' : 'fill-prime'
          )}
        />
        <rect
          x="11.2"
          y="4"
          width="1.6"
          height="16"
          className={cn(
            'origin-center fill-prime transition-transform duration-350 ease-in-out [transform-box:fill-box] motion-reduce:transition-none',
            open ? 'scale-y-0' : 'scale-y-100'
          )}
        />
      </svg>
    </span>
  );
}

type AccordionPanelProps = {
  open: boolean;
  id: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
  /** Height animation, in ms (350 by default). */
  duration?: number;
  /** Fade the whole content in (default). Turn off to fade parts yourself. */
  fadeContent?: boolean;
};

/**
 * The collapsible part of a row. Height grows over 350 ms ease-in-out
 * (grid-template-rows 0fr → 1fr, so no measuring); the content fades in
 * over 200 ms after a 100 ms delay. Reduced motion keeps only the fade.
 */
export function AccordionPanel({
  open,
  id,
  labelledBy,
  children,
  className,
  duration = 350,
  fadeContent = true,
}: AccordionPanelProps) {
  return (
    <div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      style={{ transitionDuration: `${duration}ms` }}
      className={cn(
        'grid transition-[grid-template-rows] ease-in-out motion-reduce:transition-none',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      )}
    >
      {/* `inert` keeps links in a closed panel out of the tab order. */}
      <div className="overflow-hidden" inert={!open}>
        <div
          className={cn(
            fadeContent && 'transition-opacity duration-200',
            fadeContent && (open ? 'opacity-100 delay-100' : 'opacity-0'),
            className
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

type AccordionItemProps = {
  question: ReactNode;
  answer: ReactNode;
};

/**
 * One FAQ row. Closed: Background fill, plus icon on a white tile.
 * Open: White fill, minus icon on a Prime tile, answer 16 px below the
 * question.
 */
export function AccordionItem({ question, answer }: AccordionItemProps) {
  const { open, toggle, buttonId, panelId } = useAccordionItem();

  return (
    <div
      className={cn(
        'rounded-2xl border border-prime/15 p-5 md:px-8 md:py-7 transition-colors duration-350 ease-in-out',
        open ? 'bg-white' : 'bg-background'
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
          className="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
        >
          {/* Body L: 18/120% on phones, 24/110% from tablet up. */}
          <span className="text-lg leading-[120%] tracking-[-0.2px] text-prime md:text-2xl md:leading-[110%] md:tracking-[-0.5px]">
            {question}
          </span>

          <AccordionToggleIcon open={open} />
        </button>
      </h3>

      <AccordionPanel
        open={open}
        id={panelId}
        labelledBy={buttonId}
        className="pt-4 text-base leading-6 text-neutral"
      >
        {answer}
      </AccordionPanel>
    </div>
  );
}

type AccordionProps = {
  children: ReactNode;
  className?: string;
};

/** Stack of accordion rows; opening one closes the others. */
export default function Accordion({ children, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <AccordionContext.Provider
      value={{
        openId,
        toggle: (id) => setOpenId((current) => (current === id ? null : id)),
        show: (id) => setOpenId(id),
      }}
    >
      <div className={cn('space-y-2', className)}>{children}</div>
    </AccordionContext.Provider>
  );
}
