import { type Money } from './money';

export interface ShippingOption {
  id: string;
  name: string;
  description: string;
  price: Money;
  estimatedBusinessDays: {
    min: number;
    max: number;
  };
}
