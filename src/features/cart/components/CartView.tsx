import { Button, Grid, Heading, Stack, Text } from '@chakra-ui/react';
import { useNavigate } from 'react-router';

import { PrimaryButton, SurfacePanel } from '../../../shared/components';
import { useCart } from '../cartContext';
import { CartItemRow } from './CartItemRow';
import { CartSummary } from './CartSummary';
import { CouponForm } from './CouponForm';

export function CartView() {
  const cart = useCart();
  const navigate = useNavigate();

  if (cart.status === 'loading' || cart.status === 'idle') {
    return (
      <SurfacePanel role="status">
        <Text>Carregando carrinho...</Text>
      </SurfacePanel>
    );
  }

  if (cart.status === 'error') {
    return (
      <SurfacePanel role="alert">
        <Stack gap="4">
          <Heading as="h2" size="md">
            Nao foi possivel carregar o carrinho
          </Heading>
          <Text color="brand.mutedForeground">{cart.errorMessage}</Text>
          <Button
            alignSelf="flex-start"
            onClick={() => {
              void cart.retry();
            }}
            variant="outline"
          >
            Tentar novamente
          </Button>
        </Stack>
      </SurfacePanel>
    );
  }

  if (!cart.cart || cart.status === 'empty') {
    return (
      <SurfacePanel>
        <Stack gap="2">
          <Heading as="h2" size="md">
            Seu carrinho esta vazio
          </Heading>
          <Text color="brand.mutedForeground">Adicione produtos para continuar o checkout.</Text>
        </Stack>
      </SurfacePanel>
    );
  }

  return (
    <Grid gap="brandSection" templateColumns={{ base: '1fr', lg: 'minmax(0, 1fr) 360px' }}>
      <SurfacePanel>
        <Stack gap="5">
          <Stack gap="1">
            <Heading as="h2" size="lg">
              Carrinho
            </Heading>
            <Text color="brand.mutedForeground">{cart.cart.items.length} item(ns) no carrinho</Text>
          </Stack>

          <Stack gap="0">
            {cart.cart.items.map((item) => (
              <CartItemRow
                item={item}
                key={item.id}
                onRemove={(itemId) => {
                  void cart.removeItem(itemId);
                }}
                onUpdateQuantity={(itemId, quantity) => {
                  void cart.updateQuantity(itemId, quantity);
                }}
              />
            ))}
          </Stack>
        </Stack>
      </SurfacePanel>

      <Stack alignSelf="start" gap="brandSection">
        <CartSummary coupon={cart.cart.coupon} totals={cart.cart.totals} />
        <SurfacePanel>
          <Stack gap="4">
            <CouponForm
              couponCode={cart.couponCode}
              hasCoupon={Boolean(cart.cart.coupon)}
              onApply={() => {
                void cart.applyCoupon();
              }}
              onChange={(couponCode) => {
                cart.setCouponCode(couponCode);
              }}
              onRemove={() => {
                void cart.clearCoupon();
              }}
            />
            {cart.errorMessage ? (
              <Text color="red.600" role="alert">
                {cart.errorMessage}
              </Text>
            ) : null}
            <PrimaryButton
              onClick={() => {
                void navigate('/checkout/customer');
              }}
            >
              Continuar para checkout
            </PrimaryButton>
          </Stack>
        </SurfacePanel>
      </Stack>
    </Grid>
  );
}
