'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { cn } from 'cn';
import { Link, usePathname } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { menu } from '@/data/menu';
import { contactFormHref } from '@/data/contact';
import LocaleSwitcher from '@/components/LocaleSwitcher';
import ArrowRight16 from '@/components/Icons/ArrowRight16';

// Mobile panel items fade in one after another each time the menu opens.
function stagger(index: number) {
  return {
    className:
      'max-lg:animate-in max-lg:fade-in max-lg:slide-in-from-top-2 max-lg:duration-250 max-lg:fill-mode-both',
    style: { animationDelay: `${index * 40}ms` },
  };
}

export default function Header() {
  const pathname = usePathname();
  const tMenu = useTranslations('Menu');
  const tHeader = useTranslations('Header');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        menuRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }

      setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // The header is fixed and its height changes with the breakpoint (the
  // menu even wraps between 1024 and 1279 px), so it publishes where it
  // ends as --header-offset. Pages without the full-screen PageHero use it
  // to keep their top clear of the header.
  useEffect(() => {
    const header = headerRef.current;

    if (!header) {
      return;
    }

    const root = document.documentElement;
    const update = () =>
      root.style.setProperty(
        '--header-offset',
        `${header.getBoundingClientRect().bottom}px`
      );
    const observer = new ResizeObserver(update);

    update();
    observer.observe(header);
    // Moving up when the page scrolls changes where it ends but not its
    // size, so re-measure once that 150 ms move is over.
    const moved = window.setTimeout(update, 160);

    return () => {
      observer.disconnect();
      window.clearTimeout(moved);
    };
  }, [scrolled]);

  return (
    <header
      ref={headerRef}
      className={cn(
        // Fixed on every page; PageHero is laid out for it. 24 px from the
        // top at rest, at the very top (with a Background 80% fill) once the
        // page scrolls.
        'fixed inset-x-0 z-50 py-2 transition-[top,background-color] duration-150',
        scrolled ? 'top-0 bg-background/80' : 'top-6'
      )}
    >
      <div className="container md:max-lg:px-6.25">
        <div className="relative flex items-center justify-between gap-3 lg:flex-wrap lg:gap-6 max-lg:h-16.5 max-lg:rounded-2xl max-lg:bg-background/80 max-lg:p-2 max-lg:pl-4">
          {/* On narrow phones the logo gives way so the bar never wraps. */}
          <Link href="/" aria-label={tMenu('home')} className="min-w-0 shrink">
            <Image
              src="/logo.svg"
              alt="Vinotoraup"
              width={184}
              height={40}
              className="h-auto w-46 max-w-full"
            />
          </Link>

          {/* 1024–1279 px: logo left, languages right, the menu centred on
              a second row (this group wraps under them). */}
          <LocaleSwitcher className="hidden lg:max-xl:order-2 lg:max-xl:grid" />

          <div className="lg:max-xl:order-3 lg:max-xl:w-full lg:max-xl:justify-center flex items-center gap-3">
            <div
              ref={menuRef}
              id="header-menu"
              className={cn(
                'max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-2 max-lg:bg-background max-lg:w-55 flex gap-10 lg:items-center lg:gap-6 bg-background/80 lg:rounded-2xl lg:p-2 lg:pl-5 max-lg:flex-col max-lg:w-full max-lg:px-3.25 max-lg:pt-8',
                // Opens right under the bar: 98 px from the top at rest,
                // 74 once the header has moved to the top.
                scrolled ? 'max-lg:top-18.5' : 'max-lg:top-24.5',
                !open && 'max-lg:hidden'
              )}
            >
              {/* Burger menu (below desktop): full-width rows 4 px apart,
                  each 14 px top and bottom with a Prime 15% bottom rule;
                  Mobile/H3 label (24/28, −0.2) on the left, 20 px arrow on
                  the right. */}
              <NavigationMenu className="flex-none max-lg:w-full max-lg:max-w-none">
                <NavigationMenuList className="gap-x-6 gap-y-1 lg:gap-y-4 max-lg:w-full max-lg:flex-col max-lg:items-stretch">
                  {menu.map((item, index) => (
                    <NavigationMenuItem key={item.id} {...stagger(index)}>
                      <NavigationMenuLink
                        active={pathname === item.href}
                        className="gap-1.5 py-2 text-base leading-4 font-normal tracking-[-0.3px] text-prime transition-all duration-150 hover:text-secondary max-lg:justify-between max-lg:border-b max-lg:border-prime/15 max-lg:py-3.5 max-lg:text-2xl max-lg:leading-7 max-lg:tracking-[-0.2px]"
                        render={<Link href={item.href} />}
                      >
                        <span className="flex items-center gap-1.5">
                          {/* Active page: 6 px Prime square before the
                              label, 6 px from it, vertically centred. */}
                          {pathname === item.href ? (
                            <span
                              aria-hidden
                              className="size-1.5 shrink-0 bg-prime"
                            />
                          ) : null}
                          {tMenu(item.id)}
                        </span>

                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          aria-hidden
                          className="size-5 shrink-0 lg:hidden"
                        >
                          <path
                            d="M18.1947 10.5009L11.8949 16.8668C11.7635 16.9996 11.5854 17.0741 11.3997 17.0741C11.2139 17.0741 11.0358 16.9996 10.9044 16.8668C10.7731 16.7341 10.6993 16.5541 10.6993 16.3664C10.6993 16.1787 10.7731 15.9987 10.9044 15.866L16.0099 10.7078H2.29995C2.11431 10.7078 1.93627 10.6332 1.80499 10.5006C1.67372 10.3679 1.59998 10.188 1.59998 10.0004C1.59998 9.81285 1.67372 9.63293 1.80499 9.50028C1.93627 9.36763 2.11431 9.29311 2.29995 9.29311H16.0099L10.9044 4.13492C10.7731 4.00219 10.6993 3.82218 10.6993 3.63448C10.6993 3.44678 10.7731 3.26677 10.9044 3.13404C11.0358 3.00132 11.2139 2.92676 11.3997 2.92676C11.5854 2.92676 11.7635 3.00132 11.8949 3.13404L18.1947 9.50001C18.2598 9.5657 18.3114 9.64371 18.3466 9.72958C18.3818 9.81544 18.4 9.90749 18.4 10.0004C18.4 10.0934 18.3818 10.1854 18.3466 10.2713C18.3114 10.3572 18.2598 10.4352 18.1947 10.5009Z"
                            fill="currentColor"
                          />
                        </svg>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>

              <Button
                nativeButton={false}
                style={stagger(menu.length).style}
                // Desktop: outlined, 42 px. Burger menu: filled Prime, 52 px,
                // full width, text and arrow at the ends.
                className={cn(
                  'h-10.5 px-4 text-base leading-4 font-medium text-prime md:min-w-0 max-lg:h-13 max-lg:w-full max-lg:justify-between max-lg:border-prime max-lg:bg-prime max-lg:text-background max-lg:hover:bg-prime-hover',
                  stagger(menu.length).className
                )}
                variant="secondary"
                render={<Link href={contactFormHref} />}
              >
                {tHeader('quote')}
                <ArrowRight16 color="currentColor" />
              </Button>
            </div>

            {/* From 1280 px: languages at the end of the single row. */}
            <LocaleSwitcher className="max-xl:hidden" />
          </div>

          <div className="lg:hidden flex shrink-0 items-center gap-3">
            <LocaleSwitcher variant="compact" />

            <button
              ref={buttonRef}
              type="button"
              className="size-12.5 p-3.25 rounded-xl flex items-center justify-center bg-white"
              aria-label={open ? 'Close' : 'Menu'}
              aria-expanded={open}
              aria-controls="header-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {/* Burger → close morph: outer bars meet in the middle and
                  rotate into an X while the middle bar fades out. */}
              <span aria-hidden className="relative block size-6">
                <span
                  className={cn(
                    'absolute left-0.75 top-[5.25px] h-[1.5px] w-4.5 rounded-full bg-prime transition-transform duration-250 ease-in-out',
                    open && 'translate-y-1.5 rotate-45'
                  )}
                />
                <span
                  className={cn(
                    'absolute left-0.75 top-[11.25px] h-[1.5px] w-4.5 rounded-full bg-prime transition-opacity duration-250 ease-in-out',
                    open && 'opacity-0'
                  )}
                />
                <span
                  className={cn(
                    'absolute left-0.75 top-[17.25px] h-[1.5px] w-4.5 rounded-full bg-prime transition-transform duration-250 ease-in-out',
                    open && '-translate-y-1.5 -rotate-45'
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
