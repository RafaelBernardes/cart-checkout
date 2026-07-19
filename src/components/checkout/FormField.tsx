import { Field, Input } from '@chakra-ui/react';
import { type ChangeEvent } from 'react';
import { type UseFormRegisterReturn } from 'react-hook-form';

interface FormFieldProps {
  autoComplete: string | undefined;
  error: string | undefined;
  inputMode?: 'email' | 'numeric' | 'search' | 'tel' | 'text' | 'url';
  label: string;
  mask?: (value: string) => string;
  maxLength?: number;
  registration: UseFormRegisterReturn;
  type?: string;
}

export function FormField({
  autoComplete,
  error,
  inputMode,
  label,
  mask,
  maxLength,
  registration,
  type = 'text',
}: FormFieldProps) {
  const { onChange, ...inputRegistration } = registration;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (mask) {
      event.target.value = mask(event.target.value);
    }

    void onChange(event);
  }

  return (
    <Field.Root invalid={Boolean(error)}>
      <Field.Label>{label}</Field.Label>
      <Input
        autoComplete={autoComplete}
        borderRadius="brandField"
        inputMode={inputMode}
        maxLength={maxLength}
        type={type}
        {...inputRegistration}
        onChange={handleChange}
      />
      {error ? <Field.ErrorText>{error}</Field.ErrorText> : null}
    </Field.Root>
  );
}
