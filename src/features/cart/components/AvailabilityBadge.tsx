import { Badge } from '@chakra-ui/react';

import { type ProductAvailability } from '../../../domain';

const availabilityLabel: Record<ProductAvailability, string> = {
  available: 'Disponivel',
  limited: 'Poucas unidades',
  unavailable: 'Indisponivel',
};

export function AvailabilityBadge({ availability }: { availability: ProductAvailability }) {
  return (
    <Badge
      borderRadius="brandInteractive"
      colorPalette={availability === 'unavailable' ? 'red' : 'gray'}
    >
      {availabilityLabel[availability]}
    </Badge>
  );
}
