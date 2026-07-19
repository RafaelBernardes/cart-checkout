import { Box, Flex, Heading, Stack, Text } from '@chakra-ui/react';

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
        <Box as="dl">
          <Stack gap="4">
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
              gap="4"
              justify="space-between"
              pt="4"
            >
              <Text as="dt" m="0">
                Total
              </Text>
              <Text as="dd" m="0" textAlign="right">
                {formatMoney(totals.total)}
              </Text>
            </Flex>
          </Stack>
        </Box>
      </Stack>
    </SurfacePanel>
  );
}

function SummaryLine({ label, value }: { label: string; value: string }) {
  return (
    <Flex color="brand.mutedForeground" gap="4" justify="space-between">
      <Text as="dt" m="0" minW="0">
        {label}
      </Text>
      <Text as="dd" flexShrink="0" m="0" textAlign="right">
        {value}
      </Text>
    </Flex>
  );
}
