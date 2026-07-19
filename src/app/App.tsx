import { Container, Heading, Stack, Text } from '@chakra-ui/react';

import { BrandMark, PrimaryButton, SurfacePanel } from '../shared/components';
import { useWhiteLabel } from '../white-label';

export function App() {
  const { brand } = useWhiteLabel();

  return (
    <Container maxW="container.md" px="brandPage" py="12">
      <Stack gap="brandSection">
        <BrandMark />
        <Stack gap="2">
          <Heading as="h1" size="xl">
            {brand.name}
          </Heading>
          <Text color="brand.mutedForeground">{brand.text.checkoutIntro}</Text>
        </Stack>
        <SurfacePanel>
          <Text color="brand.text">
            Fundacao React, TypeScript e Chakra UI pronta para carrinho e checkout white-label.
          </Text>
        </SurfacePanel>
        <PrimaryButton alignSelf="flex-start">{brand.text.checkoutCta}</PrimaryButton>
      </Stack>
    </Container>
  );
}
