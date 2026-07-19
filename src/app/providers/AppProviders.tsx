import { type ReactNode } from 'react';

import { CartProvider } from '../../features/cart';
import { type BrandId, WhiteLabelProvider } from '../../white-label';

interface AppProvidersProps {
  brandId?: BrandId;
  children: ReactNode;
}

export function AppProviders({ brandId, children }: AppProvidersProps) {
  if (brandId) {
    return (
      <WhiteLabelProvider brandId={brandId}>
        <CartProvider>{children}</CartProvider>
      </WhiteLabelProvider>
    );
  }

  return (
    <WhiteLabelProvider>
      <CartProvider>{children}</CartProvider>
    </WhiteLabelProvider>
  );
}
