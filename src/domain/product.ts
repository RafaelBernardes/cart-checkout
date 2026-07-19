import { type Money } from './money';

export type ProductAvailability = 'available' | 'limited' | 'unavailable';

export interface ProductImage {
  alt: string;
  url: string;
}

export interface ProductAttribute {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  attributes: ProductAttribute[];
}

export interface CartProduct {
  id: string;
  name: string;
  image: ProductImage;
  variant: ProductVariant;
  unitPrice: Money;
  previousUnitPrice?: Money;
  availability: ProductAvailability;
}
