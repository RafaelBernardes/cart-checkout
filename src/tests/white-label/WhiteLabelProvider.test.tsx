import { render, screen } from '@testing-library/react';

import { useWhiteLabel, WhiteLabelProvider } from '@/white-label';

function BrandConsumer() {
  const { brand } = useWhiteLabel();

  return <span>{brand.name}</span>;
}

describe('WhiteLabelProvider', () => {
  it('exposes the selected brand through context', () => {
    render(
      <WhiteLabelProvider brandId="brisa">
        <BrandConsumer />
      </WhiteLabelProvider>,
    );

    expect(screen.getByText('Brisa Market')).toBeInTheDocument();
  });

  it('guards against usage outside the provider', () => {
    expect(() => render(<BrandConsumer />)).toThrow(
      'useWhiteLabel must be used within WhiteLabelProvider.',
    );
  });
});
