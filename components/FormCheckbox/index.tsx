'use client';

import { useId, type ReactNode, type Ref } from 'react';
import { Checkbox } from '@base-ui/react/checkbox';
import { cn } from 'cn';

type FormCheckboxProps = {
  /** Heading above the checkbox row, e.g. "Privacy Consent". */
  label?: string;
  /** Note next to the heading, e.g. "(required)". */
  note?: string;
  children: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onBlur?: () => void;
  name?: string;
  inputRef?: Ref<HTMLInputElement>;
  error?: string;
  className?: string;
};

/**
 * Custom checkbox (base-ui Checkbox) with its text, 12 px apart, top
 * aligned. Box: 22 px, 6 px corners, 1.5 px Prime 40% border, White;
 * checked, it fills with the border colour and shows a white tick.
 * Clicking the text toggles it too.
 */
export default function FormCheckbox({
  label,
  note,
  children,
  checked,
  onChange,
  onBlur,
  name,
  inputRef,
  error,
  className,
}: FormCheckboxProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      {label ? (
        <div className="mb-2 flex items-center gap-1.5">
          <span className="text-base leading-6 font-medium text-prime">
            {label}
          </span>
          {note ? (
            <span className="text-xs leading-4 font-medium text-tertiary-text">
              {note}
            </span>
          ) : null}
        </div>
      ) : null}

      <label className="flex cursor-pointer items-start gap-3">
        <Checkbox.Root
          name={name}
          checked={checked}
          onCheckedChange={(value) => onChange(value)}
          onBlur={onBlur}
          inputRef={inputRef}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'mt-px flex size-5.5 shrink-0 cursor-pointer items-center justify-center rounded-md border-[1.5px] border-prime/40 bg-white transition-colors outline-none focus-visible:ring-2 focus-visible:ring-prime/40 data-[checked]:bg-prime/40',
            error && 'border-[#ff0000]'
          )}
        >
          <Checkbox.Indicator>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden
            >
              <path
                d="M2.5 6.25 5 8.75l4.5-5.5"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Checkbox.Indicator>
        </Checkbox.Root>

        {/* Body/Regular in Prime. */}
        <span className="text-base leading-6 text-prime">{children}</span>
      </label>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs leading-4 text-[#ff0000]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
