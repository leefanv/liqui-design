'use client';

import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectGroupLabel,
  SelectInput,
  SelectItem,
  SelectList,
  SelectSection,
  SelectTrigger,
  SelectValue,
} from '@/registry/liqui/ui/select';

const SECTIONS = [
  {
    label: 'Americas',
    items: [
      { value: 'America/Los_Angeles', label: 'Pacific Time (Los Angeles)' },
      { value: 'America/Denver', label: 'Mountain Time (Denver)' },
      { value: 'America/New_York', label: 'Eastern Time (New York)' },
      { value: 'America/Sao_Paulo', label: 'Brasília Time (São Paulo)' },
    ],
  },
  {
    label: 'Europe',
    items: [
      { value: 'Europe/London', label: 'Greenwich Mean Time (London)' },
      { value: 'Europe/Berlin', label: 'Central European Time (Berlin)' },
      { value: 'Europe/Stockholm', label: 'Central European Time (Stockholm)' },
    ],
  },
  {
    label: 'Asia & Pacific',
    items: [
      { value: 'Asia/Shanghai', label: 'China Standard Time (Shanghai)' },
      { value: 'Asia/Tokyo', label: 'Japan Standard Time (Tokyo)' },
      { value: 'Australia/Sydney', label: 'Australian Eastern Time (Sydney)' },
    ],
  },
] as const;

const ALL_ITEMS = SECTIONS.flatMap((section) => [...section.items]);

export default function SelectFilter() {
  return (
    <SelectFilterProvider>
      <Select items={ALL_ITEMS} defaultValue="America/Los_Angeles">
        <SelectTrigger className="w-64">
          <SelectValue placeholder="Choose a time zone" />
        </SelectTrigger>
        <SelectContent className="w-64">
          <SelectInput aria-label="Search time zones" placeholder="Search time zones" />
          <SelectEmpty>No matching time zones.</SelectEmpty>
          <SelectList>
            {SECTIONS.map((section) => (
              <SelectSection key={section.label}>
                <SelectGroupLabel>{section.label}</SelectGroupLabel>
                {section.items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectSection>
            ))}
          </SelectList>
        </SelectContent>
      </Select>
    </SelectFilterProvider>
  );
}
