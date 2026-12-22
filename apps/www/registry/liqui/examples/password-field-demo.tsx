'use client';

import { Field, FieldDescription, FieldLabel } from '@/registry/liqui/ui/field';
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/registry/liqui/ui/password-field';

export default function PasswordFieldDemo() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordField>
          <PasswordFieldGroup>
            <PasswordFieldInput
              defaultValue="liquid-glass-2026"
              placeholder="Enter password"
            />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
        <FieldDescription>
          Submitting the form hides the value again automatically.
        </FieldDescription>
      </Field>
    </div>
  );
}
