import { render, screen } from '@testing-library/react';

import { WhiteLabelProvider } from '../../../white-label';
import { CheckoutStepProgress } from './CheckoutStepProgress';

describe('CheckoutStepProgress', () => {
  const originalMatchMedia = window.matchMedia;
  const originalScrollIntoViewDescriptor = Object.getOwnPropertyDescriptor(
    Element.prototype,
    'scrollIntoView',
  );
  const scrollIntoViewMock = vi.fn();

  beforeEach(() => {
    scrollIntoViewMock.mockClear();
    Element.prototype.scrollIntoView = scrollIntoViewMock;
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
    });
  });

  afterEach(() => {
    if (originalScrollIntoViewDescriptor) {
      Object.defineProperty(Element.prototype, 'scrollIntoView', originalScrollIntoViewDescriptor);
    } else {
      Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
    }

    window.matchMedia = originalMatchMedia;
  });

  it('scrolls the current step into view when rendered', () => {
    render(
      <WhiteLabelProvider>
        <CheckoutStepProgress currentStep="payment" />
      </WhiteLabelProvider>,
    );

    expect(screen.getByText('Pagamento').closest('li')).toHaveAttribute('aria-current', 'step');
    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  });
});
