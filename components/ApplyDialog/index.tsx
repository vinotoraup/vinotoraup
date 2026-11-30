'use client';

import { useState, type ReactElement } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { useTranslations } from 'next-intl';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import ApplyForm from './ApplyForm';
import ApplySuccess from './ApplySuccess';

type ApplyDialogProps = {
  /** The button that opens the dialog (rendered as the trigger). */
  trigger: ReactElement;
  /** Role being applied for; shown in the form and sent with it. */
  role: string;
};

// Backdrop: fades in over 250 ms, out over 200 ms.
const backdrop =
  'fixed inset-0 z-[60] bg-prime/40 transition-opacity duration-250 ease-out data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[ending-style]:duration-200';

// Phones: a bottom sheet that slides up (translateY 100% → 0, 350 ms
// ease-out) and scrolls inside. Tablet / desktop: a centred card that
// scales 0.96 → 1 with a fade (300 ms ease-out). Closing plays it back in
// 200 ms. Reduced motion: fades only.
const popup = [
  // Shared.
  'fixed z-[61] overflow-y-auto bg-white shadow-[0_24px_64px_0_rgba(0,33,46,0.18)] ease-out data-[ending-style]:duration-200',
  // Phones: sheet.
  'inset-x-0 bottom-0 max-h-[calc(100dvh-24px)] rounded-t-3xl px-4 pt-7 pb-10 transition-[translate,opacity] duration-350 motion-safe:data-[starting-style]:translate-y-full motion-safe:data-[ending-style]:translate-y-full motion-reduce:data-[starting-style]:opacity-0 motion-reduce:data-[ending-style]:opacity-0',
  // Tablet / desktop: centred card.
  'md:inset-x-auto md:bottom-auto md:top-1/2 md:left-1/2 md:max-h-[calc(100dvh-32px)] md:w-[760px] md:max-w-[calc(100vw-32px)] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-3xl md:p-12 md:transition-[opacity,scale] md:duration-300 md:data-[starting-style]:-translate-y-1/2 md:data-[ending-style]:-translate-y-1/2 md:data-[starting-style]:opacity-0 md:data-[ending-style]:opacity-0 md:motion-safe:data-[starting-style]:scale-96 md:motion-safe:data-[ending-style]:scale-96',
].join(' ');

/**
 * "Apply for This Role" dialog. White card, 760 px wide, 48 px padding,
 * 24 px corners, soft shadow; on phones a bottom sheet (28/16/40/16
 * padding). Header: title and intro on the left, close button on the
 * right; then the form. Closes with ✕, Esc or a backdrop click; page
 * scroll is locked while open (base-ui).
 */
// Form ↔ success: cross-fade, 400 ms in total (out, then in).
const swap = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
} as const;

/** 44 × 44 close tile, 10 px padding, Background fill. */
function CloseButton({ label }: { label: string }) {
  return (
    <Dialog.Close
      aria-label={label}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-background p-2.5"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect
          x="6.9082"
          y="16.8569"
          width="16"
          height="1.6"
          transform="rotate(-45 6.9082 16.8569)"
          fill="#003544"
        />
        <rect
          x="5.77734"
          y="5.54315"
          width="16"
          height="1.6"
          transform="rotate(45 5.77734 5.54315)"
          fill="#003544"
        />
      </svg>
    </Dialog.Close>
  );
}

export default function ApplyDialog({ trigger, role }: ApplyDialogProps) {
  const t = useTranslations('ApplyDialog');
  const [submitted, setSubmitted] = useState(false);

  return (
    <Dialog.Root
      // Back to the form the next time the dialog opens.
      onOpenChangeComplete={(open) => {
        if (!open) setSubmitted(false);
      }}
    >
      <Dialog.Trigger render={trigger} />

      <Dialog.Portal>
        <Dialog.Backdrop className={backdrop} />

        <Dialog.Popup data-role={role} className={popup}>
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <m.div key="success" {...swap}>
                {/* Only the close button up top; 32 px below, 28 on phones. */}
                <div className="mb-7 flex justify-end md:mb-8">
                  <CloseButton label={t('close')} />
                </div>
                <ApplySuccess />
              </m.div>
            ) : (
              <m.div key="form" {...swap}>
                {/* Header: 32 px above the form, 28 on phones. */}
                <div className="mb-7 flex items-start justify-between gap-6 md:mb-8">
                  <div>
                    {/* H3: 40/44 (−0.8), 24/28 (−0.2) on phones. */}
                    <Dialog.Title className="mb-3 text-2xl leading-7 font-normal tracking-[-0.2px] text-prime md:text-[40px] md:leading-11 md:tracking-[-0.8px]">
                      {t('title')}
                    </Dialog.Title>
                    <Dialog.Description className="text-base leading-6 text-neutral">
                      {t('description')}
                    </Dialog.Description>
                  </div>

                  <CloseButton label={t('close')} />
                </div>

                <ApplyForm role={role} onSubmitted={() => setSubmitted(true)} />
              </m.div>
            )}
          </AnimatePresence>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
