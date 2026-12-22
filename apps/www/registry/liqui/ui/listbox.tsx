'use client';

import { ListboxPreview as BaseListbox } from '@base-ui/react/listbox';
import { LiquiGlass, type LiquiGlassProps } from '@liqui-design/glass';

import { cn } from '@/lib/utils';

/**
 * liqui Listbox — an always-visible list of selectable options on a single
 * glass surface.
 *
 * Built on Base UI 1.10's `Listbox` (preview). Unlike [Select](/docs/components/select),
 * the list is inline rather than portalled into a floating popup, so the
 * surface omits `elevated` and keeps the same 12px radius and concentric
 * item corners as a menu or select list.
 *
 * Selected rows fill with `--lq-accent` and show a check mark, while keyboard
 * focus (`data-highlighted`) draws a subtle highlight wash or inner focus ring
 * so moving through the list stays legible even over already-selected items.
 */

const LIST_GLASS = {
  radius: 12,
  blur: 1,
  refraction: 110,
  bezel: 20,
} satisfies Partial<LiquiGlassProps>;

export const Listbox = BaseListbox.Root;
export const ListboxGroup = BaseListbox.Group;

export function ListboxLabel({ className, ...props }: BaseListbox.Label.Props) {
  return (
    <BaseListbox.Label
      {...props}
      className={cn('mb-1.5 block text-[13px] font-medium text-[var(--lq-text)]', className)}
    />
  );
}

export function ListboxList({
  glass,
  className,
  children,
  ...props
}: BaseListbox.List.Props & { glass?: Partial<LiquiGlassProps> }) {
  return (
    <BaseListbox.List
      {...props}
      className={cn(
        'group w-full outline-none transition-shadow duration-150',
        'focus-visible:shadow-[0_0_0_3.5px_color-mix(in_srgb,var(--lq-accent)_50%,transparent)]',
        'data-[disabled]:opacity-55',
        className,
      )}
      render={
        <LiquiGlass
          {...LIST_GLASS}
          {...glass}
          contentClassName="flex flex-col gap-0.5 overflow-y-auto overscroll-contain p-1.5 lq-nest [--lq-inset:6px] [--lq-item-h:28px] group-data-[orientation=horizontal]:flex-row"
        />
      }
    >
      {children}
    </BaseListbox.List>
  );
}

const CheckIcon = (
  <svg viewBox="0 0 12 12" width="11" height="11" fill="none" aria-hidden>
    <path
      d="M2 6.5 4.8 9.2 10 3.2"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const itemClass =
  'group/item flex cursor-default select-none items-center gap-2 lq-corner rounded-[var(--lq-item-radius)] min-h-7 py-1 pr-2.5 pl-1.5 text-[13px] leading-[18px] font-medium text-[var(--lq-text)] outline-none transition-[background-color,color,box-shadow] duration-100 hover:not-data-[disabled]:not-data-[selected]:bg-[color-mix(in_srgb,var(--lq-highlight)_40%,transparent)] data-[highlighted]:not-data-[selected]:bg-[color-mix(in_srgb,var(--lq-highlight)_55%,transparent)] data-[selected]:bg-[var(--lq-accent)] data-[selected]:text-white data-[selected]:data-[highlighted]:shadow-[inset_0_0_0_2px_rgba(255,255,255,0.65)] data-[disabled]:cursor-not-allowed data-[disabled]:text-[var(--lq-text-dim)] data-[disabled]:opacity-60';

export function ListboxItem({ children, className, ...props }: BaseListbox.Item.Props) {
  return (
    <BaseListbox.Item {...props} className={cn(itemClass, className)}>
      <span className="inline-flex w-4 flex-none items-center justify-center text-[var(--lq-text)] group-data-[selected]/item:text-white">
        <BaseListbox.ItemIndicator className="inline-flex transition-[opacity,transform] duration-100 data-[ending-style]:scale-[0.6] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.6] data-[starting-style]:opacity-0">
          {CheckIcon}
        </BaseListbox.ItemIndicator>
      </span>
      <span className="truncate">{children}</span>
    </BaseListbox.Item>
  );
}

export function ListboxGroupLabel({ className, ...props }: BaseListbox.GroupLabel.Props) {
  return (
    <BaseListbox.GroupLabel
      {...props}
      className={cn(
        'px-2 pt-[6px] pb-1 text-[13px] leading-4 font-bold text-[var(--lq-text-dim)]',
        className,
      )}
    />
  );
}
