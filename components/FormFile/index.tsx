'use client';

import { useId, type ComponentPropsWithRef } from 'react';
import { cn } from 'cn';

type FormFileProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  label: string;
  /** Note next to the label, e.g. "(required)" or "(optional)". */
  note?: string;
  buttonLabel: string;
  /** Shown until a file is chosen, e.g. the accepted formats. */
  hint: string;
  /** Name of the chosen file, if any (replaces the hint). */
  fileName?: string;
  error?: string;
};

/**
 * File picker. Label row as in FormField. Box: 16 px padding, 12 px
 * corners, dashed Prime 40% border, White; the Choose File button and the
 * hint (or the chosen file's name) side by side, 16 px apart. The real
 * <input type="file"> is visually hidden but stays focusable; the button
 * is its label, so keyboard focus shows on the button.
 * Works with react-hook-form's `register`.
 */
export default function FormFile({
  label,
  note,
  buttonLabel,
  hint,
  fileName,
  error,
  id,
  className,
  ...inputProps
}: FormFileProps) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const labelId = `${inputId}-label`;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  return (
    <div className={className}>
      <div id={labelId} className="mb-2 flex items-center gap-1.5">
        <span className="text-base leading-6 font-medium text-prime">
          {label}
        </span>
        {note ? (
          <span className="text-xs leading-4 font-medium text-tertiary-text">
            {note}
          </span>
        ) : null}
      </div>

      <div
        className={cn(
          'flex items-center gap-4 rounded-xl border border-dashed border-prime/40 bg-white p-4',
          error && 'border-[#ff0000]'
        )}
      >
        <input
          id={inputId}
          type="file"
          aria-labelledby={labelId}
          aria-describedby={cn(hintId, error && errorId)}
          aria-invalid={error ? true : undefined}
          className="peer sr-only"
          {...inputProps}
        />
        {/* UI/Button text, 12/16 px padding, 16 px corners, Prime border. */}
        <label
          htmlFor={inputId}
          className="shrink-0 cursor-pointer rounded-2xl border border-prime px-4 py-3 text-base leading-4 font-medium text-prime transition-colors hover:bg-background peer-focus-visible:ring-2 peer-focus-visible:ring-prime/40"
        >
          {buttonLabel}
        </label>
        {/* UI/Small in Neutral. */}
        <span
          id={hintId}
          className="min-w-0 truncate text-xs leading-4 font-medium text-neutral"
        >
          {fileName || hint}
        </span>
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs leading-4 text-[#ff0000]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
