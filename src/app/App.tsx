import { Button, Container, Heading, Stack, Text } from '@chakra-ui/react';

export function App() {
  return (
    <Container maxW="container.md" py="12">
      <Stack gap="6">
        <Stack gap="2">
          <Heading as="h1" size="xl">
            Cart Checkout
          </Heading>
          <Text color="fg.muted">
            Fundacao React, TypeScript e Chakra UI pronta para o checkout white-label.
          </Text>
        </Stack>
        <Button alignSelf="flex-start">Iniciar checkout</Button>
      </Stack>
    </Container>
  );
}
