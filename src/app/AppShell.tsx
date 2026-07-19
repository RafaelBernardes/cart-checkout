import { Container, Heading, Stack, Text } from '@chakra-ui/react';
import { Navigate, Route, Routes } from 'react-router';

import { CartView } from '../features/cart/components';
import { CheckoutView } from '../features/checkout';
import { BrandMark } from '../shared/components';
import { useWhiteLabel } from '../white-label';

export function AppShell() {
  const { brand } = useWhiteLabel();

  return (
    <Container maxW="container.xl" px="brandPage" py="8">
      <Stack gap="brandSection">
        <Stack as="header" gap="brandSection">
          <BrandMark />
          <Stack gap="2">
            <Heading as="h1" size="xl">
              {brand.name}
            </Heading>
            <Text color="brand.mutedForeground">{brand.text.checkoutIntro}</Text>
          </Stack>
        </Stack>
        <Stack as="main" gap="brandSection">
          <Routes>
            <Route element={<Navigate replace to="/cart" />} path="/" />
            <Route element={<CartView />} path="/cart" />
            <Route element={<CheckoutView />} path="/checkout/:step" />
            <Route element={<Navigate replace to="/cart" />} path="*" />
          </Routes>
        </Stack>
      </Stack>
    </Container>
  );
}
