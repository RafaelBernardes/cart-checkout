import { type ReactNode } from 'react';

import { type BrandId, WhiteLabelProvider } from '../../white-label';

interface AppProvidersProps {
  brandId?: BrandId;
  children: ReactNode;
}

export function AppProviders({ brandId, children }: AppProvidersProps) {
  if (brandId) {
    return <WhiteLabelProvider brandId={brandId}>{children}</WhiteLabelProvider>;
  }

  return <WhiteLabelProvider>{children}</WhiteLabelProvider>;
}
