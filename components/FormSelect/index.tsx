'use client';

import { useId } from 'react';
import { Select } from '@base-ui/react/select';
import { cn } from 'cn';

type Option = { value: string; label: string };

type FormSelectProps = {
  label: string;
  /** Shows the "(required)" note next to the label. */
  requiredLabel?: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  placeholder?: string;
  error?: string;
  className?: string;
};

/**
 * Custom select (base-ui Select: keyboard, focus and ARIA handled). Label
 * as in FormField. Trigger looks like the text inputs: value on the left,
 * chevron on the right; open → Prime border and the chevron flips up.
 * List: fades in while sliding down 4 px (200 ms); 8 px below, as wide
 * as the trigger, 12 px corners, Prime 15%
 * border, soft shadow, 6 px padding; items 10/12 px, Background on hover
 * or keyboard highlight.
 */
export default function FormSelect({
  label,
  requiredLabel,
  options,
  value,
  onChange,
  onBlur,
  name,
  placeholder,
  error,
  className,
}: FormSelectProps) {
  const labelId = useId();
  const errorId = `${labelId}-error`;
  const items = Object.fromEntries(options.map((o) => [o.value, o.label]));

  return (
    <div className={className}>
      <div id={labelId} className="mb-2 flex items-center gap-1.5">
        <span className="text-base leading-6 font-medium text-prime">
          {label}
        </span>
        {requiredLabel ? (
          <span className="text-xs leading-4 font-medium text-tertiary-text">
            {requiredLabel}
          </span>
        ) : null}
      </div>

      <Select.Root
        name={name}
        items={items}
        value={value || null}
        onValueChange={(next) => onChange((next as string | null) ?? '')}
        onOpenChange={(open) => {
          if (!open) onBlur?.();
        }}
      >
        <Select.Trigger
          aria-labelledby={labelId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'group/select flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-prime/15 bg-white px-4 py-3.5 text-left text-base leading-6 text-prime outline-none transition-[border-color,box-shadow] duration-150 focus-visible:border-prime focus-visible:shadow-[inset_0_0_0_0.5px_#003544] data-[popup-open]:border-prime data-[popup-open]:shadow-[inset_0_0_0_0.5px_#003544]',
            error && 'border-[#ff0000]'
          )}
        >
          <Select.Value
            placeholder={placeholder}
            className="truncate data-[placeholder]:text-tertiary-text"
          />
          <Select.Icon className="shrink-0 transition-[rotate] duration-200 group-data-[popup-open]/select:rotate-180">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
            >
              <path
                d="M14.5403 5.37776L8.43149 11.4865C8.37476 11.5433 8.30739 11.5884 8.23323 11.6191C8.15907 11.6499 8.07958 11.6657 7.9993 11.6657C7.91902 11.6657 7.83953 11.6499 7.76537 11.6191C7.69121 11.5884 7.62383 11.5433 7.5671 11.4865L1.45832 5.37776C1.34369 5.26314 1.2793 5.10767 1.2793 4.94557C1.2793 4.78346 1.34369 4.628 1.45832 4.51337C1.57294 4.39875 1.72841 4.33435 1.89051 4.33435C2.05262 4.33435 2.20809 4.39875 2.32271 4.51337L7.9993 10.1907L13.6759 4.51337C13.7326 4.45661 13.8 4.41159 13.8742 4.38088C13.9483 4.35016 14.0278 4.33435 14.1081 4.33435C14.1883 4.33435 14.2678 4.35016 14.342 4.38088C14.4161 4.41159 14.4835 4.45661 14.5403 4.51337C14.597 4.57013 14.6421 4.63751 14.6728 4.71167C14.7035 4.78582 14.7193 4.8653 14.7193 4.94557C14.7193 5.02583 14.7035 5.10532 14.6728 5.17947C14.6421 5.25363 14.597 5.32101 14.5403 5.37776Z"
                fill="#003544"
              />
            </svg>
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          {/* Above the Apply dialog (z 61). */}
          <Select.Positioner
            sideOffset={8}
            alignItemWithTrigger={false}
            className="z-[70] w-(--anchor-width)"
          >
            <Select.Popup className="rounded-xl border border-prime/15 bg-white p-1.5 shadow-[0_8px_24px_0_rgba(0,51,69,0.08)] outline-none transition-[opacity,translate] duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-safe:data-[ending-style]:-translate-y-1 motion-safe:data-[starting-style]:-translate-y-1">
              <Select.List>
                {options.map((option) => (
                  <Select.Item
                    key={option.value}
                    value={option.value}
                    className="cursor-pointer rounded-lg px-3 py-2.5 text-base leading-6 text-prime outline-none data-[highlighted]:bg-background"
                  >
                    <Select.ItemText>{option.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs leading-4 text-[#ff0000]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
