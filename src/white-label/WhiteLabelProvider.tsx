import { ChakraProvider } from '@chakra-ui/react';
import { type ReactNode, useMemo } from 'react';

import { type BrandId } from './brand';
import { DEFAULT_BRAND_ID, getBrand } from './brands';
import { createBrandSystem } from './system';
import { WhiteLabelContext } from './whiteLabelContext';

interface WhiteLabelProviderProps {
  brandId?: BrandId;
  children: ReactNode;
}

export function WhiteLabelProvider({
  brandId = DEFAULT_BRAND_ID,
  children,
}: WhiteLabelProviderProps) {
  const brand = getBrand(brandId);
  const system = useMemo(() => createBrandSystem(brand), [brand]);

  return (
    <WhiteLabelContext.Provider value={{ brand }}>
      <ChakraProvider value={system}>{children}</ChakraProvider>
    </WhiteLabelContext.Provider>
  );
}
