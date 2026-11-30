'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { cn } from 'cn';

export type LegalTocItem = { id: string; label: string };

// A section counts as current once its top passes this far down the
// viewport (below the fixed header).
const ACTIVE_LINE = 0.3;
// Click → scroll: 600 ms, landing the section 32 px below the header (in
// line with the sticky sidebar).
const SCROLL_DURATION = 600;
const SCROLL_GAP = 32;

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

/**
 * Scroll spy and animated scrolling shared by the desktop list and the
 * tablet / phone dropdown.
 */
export function useLegalToc(items: LegalTocItem[]) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const frame = useRef(0);

  // Scroll spy: the last section whose top has passed the active line;
  // the last one once the page is scrolled to the bottom.
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * ACTIVE_LINE;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = items[0]?.id;
      for (const { id } of items) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      if (atBottom) current = items[items.length - 1]?.id;
      setActiveId(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  // Stop an animated scroll when the visitor takes over, or on unmount.
  useEffect(() => {
    const stop = () => cancelAnimationFrame(frame.current);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);
    return () => {
      stop();
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop);
    };
  }, []);

  /**
   * Scrolls to a section. `shift`: px the content above it is about to
   * lose (e.g. a list collapsing), so the scroll lands where the section
   * ends up.
   */
  const goTo = (id: string, shift = 0) => {
    const element = document.getElementById(id);
    if (!element) return false;
    history.replaceState(null, '', `#${id}`);

    const header =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          '--header-offset'
        )
      ) || 106;
    const from = window.scrollY;
    const to = Math.min(
      element.getBoundingClientRect().top + from - header - SCROLL_GAP - shift,
      document.documentElement.scrollHeight - window.innerHeight
    );

    cancelAnimationFrame(frame.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: to, behavior: 'instant' });
      return true;
    }
    // Timed from the first frame.
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / SCROLL_DURATION, 1);
      window.scrollTo({
        top: from + (to - from) * easeInOutCubic(progress),
        behavior: 'instant',
      });
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return true;
  };

  return { activeId, goTo };
}

/**
 * Desktop "On this page" list: numbered links to the sections of the
 * policy, stacked. Each link has 6 px padding top and bottom and a 2 px
 * rule on the left drawn with ::before (its height minus those 12 px,
 * Prime 15%); the text sits 14 px from it (Body/Regular 16/24, Tertiary
 * text). Scroll spy: the section in view turns Active (Secondary rule,
 * Prime text, medium weight; 200 ms ease-out).
 */
export default function LegalToc({ items }: { items: LegalTocItem[] }) {
  const { activeId, goTo } = useLegalToc(items);
  const list = useRef<HTMLUListElement>(null);

  // Keep the active item in view when the list scrolls (short screens):
  // centre it in the list once it drifts out of sight.
  useEffect(() => {
    const container = list.current;
    const item = container?.querySelector<HTMLElement>('[aria-current]');
    if (!container || !item || container.scrollHeight <= container.clientHeight)
      return;
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    const view = container.scrollTop;
    if (top >= view && bottom <= view + container.clientHeight) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    container.scrollTo({
      top: top - (container.clientHeight - item.offsetHeight) / 2,
      behavior: reduce.matches ? 'instant' : 'smooth',
    });
  }, [activeId]);

  return (
    // Scrolls inside the sticky sidebar when it runs out of height.
    <ul
      ref={list}
      className="relative min-h-0 overflow-y-auto overscroll-contain"
    >
      {items.map(({ id, label }, index) => (
        <li key={id}>
          <LegalTocLink
            id={id}
            number={index + 1}
            label={label}
            active={id === activeId}
            onClick={(event) => {
              if (goTo(id)) event.preventDefault();
            }}
          />
        </li>
      ))}
    </ul>
  );
}

/** One numbered section link (see LegalToc for the styles). */
export function LegalTocLink({
  id,
  number,
  label,
  active,
  onClick,
}: {
  id: string;
  number: number;
  label: string;
  active: boolean;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={`#${id}`}
      onClick={onClick}
      aria-current={active ? 'location' : undefined}
      className={cn(
        'relative block py-1.5 pl-3.5 text-base leading-6 font-normal text-tertiary-text transition-[color,font-weight] duration-200 ease-out before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:bg-prime/15 before:transition-colors before:duration-200 before:ease-out',
        active && 'font-medium text-prime before:bg-secondary'
      )}
    >
      {number}. {label}
    </a>
  );
}
