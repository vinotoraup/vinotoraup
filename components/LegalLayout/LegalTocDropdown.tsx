'use client';

import { useId, useRef, useState } from 'react';
import { cn } from 'cn';
import { LegalTocLink, useLegalToc, type LegalTocItem } from './LegalToc';

const DURATION = 300;

/**
 * Tablet / phone "On this page": a White card (20 px padding, 16 px
 * corners) with the label (Body/Medium, Prime) and a plus icon, 12 px
 * apart. Tap → the section list opens below (height 300 ms ease-out, plus
 * turns into minus). Tapping a section closes the list and scrolls to it
 * (600 ms, below the header).
 */
export default function LegalTocDropdown({
  label,
  items,
}: {
  label: string;
  items: LegalTocItem[];
}) {
  const [open, setOpen] = useState(false);
  const { activeId, goTo } = useLegalToc(items);
  const panel = useRef<HTMLDivElement>(null);
  const panelId = useId();

  return (
    <div className="rounded-2xl bg-white p-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full cursor-pointer items-center justify-between gap-3 text-left text-base leading-6 font-medium text-prime"
      >
        {label}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="4" y="11.2" width="16" height="1.6" fill="#003544" />
          {/* Vertical bar folds away when open: plus → minus. */}
          <rect
            x="11.2"
            y="4"
            width="1.6"
            height="16"
            fill="#003544"
            style={{ transitionDuration: `${DURATION}ms` }}
            className={cn(
              'origin-center transition-transform ease-out [transform-box:fill-box] motion-reduce:transition-none',
              open ? 'scale-y-0' : 'scale-y-100'
            )}
          />
        </svg>
      </button>

      {/* Height animates via grid rows (0fr → 1fr). */}
      <div
        id={panelId}
        ref={panel}
        style={{ transitionDuration: `${DURATION}ms` }}
        className={cn(
          'grid transition-[grid-template-rows] ease-out motion-reduce:transition-none',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        {/* `inert` keeps the links out of the tab order while closed. */}
        <div className="overflow-hidden" inert={!open}>
          <ul className="pt-4">
            {items.map(({ id, label: itemLabel }, index) => (
              <li key={id}>
                <LegalTocLink
                  id={id}
                  number={index + 1}
                  label={itemLabel}
                  active={id === activeId}
                  onClick={(event) => {
                    // The list collapses while the page scrolls, so the
                    // target moves up by its height.
                    const shift = panel.current?.offsetHeight ?? 0;
                    setOpen(false);
                    if (goTo(id, shift)) event.preventDefault();
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
