import { Button, type ButtonProps } from '@chakra-ui/react';

import { useWhiteLabel } from '../../white-label';

export function PrimaryButton(props: ButtonProps) {
  const { brand } = useWhiteLabel();

  return (
    <Button
      bg="brand.primary"
      borderRadius="brandInteractive"
      color="brand.primaryContrast"
      variant={brand.buttons.primaryVariant}
      _hover={{ bg: 'brand.accent' }}
      {...props}
    />
  );
}
