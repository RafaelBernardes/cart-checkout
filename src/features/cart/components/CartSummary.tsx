import { Flex, Heading, Stack, Text } from '@chakra-ui/react';

import { type CartTotals, type Coupon, formatMoney } from '../../../domain';
import { SurfacePanel } from '../../../shared/components';

interface CartSummaryProps {
  coupon: Coupon | undefined;
  totals: CartTotals;
}

export function CartSummary({ coupon, totals }: CartSummaryProps) {
  const couponDiscount = totals.discountTotal.amountInMinorUnits > 0 ? coupon : undefined;

  return (
    <SurfacePanel>
      <Stack gap="4">
        <Heading as="h2" size="md">
          Resumo do pedido
        </Heading>
        <SummaryLine label="Subtotal" value={formatMoney(totals.subtotal)} />
        {couponDiscount ? (
          <SummaryLine
            label={`Cupom ${couponDiscount.code} (${couponDiscount.label})`}
            value={`-${formatMoney(totals.discountTotal)}`}
          />
        ) : (
          <SummaryLine label="Descontos" value={`-${formatMoney(totals.discountTotal)}`} />
        )}
        <SummaryLine label="Frete" value={formatMoney(totals.shippingTotal)} />
        <Flex
          borderColor="brand.border"
          borderTopWidth="1px"
          color="brand.text"
          fontSize="lg"
          fontWeight="bold"
          justify="space-between"
          pt="4"
        >
          <Text>Total</Text>
          <Text>{formatMoney(totals.total)}</Text>
        </Flex>
      </Stack>
    </SurfacePanel>
  );
}

function SummaryLine({ label, value }: { label: string; value: string }) {
  return (
    <Flex color="brand.mutedForeground" justify="space-between">
      <Text>{label}</Text>
      <Text>{value}</Text>
    </Flex>
  );
}
