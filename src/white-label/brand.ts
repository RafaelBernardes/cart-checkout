export type BrandId = 'aurora' | 'brisa';

export interface BrandLogoConfig {
  alt: string;
  mark: string;
}

export interface BrandColorPalette {
  accent: string;
  accentContrast: string;
  background: string;
  border: string;
  muted: string;
  mutedForeground: string;
  primary: string;
  primaryContrast: string;
  surface: string;
  text: string;
}

export interface BrandTypographyConfig {
  body: string;
  heading: string;
}

export interface BrandRadiusConfig {
  field: string;
  interactive: string;
  panel: string;
}

export interface BrandButtonConfig {
  primaryVariant: 'solid' | 'subtle';
}

export interface BrandFieldConfig {
  variant: 'outline' | 'subtle';
}

export interface BrandTextConfig {
  checkoutCta: string;
  checkoutIntro: string;
}

export interface WhiteLabelBrand {
  id: BrandId;
  name: string;
  logo: BrandLogoConfig;
  colors: BrandColorPalette;
  typography: BrandTypographyConfig;
  radii: BrandRadiusConfig;
  spacing: {
    pagePadding: string;
    sectionGap: string;
  };
  buttons: BrandButtonConfig;
  fields: BrandFieldConfig;
  text: BrandTextConfig;
}
