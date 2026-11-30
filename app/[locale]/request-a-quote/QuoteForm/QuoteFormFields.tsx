'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useTranslations } from 'next-intl';
import FormField from '@/components/FormField';
import FormSelect from '@/components/FormSelect';
import FormTextarea from '@/components/FormTextarea';
import FormCheckbox from '@/components/FormCheckbox';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import ArrowRight16 from '@/components/Icons/ArrowRight16';
import SuccessCheck from '@/components/SuccessCheck';

type QuoteFormValues = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  requirements: string;
  consent: boolean;
};

// Services offered in the select (labels from QuoteForm.form.services).
const SERVICES = [
  'customerExperience',
  'salesEngagement',
  'administrativeOperations',
  'technicalAssistance',
  'multipleServices',
  'other',
] as const;

// Form ↔ success: cross-fade, 400 ms in total (out, then in).
const swap = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
} as const;

/** 16 px spinner shown in the submit button while sending. */
function Spinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="animate-spin"
    >
      <circle
        cx="8"
        cy="8"
        r="6.5"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      <path
        d="M14.5 8A6.5 6.5 0 0 0 8 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Simple shape check; the server validates again before sending.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The quote request form (react-hook-form). White card, 40 px padding
 * (28/20 on phones), 24 px corners. Fields in two columns 16 px apart, one
 * column on phones; the select and everything below run full width.
 * Rows 20 px apart. Fields: Prime 15% stroke → Prime 1.5 px on focus
 * (150 ms); the select list fades in from −4 px (200 ms).
 * Submit: the button shows a spinner while sending, then the card's
 * content cross-fades to "Request Received!" (400 ms).
 * TODO: the Brevo submission.
 */
export default function QuoteFormFields() {
  const t = useTranslations('QuoteForm');
  const [submitted, setSubmitted] = useState(false);
  const options = SERVICES.map((key) => ({
    value: key,
    label: t(`form.services.${key}`),
  }));

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    defaultValues: {
      fullName: '',
      company: '',
      email: '',
      phone: '',
      service: '',
      requirements: '',
      consent: false,
    },
  });

  const onSubmit = handleSubmit(async () => {
    // TODO: send to the server route that forwards it to Brevo, then call
    // setSubmitted(true) once it has been accepted. Until then nothing is
    // sent and the form stays as it is.
    void setSubmitted;
  });

  return (
    <div className="rounded-3xl bg-white px-5 py-7 md:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <m.div key="success" role="status" className="text-center" {...swap}>
            <SuccessCheck className="mx-auto mb-5" />
            {/* As the Apply success screen: icon, H3 and copy 20 px apart.
                H3, centred: 40/44 (−0.8), 24/28 (−0.2) on phones. */}
            <h3 className="mb-5 text-2xl leading-7 font-normal tracking-[-0.2px] text-prime md:text-[40px] md:leading-11 md:tracking-[-0.8px]">
              {t('success.title')}
            </h3>
            {/* At most 560 px wide, centred. */}
            <p className="mx-auto max-w-140 text-base leading-6 text-neutral">
              {t('success.description')}
            </p>
          </m.div>
        ) : (
          <m.form key="form" onSubmit={onSubmit} noValidate {...swap}>
            <div className="grid gap-x-4 gap-y-5 md:grid-cols-2">
              <FormField
                label={t('form.fullName.label')}
                requiredLabel={t('form.required')}
                placeholder={t('form.fullName.placeholder')}
                autoComplete="name"
                error={errors.fullName?.message}
                {...register('fullName', {
                  required: t('form.fullName.error'),
                  validate: (value) =>
                    value.trim() !== '' || t('form.fullName.error'),
                })}
              />
              <FormField
                label={t('form.company.label')}
                requiredLabel={t('form.optional')}
                placeholder={t('form.company.placeholder')}
                autoComplete="organization"
                {...register('company')}
              />
              <FormField
                type="email"
                label={t('form.email.label')}
                requiredLabel={t('form.required')}
                placeholder={t('form.email.placeholder')}
                autoComplete="email"
                error={errors.email?.message}
                {...register('email', {
                  required: t('form.email.error'),
                  pattern: { value: EMAIL, message: t('form.email.error') },
                })}
              />
              {/* Plain text field for now (no international phone widget). */}
              <FormField
                type="tel"
                label={t('form.phone.label')}
                requiredLabel={t('form.required')}
                placeholder={t('form.phone.placeholder')}
                autoComplete="tel"
                error={errors.phone?.message}
                {...register('phone', {
                  required: t('form.phone.error'),
                  validate: (value) =>
                    value.trim() !== '' || t('form.phone.error'),
                })}
              />

              <Controller
                name="service"
                control={control}
                rules={{ required: t('form.service.error') }}
                render={({ field }) => (
                  <FormSelect
                    label={t('form.service.label')}
                    requiredLabel={t('form.required')}
                    placeholder={t('form.service.placeholder')}
                    options={options}
                    name={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    error={errors.service?.message}
                    className="md:col-span-2"
                  />
                )}
              />

              {/* 128 px tall (FormTextarea's height). */}
              <FormTextarea
                label={t('form.requirements.label')}
                note={t('form.optional')}
                placeholder={t('form.requirements.placeholder')}
                className="md:col-span-2"
                {...register('requirements')}
              />

              {/* Required: we only process the data with explicit consent. */}
              <Controller
                name="consent"
                control={control}
                rules={{
                  validate: (value) => value || t('form.consent.error'),
                }}
                render={({ field }) => (
                  <FormCheckbox
                    label={t('form.consent.label')}
                    note={t('form.required')}
                    name={field.name}
                    checked={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    inputRef={field.ref}
                    error={errors.consent?.message}
                    className="md:col-span-2"
                  >
                    {t.rich('form.consent.text', {
                      privacy: (chunks) => (
                        <Link
                          href="/privacy-notice"
                          target="_blank"
                          className="inline underline underline-offset-4"
                        >
                          {chunks}
                        </Link>
                      ),
                    })}
                  </FormCheckbox>
                )}
              />

              {/* Full width, text and arrow centred (as in the Apply form). */}
              <Button
                type="submit"
                size="cta"
                disabled={isSubmitting}
                aria-busy={isSubmitting || undefined}
                // Stays solid while sending; the spinner shows it is busy.
                className="w-full max-md:justify-center disabled:opacity-100 md:col-span-2"
              >
                {t('form.submit')}
                {isSubmitting ? (
                  <Spinner />
                ) : (
                  <ArrowRight16 color="currentColor" />
                )}
              </Button>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
