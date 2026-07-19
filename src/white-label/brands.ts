import { type BrandId, type WhiteLabelBrand } from './brand';

export const demoBrands = {
  aurora: {
    id: 'aurora',
    name: 'Aurora Store',
    logo: {
      alt: 'Aurora Store',
      mark: 'AS',
    },
    colors: {
      accent: '#52525B',
      accentContrast: '#FFFFFF',
      background: '#F7FAFC',
      border: '#CBD5E1',
      muted: '#E2E8F0',
      mutedForeground: '#475569',
      primary: '#111827',
      primaryContrast: '#FFFFFF',
      surface: '#FFFFFF',
      text: '#111827',
    },
    typography: {
      body: 'Inter, system-ui, sans-serif',
      heading: 'Inter, system-ui, sans-serif',
    },
    radii: {
      field: '6px',
      interactive: '6px',
      panel: '8px',
    },
    spacing: {
      pagePadding: '24px',
      sectionGap: '24px',
    },
    buttons: {
      primaryVariant: 'solid',
    },
    fields: {
      variant: 'outline',
    },
    text: {
      checkoutCta: 'Iniciar checkout',
      checkoutIntro: 'Checkout seguro com identidade visual Aurora.',
    },
  },
  brisa: {
    id: 'brisa',
    name: 'Brisa Market',
    logo: {
      alt: 'Brisa Market',
      mark: 'BM',
    },
    colors: {
      accent: '#9333EA',
      accentContrast: '#FFFFFF',
      background: '#F8FAFC',
      border: '#D1D5DB',
      muted: '#F1F5F9',
      mutedForeground: '#4B5563',
      primary: '#B91C1C',
      primaryContrast: '#FFFFFF',
      surface: '#FFFFFF',
      text: '#18181B',
    },
    typography: {
      body: 'Arial, system-ui, sans-serif',
      heading: 'Arial, system-ui, sans-serif',
    },
    radii: {
      field: '2px',
      interactive: '2px',
      panel: '6px',
    },
    spacing: {
      pagePadding: '20px',
      sectionGap: '20px',
    },
    buttons: {
      primaryVariant: 'solid',
    },
    fields: {
      variant: 'subtle',
    },
    text: {
      checkoutCta: 'Finalizar compra',
      checkoutIntro: 'Checkout rapido com identidade visual Brisa.',
    },
  },
} satisfies Record<BrandId, WhiteLabelBrand>;

export const DEFAULT_BRAND_ID: BrandId = 'aurora';

export function getBrand(brandId: BrandId = DEFAULT_BRAND_ID): WhiteLabelBrand {
  return demoBrands[brandId];
}
