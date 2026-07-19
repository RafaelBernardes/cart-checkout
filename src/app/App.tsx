import { Container, Heading, Stack, Text } from '@chakra-ui/react';

import { CartView } from '../features/cart/components';
import { BrandMark } from '../shared/components';
import { useWhiteLabel } from '../white-label';

export function App() {
  const { brand } = useWhiteLabel();

  return (
    <Container maxW="container.xl" px="brandPage" py="8">
      <Stack gap="brandSection">
        <BrandMark />
        <Stack gap="2">
          <Heading as="h1" size="xl">
            {brand.name}
          </Heading>
          <Text color="brand.mutedForeground">{brand.text.checkoutIntro}</Text>
        </Stack>
        <CartView />
      </Stack>
    </Container>
  );
}
