import { createContext, useContext } from 'react';

import { type WhiteLabelBrand } from './brand';

export interface WhiteLabelContextValue {
  brand: WhiteLabelBrand;
}

export const WhiteLabelContext = createContext<WhiteLabelContextValue | null>(null);

export function useWhiteLabel(): WhiteLabelContextValue {
  const context = useContext(WhiteLabelContext);

  if (!context) {
    throw new Error('useWhiteLabel must be used within WhiteLabelProvider.');
  }

  return context;
}
