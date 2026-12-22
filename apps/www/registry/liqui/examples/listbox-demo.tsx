'use client';

import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/registry/liqui/ui/listbox';

export default function ListboxDemo() {
  return (
    <div className="w-64">
      <Listbox defaultValue="classic">
        <ListboxLabel>Glass finish</ListboxLabel>
        <ListboxList>
          <ListboxGroup>
            <ListboxGroupLabel>Refracting</ListboxGroupLabel>
            <ListboxItem value="classic">Classic</ListboxItem>
            <ListboxItem value="prism">Prism</ListboxItem>
          </ListboxGroup>
          <ListboxGroup>
            <ListboxGroupLabel>Fallback</ListboxGroupLabel>
            <ListboxItem value="frost">Frost</ListboxItem>
            <ListboxItem value="clear">Clear</ListboxItem>
            <ListboxItem value="solid" disabled>
              Opaque (unavailable)
            </ListboxItem>
          </ListboxGroup>
        </ListboxList>
      </Listbox>
    </div>
  );
}
