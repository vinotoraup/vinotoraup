'use client';

import { Controller, useForm, useWatch } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import FormField from '@/components/FormField';
import FormSelect from '@/components/FormSelect';
import FormFile from '@/components/FormFile';
import FormTextarea from '@/components/FormTextarea';
import FormCheckbox from '@/components/FormCheckbox';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import ArrowRight16 from '@/components/Icons/ArrowRight16';

type ApplyFormValues = {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  cv: FileList | null;
  portfolio: FileList | null;
  message: string;
  consent: boolean;
};

// Documents: PDF, DOC or DOCX, up to 5 MB each.
const ACCEPT =
  '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED = /\.(pdf|docx?)$/i;

// Positions offered in the select (labels from ApplyDialog.form.positions).
const POSITIONS = [
  'customerRelations',
  'salesRepresentative',
  'administrativeAssistant',
  'teamLeader',
] as const;

// Simple shape check; the server validates again before sending.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The application form inside the Apply dialog (react-hook-form).
 * TODO: remaining fields and the Brevo submission.
 */
export default function ApplyForm({
  role,
  onSubmitted,
}: {
  role: string;
  /** Called once the application has been sent. */
  onSubmitted: () => void;
}) {
  const t = useTranslations('ApplyDialog.form');
  const options = POSITIONS.map((key) => ({
    value: key,
    label: t(`positions.${key}`),
  }));
  // Preselect the role the dialog was opened from, if it is in the list.
  const preselected = options.find((option) => option.label === role)?.value;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplyFormValues>({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      position: preselected ?? '',
      cv: null,
      portfolio: null,
      message: '',
      consent: false,
    },
  });

  // Names of the chosen files, shown in place of the format hint.
  const cvName = useWatch({ control, name: 'cv' })?.[0]?.name;
  const portfolioName = useWatch({ control, name: 'portfolio' })?.[0]?.name;

  // Format and size check for an optional or required document.
  const checkFile = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return true;
    if (!ALLOWED.test(file.name)) return t('file.formatError');
    if (file.size > MAX_SIZE) return t('file.sizeError');
    return true;
  };

  const onSubmit = handleSubmit(() => {
    // TODO: send to the server route that forwards it to Brevo, then call
    // onSubmitted() on success. Until then nothing is sent.
    void onSubmitted;
  });

  return (
    // Fields 20 px apart.
    <form onSubmit={onSubmit} noValidate data-role={role} className="space-y-5">
      <FormField
        label={t('fullName.label')}
        requiredLabel={t('required')}
        placeholder={t('fullName.placeholder')}
        autoComplete="name"
        error={errors.fullName?.message}
        {...register('fullName', {
          required: t('fullName.error'),
          validate: (value) => value.trim() !== '' || t('fullName.error'),
        })}
      />

      {/* Email and phone side by side (16 px apart), stacked on phones. */}
      <div className="grid gap-5 md:grid-cols-2 md:gap-4">
        <FormField
          type="email"
          label={t('email.label')}
          requiredLabel={t('required')}
          placeholder={t('email.placeholder')}
          autoComplete="email"
          error={errors.email?.message}
          {...register('email', {
            required: t('email.error'),
            pattern: { value: EMAIL, message: t('email.error') },
          })}
        />

        {/* Plain text field for now (no international phone widget). */}
        <FormField
          type="tel"
          label={t('phone.label')}
          requiredLabel={t('required')}
          placeholder={t('phone.placeholder')}
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone', {
            required: t('phone.error'),
            validate: (value) => value.trim() !== '' || t('phone.error'),
          })}
        />
      </div>

      <Controller
        name="position"
        control={control}
        rules={{ required: t('position.error') }}
        render={({ field }) => (
          <FormSelect
            label={t('position.label')}
            requiredLabel={t('required')}
            placeholder={t('position.placeholder')}
            options={options}
            name={field.name}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            error={errors.position?.message}
          />
        )}
      />

      {/* CV and portfolio side by side (16 px apart), stacked on phones. */}
      <div className="grid gap-5 md:grid-cols-2 md:gap-4">
        <FormFile
          label={t('cv.label')}
          note={t('required')}
          buttonLabel={t('file.button')}
          hint={t('file.hint')}
          accept={ACCEPT}
          fileName={cvName}
          error={errors.cv?.message}
          {...register('cv', {
            validate: (files) =>
              files && files.length > 0 ? checkFile(files) : t('cv.error'),
          })}
        />
        <FormFile
          label={t('portfolio.label')}
          note={t('optional')}
          buttonLabel={t('file.button')}
          hint={t('file.hint')}
          accept={ACCEPT}
          fileName={portfolioName}
          error={errors.portfolio?.message}
          {...register('portfolio', { validate: checkFile })}
        />
      </div>

      <FormTextarea
        label={t('message.label')}
        note={t('optional')}
        placeholder={t('message.placeholder')}
        {...register('message')}
      />

      {/* Required: we only process the data with explicit consent. */}
      <Controller
        name="consent"
        control={control}
        rules={{ validate: (value) => value || t('consent.error') }}
        render={({ field }) => (
          <FormCheckbox
            label={t('consent.label')}
            note={t('required')}
            name={field.name}
            checked={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            error={errors.consent?.message}
          >
            {t.rich('consent.text', {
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

      {/* Full width, text and arrow centred (also on phones). */}
      <Button
        type="submit"
        size="cta"
        disabled={isSubmitting}
        className="w-full max-md:justify-center"
      >
        {t('submit')}
        <ArrowRight16 color="currentColor" />
      </Button>
    </form>
  );
}
