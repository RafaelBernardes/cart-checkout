import { Button, Field, Flex, Input } from '@chakra-ui/react';
import { type SyntheticEvent } from 'react';

interface CouponFormProps {
  couponCode: string;
  hasCoupon: boolean;
  onApply: () => void;
  onChange: (couponCode: string) => void;
  onRemove: () => void;
}

export function CouponForm({
  couponCode,
  hasCoupon,
  onApply,
  onChange,
  onRemove,
}: CouponFormProps) {
  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply();
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field.Root>
        <Field.Label>Cupom de desconto</Field.Label>
        <Flex direction={{ base: 'column', sm: 'row' }} gap="2">
          <Input
            autoComplete="off"
            borderRadius="brandField"
            name="couponCode"
            onChange={(event) => {
              onChange(event.target.value);
            }}
            placeholder="BEMVINDO10"
            value={couponCode}
          />
          <Button borderRadius="brandInteractive" type="submit" variant="outline">
            Aplicar
          </Button>
          {hasCoupon ? (
            <Button
              borderRadius="brandInteractive"
              onClick={onRemove}
              type="button"
              variant="ghost"
            >
              Remover
            </Button>
          ) : null}
        </Flex>
      </Field.Root>
    </form>
  );
}
