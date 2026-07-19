import { Box, type BoxProps } from '@chakra-ui/react';

export function SurfacePanel(props: BoxProps) {
  return (
    <Box
      bg="brand.surface"
      borderColor="brand.border"
      borderRadius="brandPanel"
      borderWidth="1px"
      p="brandSection"
      {...props}
    />
  );
}
