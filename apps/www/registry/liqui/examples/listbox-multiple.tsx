'use client';

import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/registry/liqui/ui/listbox';

export default function ListboxMultiple() {
  return (
    <div className="w-64">
      <Listbox multiple defaultValue={['refraction', 'specular']}>
        <ListboxLabel>Optical layers</ListboxLabel>
        <ListboxList>
          <ListboxItem value="refraction">Refraction</ListboxItem>
          <ListboxItem value="frost">Frost blur</ListboxItem>
          <ListboxItem value="specular">Specular rim</ListboxItem>
          <ListboxItem value="dispersion">Chromatic dispersion</ListboxItem>
        </ListboxList>
      </Listbox>
    </div>
  );
}
