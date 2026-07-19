import { Box, Flex, Text } from '@chakra-ui/react';
import { type ReactNode } from 'react';

interface OptionCardProps {
  checked: boolean;
  children: ReactNode;
  expandedContent?: ReactNode;
  name: string;
  onChange: () => void;
  value: string;
}

export function OptionCard({
  checked,
  children,
  expandedContent,
  name,
  onChange,
  value,
}: OptionCardProps) {
  return (
    <Box
      borderColor={checked ? 'brand.primary' : 'brand.border'}
      borderRadius="brandPanel"
      borderWidth="1px"
      p="4"
    >
      <Flex as="label" align="flex-start" cursor="pointer" gap="3">
        <input checked={checked} name={name} onChange={onChange} type="radio" value={value} />
        <Text as="span" color="brand.text">
          {children}
        </Text>
      </Flex>
      {checked && expandedContent ? (
        <Box borderTopColor="brand.border" borderTopWidth="1px" mt="4" pt="4">
          {expandedContent}
        </Box>
      ) : null}
    </Box>
  );
}
