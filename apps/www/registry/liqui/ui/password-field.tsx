'use client';

import { PasswordFieldPreview as BasePasswordField } from '@base-ui/react/password-field';
import { LiquiGlass, type LiquiGlassProps } from '@liqui-design/glass';

import { cn } from '@/lib/utils';

/**
 * liqui PasswordField — one glass group holding a transparent password input
 * and a flat visibility toggle.
 *
 * Built on Base UI 1.10's `PasswordField` (preview), which wires `aria-pressed`,
 * `aria-controls`, form-submit auto-hide, and `autocomplete="off"` while
 * revealed.
 *
 * The group is the lens, matching [Input](/docs/components/input) and
 * [NumberField](/docs/components/number-field). The toggle sits inside the same
 * content layer as a flat native `<button>` with a concentric corner — never a
 * second glass surface inside the first.
 */

const GROUP_GLASS = {
  radius: 9,
  blur: 1,
  refraction: 60,
  bezel: 12,
} satisfies Partial<LiquiGlassProps>;

export const PasswordField = BasePasswordField.Root;
export const PasswordFieldToggleIndicator = BasePasswordField.ToggleIndicator;

export function PasswordFieldGroup({
  glass,
  className,
  children,
  ...props
}: BasePasswordField.Group.Props & { glass?: Partial<LiquiGlassProps> }) {
  return (
    <BasePasswordField.Group
      {...props}
      className={cn(
        'w-full transition-shadow duration-150',
        'has-[input:focus-visible]:shadow-[0_0_0_3.5px_color-mix(in_srgb,var(--lq-accent)_50%,transparent)]',
        'has-[input[data-invalid][data-touched]]:shadow-[0_0_0_2px_color-mix(in_srgb,var(--lq-danger)_55%,transparent)]',
        'data-[disabled]:opacity-55',
        className,
      )}
      render={
        <LiquiGlass
          {...GROUP_GLASS}
          {...glass}
          contentClassName="flex w-full items-center gap-1 pr-1.5 pl-3 text-[13px] text-[var(--lq-text-dim)] lq-nest [--lq-inset:4px] [--lq-item-h:28px]"
        />
      }
    >
      {children}
    </BasePasswordField.Group>
  );
}

export function PasswordFieldInput({ className, ...props }: BasePasswordField.Input.Props) {
  return (
    <BasePasswordField.Input
      {...props}
      className={cn(
        'min-w-0 flex-1 border-none bg-transparent py-[9px] font-[inherit] text-[13px] leading-[18px] text-[var(--lq-text)] outline-none',
        'placeholder:text-[var(--lq-text-dim)]',
        'data-[disabled]:cursor-not-allowed',
        className,
      )}
    />
  );
}

const EyeIcon = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
    <path
      d="M1.75 8s2.25-4.25 6.25-4.25S14.25 8 14.25 8s-2.25 4.25-6.25 4.25S1.75 8 1.75 8Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="8" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const EyeOffIcon = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
    <path
      d="M2.25 2.25 13.75 13.75M6.7 4.02A6.5 6.5 0 0 1 8 3.75c4 0 6.25 4.25 6.25 4.25a11.3 11.3 0 0 1-2.1 2.75M4.3 5.25A11.4 11.4 0 0 0 1.75 8s2.25 4.25 6.25 4.25c.72 0 1.39-.14 2-.37"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function PasswordFieldToggle({
  children,
  className,
  'aria-label': ariaLabel = 'Show password',
  ...props
}: BasePasswordField.Toggle.Props) {
  return (
    <BasePasswordField.Toggle
      aria-label={ariaLabel}
      {...props}
      className={cn(
        'inline-flex size-7 flex-none cursor-default items-center justify-center lq-corner rounded-[var(--lq-item-radius)] text-[var(--lq-text-dim)] outline-none transition-[background-color,color] duration-150',
        'hover:not-data-disabled:bg-[color-mix(in_srgb,var(--lq-highlight)_45%,transparent)] hover:not-data-disabled:text-[var(--lq-text)]',
        'active:not-data-disabled:bg-[color-mix(in_srgb,var(--lq-highlight)_65%,transparent)]',
        'focus-visible:shadow-[0_0_0_2px_var(--lq-accent)]',
        'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40',
        className,
      )}
    >
      {children ?? (
        <>
          <BasePasswordField.ToggleIndicator match="off" className="inline-flex">
            {EyeIcon}
          </BasePasswordField.ToggleIndicator>
          <BasePasswordField.ToggleIndicator match="on" className="inline-flex">
            {EyeOffIcon}
          </BasePasswordField.ToggleIndicator>
        </>
      )}
    </BasePasswordField.Toggle>
  );
}
