import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

import { type WhiteLabelBrand } from './brand';

export function createBrandSystem(brand: WhiteLabelBrand) {
  return createSystem(
    defaultConfig,
    defineConfig({
      cssVarsPrefix: `cart-${brand.id}`,
      globalCss: {
        body: {
          bg: 'brand.background',
          color: 'brand.text',
          fontFamily: 'body',
        },
        '*::selection': {
          bg: 'brand.accent',
          color: 'brand.accentContrast',
        },
        ':focus-visible': {
          outlineColor: 'brand.accent',
          outlineOffset: '2px',
          outlineStyle: 'solid',
          outlineWidth: '2px',
        },
      },
      theme: {
        tokens: {
          colors: {
            brand: {
              accent: { value: brand.colors.accent },
              accentContrast: { value: brand.colors.accentContrast },
              background: { value: brand.colors.background },
              border: { value: brand.colors.border },
              muted: { value: brand.colors.muted },
              mutedForeground: { value: brand.colors.mutedForeground },
              primary: { value: brand.colors.primary },
              primaryContrast: { value: brand.colors.primaryContrast },
              surface: { value: brand.colors.surface },
              text: { value: brand.colors.text },
            },
          },
          fonts: {
            body: { value: brand.typography.body },
            heading: { value: brand.typography.heading },
          },
          radii: {
            brandField: { value: brand.radii.field },
            brandInteractive: { value: brand.radii.interactive },
            brandPanel: { value: brand.radii.panel },
          },
          spacing: {
            brandPage: { value: brand.spacing.pagePadding },
            brandSection: { value: brand.spacing.sectionGap },
          },
        },
      },
    }),
  );
}
