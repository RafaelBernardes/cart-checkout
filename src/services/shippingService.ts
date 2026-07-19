import { type BrazilianAddress, type ShippingOption } from '../domain';

export interface ShippingService {
  getShippingOptions(cartId: string, address: BrazilianAddress): Promise<ShippingOption[]>;
}
