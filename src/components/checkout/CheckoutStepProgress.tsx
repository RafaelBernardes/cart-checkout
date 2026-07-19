import { Box, Flex, Text } from '@chakra-ui/react';
import { useEffect, useRef } from 'react';

import {
  type CheckoutStepId,
  checkoutSteps,
  getCheckoutStepIndex,
} from '../../pages/checkout/checkoutSteps';

interface CheckoutStepProgressProps {
  currentStep: CheckoutStepId;
}

export function CheckoutStepProgress({ currentStep }: CheckoutStepProgressProps) {
  const currentIndex = getCheckoutStepIndex(currentStep);
  const stepRefs = useRef<Record<CheckoutStepId, HTMLElement | null>>({
    customer: null,
    payment: null,
    review: null,
    shipping: null,
  });

  useEffect(() => {
    const currentStepElement = stepRefs.current[currentStep];

    if (!currentStepElement) {
      return;
    }

    if (typeof currentStepElement.scrollIntoView !== 'function') {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    currentStepElement.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [currentStep]);

  return (
    <Flex aria-label="Etapas do checkout" as="ol" gap="6" overflowX="auto" px="5" pb="1">
      {checkoutSteps.map((step, index) => {
        const status =
          index < currentIndex ? 'Concluida' : index === currentIndex ? 'Atual' : 'Pendente';

        return (
          <Flex
            align="center"
            aria-current={index === currentIndex ? 'step' : undefined}
            as="li"
            color={index <= currentIndex ? 'brand.text' : 'brand.mutedForeground'}
            gap="3"
            key={step.id}
            minW="max-content"
            ref={(element) => {
              stepRefs.current[step.id] = element;
            }}
          >
            <Box
              alignItems="center"
              bg={index <= currentIndex ? 'brand.primary' : 'brand.muted'}
              borderRadius="full"
              color={index <= currentIndex ? 'brand.primaryContrast' : 'brand.mutedForeground'}
              display="flex"
              fontSize="xs"
              fontWeight="bold"
              h="8"
              justifyContent="center"
              w="8"
            >
              {index < currentIndex ? 'OK' : index + 1}
            </Box>
            <Box>
              <Text fontSize="sm" fontWeight="semibold">
                {step.label}
              </Text>
              <Text color="brand.mutedForeground" fontSize="xs">
                {status}
              </Text>
            </Box>
          </Flex>
        );
      })}
    </Flex>
  );
}
