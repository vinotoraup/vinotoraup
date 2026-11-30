'use client';

import { useId, type ComponentPropsWithRef } from 'react';
import { cn } from 'cn';

type FormFieldProps = ComponentPropsWithRef<'input'> & {
  label: string;
  /** Shows the "(required)" note next to the label. */
  requiredLabel?: string;
  error?: string;
};

/**
 * Labelled text input. Label row: name in Body/Medium (Prime) and the
 * "(required)" note in UI/Small (Tertiary text), 6 px apart, 8 px above
 * the input. Input: 14/16 px padding, 12 px corners, Prime 15% border,
 * White; typed text in Prime, placeholder in Tertiary text (Body/Regular). Focus: Prime 1.5 px stroke
 * (border + 0.5 px inset shadow, so nothing shifts), 150 ms.
 * Works with react-hook-form's `register` (the ref is a regular prop).
 */
export default function FormField({
  label,
  requiredLabel,
  error,
  id,
  className,
  ...inputProps
}: FormFieldProps) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const errorId = `${inputId}-error`;

  return (
    <div className={className}>
      <label htmlFor={inputId} className="mb-2 flex items-center gap-1.5">
        <span className="text-base leading-6 font-medium text-prime">
          {label}
        </span>
        {requiredLabel ? (
          <span className="text-xs leading-4 font-medium text-tertiary-text">
            {requiredLabel}
          </span>
        ) : null}
      </label>

      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full rounded-xl border border-prime/15 bg-white px-4 py-3.5 text-base leading-6 text-prime outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-tertiary-text focus:border-prime focus:shadow-[inset_0_0_0_0.5px_#003544]',
          error && 'border-[#ff0000]'
        )}
        {...inputProps}
      />

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs leading-4 text-[#ff0000]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
