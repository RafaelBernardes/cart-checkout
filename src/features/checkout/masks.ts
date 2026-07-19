import { onlyDigits } from './validation';

export function maskCpf(value: string): string {
  return onlyDigits(value)
    .slice(0, 11)
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
}

export function maskBrazilianPhone(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);

  if (digits.length <= 10) {
    return digits.replace(/^(\d{2})(\d)/, '($1) $2').replace(/^(\(\d{2}\) \d{4})(\d)/, '$1-$2');
  }

  return digits.replace(/^(\d{2})(\d)/, '($1) $2').replace(/^(\(\d{2}\) \d{5})(\d)/, '$1-$2');
}

export function maskCep(value: string): string {
  return onlyDigits(value)
    .slice(0, 8)
    .replace(/^(\d{5})(\d)/, '$1-$2');
}

export function maskCardNumber(value: string): string {
  return onlyDigits(value)
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function maskCardExpiry(value: string): string {
  const monthInputMatch = /^(\d{4})-(\d{2})$/.exec(value);

  if (monthInputMatch) {
    const year = monthInputMatch[1] ?? '';
    const month = monthInputMatch[2] ?? '';

    return `${month}/${year.slice(-2)}`;
  }

  return onlyDigits(value)
    .slice(0, 4)
    .replace(/^(\d{2})(\d)/, '$1/$2');
}

export function maskCardCvv(value: string): string {
  return onlyDigits(value).slice(0, 4);
}
