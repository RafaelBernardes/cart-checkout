import { Box, Button, Flex, Heading, Image, Stack, Text } from '@chakra-ui/react';

import { type CartItem, formatMoney } from '../../../domain';
import { AvailabilityBadge } from './AvailabilityBadge';

interface CartItemRowProps {
  item: CartItem;
  onRemove: (itemId: string) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
}

export function CartItemRow({ item, onRemove, onUpdateQuantity }: CartItemRowProps) {
  const attributes = item.product.variant.attributes
    .map((attribute) => `${attribute.label}: ${attribute.value}`)
    .join(' / ');

  return (
    <Flex
      borderColor="brand.border"
      borderTopWidth="1px"
      direction={{ base: 'column', sm: 'row' }}
      gap="4"
      py="5"
    >
      <Image
        alt={item.product.image.alt}
        aspectRatio="1"
        borderRadius="brandPanel"
        fit="cover"
        src={item.product.image.url}
        w={{ base: 'min(100%, 160px)', sm: '112px' }}
      />
      <Stack flex="1" gap="3">
        <Flex align="flex-start" gap="3" justify="space-between">
          <Stack gap="1">
            <Heading as="h3" color="brand.text" size="sm">
              {item.product.name}
            </Heading>
            <Text color="brand.mutedForeground" fontSize="sm">
              {item.product.variant.name}
            </Text>
            <Text color="brand.mutedForeground" fontSize="sm">
              {attributes}
            </Text>
          </Stack>
          <AvailabilityBadge availability={item.product.availability} />
        </Flex>

        <Flex
          align={{ base: 'stretch', sm: 'center' }}
          direction={{ base: 'column', sm: 'row' }}
          gap="4"
        >
          <Stack flex="1" gap="0">
            <Text color="brand.text" fontWeight="semibold">
              {formatMoney(item.product.unitPrice)}
            </Text>
            {item.product.previousUnitPrice ? (
              <Text color="brand.mutedForeground" fontSize="sm" textDecoration="line-through">
                {formatMoney(item.product.previousUnitPrice)}
              </Text>
            ) : null}
          </Stack>

          <Flex align="center" gap="2">
            <Button
              aria-label={`Diminuir quantidade de ${item.product.name}`}
              borderRadius="brandInteractive"
              h="11"
              minW="10"
              onClick={() => {
                onUpdateQuantity(item.id, item.quantity - 1);
              }}
              variant="outline"
            >
              -
            </Button>
            <Box
              aria-label={`Quantidade de ${item.product.name}`}
              as="output"
              borderColor="brand.border"
              borderRadius="brandField"
              borderWidth="1px"
              minW="12"
              px="3"
              py="2"
              textAlign="center"
            >
              {item.quantity}
            </Box>
            <Button
              aria-label={`Aumentar quantidade de ${item.product.name}`}
              borderRadius="brandInteractive"
              h="11"
              minW="10"
              onClick={() => {
                onUpdateQuantity(item.id, item.quantity + 1);
              }}
              variant="outline"
            >
              +
            </Button>
          </Flex>

          <Stack align={{ base: 'stretch', sm: 'flex-end' }} gap="2">
            <Text color="brand.text" fontWeight="semibold">
              {formatMoney(item.lineTotal)}
            </Text>
            <Button
              aria-label={`Remover ${item.product.name} do carrinho`}
              colorPalette="red"
              onClick={() => {
                onRemove(item.id);
              }}
              size="sm"
              variant="ghost"
            >
              Remover
            </Button>
          </Stack>
        </Flex>
      </Stack>
    </Flex>
  );
}
