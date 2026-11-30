'use client';

import { Dialog } from '@base-ui/react/dialog';
import { useTranslations } from 'next-intl';
import SuccessCheck from '@/components/SuccessCheck';

/**
 * "Application Received!" screen: check icon (the tick draws in,
 * stroke-dashoffset via pathLength, 500 ms), centred H3 title and the
 * thank-you copy, 20 px apart.
 */
export default function ApplySuccess() {
  const t = useTranslations('ApplyDialog.success');

  return (
    <div className="text-center">
      <SuccessCheck className="mx-auto mb-5" />

      {/* H3, centred: 40/44 (−0.8), 24/28 (−0.2) on phones. */}
      <Dialog.Title className="mb-5 text-2xl leading-7 font-normal tracking-[-0.2px] text-prime md:text-[40px] md:leading-11 md:tracking-[-0.8px]">
        {t('title')}
      </Dialog.Title>

      <Dialog.Description className="text-base leading-6 text-neutral">
        {t('description')}
      </Dialog.Description>
    </div>
  );
}
