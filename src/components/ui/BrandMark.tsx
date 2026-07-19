import { Flex, Text } from '@chakra-ui/react';

import { useWhiteLabel } from '../../white-label';

export function BrandMark() {
  const { brand } = useWhiteLabel();

  return (
    <Flex align="center" gap="3">
      <Flex
        align="center"
        aria-label={brand.logo.alt}
        bg="brand.primary"
        borderRadius="brandInteractive"
        color="brand.primaryContrast"
        fontWeight="bold"
        h="10"
        justify="center"
        minW="10"
      >
        {brand.logo.mark}
      </Flex>
      <Text color="brand.text" fontWeight="semibold">
        {brand.name}
      </Text>
    </Flex>
  );
}
