'use client';

import { useId, type ComponentPropsWithRef } from 'react';
import { cn } from 'cn';

type FormTextareaProps = ComponentPropsWithRef<'textarea'> & {
  label: string;
  /** Note next to the label, e.g. "(required)" or "(optional)". */
  note?: string;
  error?: string;
};

/**
 * Labelled multi-line field, styled like FormField: 128 px tall, 14/16 px
 * padding, 12 px corners, Prime 15% border, White; typed text in Prime,
 * placeholder in Tertiary text. Focus: Prime 1.5 px stroke (150 ms).
 * Works with react-hook-form's `register`.
 */
export default function FormTextarea({
  label,
  note,
  error,
  id,
  className,
  ...textareaProps
}: FormTextareaProps) {
  const fallbackId = useId();
  const textareaId = id ?? fallbackId;
  const errorId = `${textareaId}-error`;

  return (
    <div className={className}>
      <label htmlFor={textareaId} className="mb-2 flex items-center gap-1.5">
        <span className="text-base leading-6 font-medium text-prime">
          {label}
        </span>
        {note ? (
          <span className="text-xs leading-4 font-medium text-tertiary-text">
            {note}
          </span>
        ) : null}
      </label>

      <textarea
        id={textareaId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'block h-32 w-full resize-none rounded-xl border border-prime/15 bg-white px-4 py-3.5 text-base leading-6 text-prime outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-tertiary-text focus:border-prime focus:shadow-[inset_0_0_0_0.5px_#003544]',
          error && 'border-[#ff0000]'
        )}
        {...textareaProps}
      />

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs leading-4 text-[#ff0000]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
