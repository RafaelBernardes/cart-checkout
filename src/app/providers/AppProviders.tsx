import { type ReactNode } from 'react';

import { getRuntimeConfig } from '../../config';
import { CartProvider } from '../../pages/cart';
import { type BrandId, WhiteLabelProvider } from '../../white-label';

interface AppProvidersProps {
  brandId?: BrandId;
  children: ReactNode;
}

export function AppProviders({ brandId, children }: AppProvidersProps) {
  const runtimeConfig = getRuntimeConfig();
  const resolvedBrandId = brandId ?? runtimeConfig.brandId;

  return (
    <WhiteLabelProvider brandId={resolvedBrandId}>
      <CartProvider>{children}</CartProvider>
    </WhiteLabelProvider>
  );
}
