const BRAZILIAN_STATES = new Set([
  'AC',
  'AL',
  'AP',
  'AM',
  'BA',
  'CE',
  'DF',
  'ES',
  'GO',
  'MA',
  'MT',
  'MS',
  'MG',
  'PA',
  'PB',
  'PR',
  'PE',
  'PI',
  'RJ',
  'RN',
  'RS',
  'RO',
  'RR',
  'SC',
  'SP',
  'SE',
  'TO',
]);

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function isValidCpf(value: string): boolean {
  const cpf = onlyDigits(value);

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  const digits = cpf.split('').map(Number);
  const firstCheckDigit = calculateCpfCheckDigit(digits.slice(0, 9));
  const secondCheckDigit = calculateCpfCheckDigit([...digits.slice(0, 9), firstCheckDigit]);

  return digits[9] === firstCheckDigit && digits[10] === secondCheckDigit;
}

export function isValidBrazilianPhone(value: string): boolean {
  const phone = onlyDigits(value);

  return (phone.length === 10 || phone.length === 11) && !/^(\d)\1+$/.test(phone);
}

export function isValidCep(value: string): boolean {
  return /^\d{5}-?\d{3}$/.test(value);
}

export function isValidBrazilianState(value: string): boolean {
  return BRAZILIAN_STATES.has(value.trim().toUpperCase());
}

function calculateCpfCheckDigit(digits: number[]): number {
  const sum = digits.reduce(
    (total, digit, index) => total + digit * (digits.length + 1 - index),
    0,
  );
  const remainder = (sum * 10) % 11;

  return remainder === 10 ? 0 : remainder;
}
