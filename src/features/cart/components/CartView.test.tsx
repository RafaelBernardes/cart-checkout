import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';

import { MOCK_CART_ID, MockCartService } from '../../../adapters/mock';
import { WhiteLabelProvider } from '../../../white-label';
import { CartProvider } from '../CartProvider';
import { CartView } from './CartView';

function renderCart(service = new MockCartService({ latencyMs: 0 })) {
  render(
    <WhiteLabelProvider>
      <MemoryRouter>
        <CartProvider service={service} storage={localStorage}>
          <CartView />
        </CartProvider>
      </MemoryRouter>
    </WhiteLabelProvider>,
  );
}

describe('CartView', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders cart items and totals from the cart service', async () => {
    renderCart();

    expect(screen.getByRole('status')).toHaveTextContent('Carregando carrinho...');

    expect(await screen.findByRole('heading', { name: 'Carrinho' })).toBeInTheDocument();
    expect(screen.getByText('Mochila urbana impermeavel')).toBeInTheDocument();
    expect(screen.getByLabelText('Cupom de desconto')).toHaveAttribute('name', 'couponCode');
    expect(screen.getByText(/455,60/)).toBeInTheDocument();
  });

  it('updates quantity and applies the mock coupon', async () => {
    const user = userEvent.setup();
    renderCart();

    await screen.findByText('Mochila urbana impermeavel');
    await user.click(screen.getByRole('button', { name: /aumentar quantidade de mochila/i }));

    await waitFor(() => {
      expect(screen.getByText(/715,50/)).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText('Cupom de desconto'), 'BEMVINDO10');
    await user.click(screen.getByRole('button', { name: 'Aplicar' }));

    await waitFor(() => {
      expect(screen.getByText(/645,54/)).toBeInTheDocument();
    });
    expect(screen.getByText('Cupom BEMVINDO10 (10% de desconto)')).toBeInTheDocument();
    expect(screen.queryByText('Descontos')).not.toBeInTheDocument();
    expect(screen.getAllByText(/-.*69,96/)).toHaveLength(1);
  });

  it('renders the empty state', async () => {
    renderCart(new MockCartService({ latencyMs: 0, scenario: 'empty' }));

    expect(
      await screen.findByRole('heading', { name: 'Seu carrinho esta vazio' }),
    ).toBeInTheDocument();
  });

  it('renders a recoverable error state', async () => {
    renderCart(new MockCartService({ latencyMs: 0, scenario: 'error' }));

    expect(
      await screen.findByRole('heading', { name: 'Nao foi possivel carregar o carrinho' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tentar novamente' })).toBeInTheDocument();
  });

  it('persists cart updates in local storage', async () => {
    const user = userEvent.setup();
    renderCart();

    await screen.findByText('Mochila urbana impermeavel');
    const removeButtons = screen.getAllByRole('button', { name: /remover .* do carrinho/i });
    const firstRemoveButton = removeButtons.at(0);

    if (!firstRemoveButton) {
      throw new Error('Expected at least one remove button.');
    }

    await user.click(firstRemoveButton);

    await waitFor(() => {
      expect(localStorage.getItem(`cart-checkout:cart:${MOCK_CART_ID}`)).toContain(
        'Camiseta algodao premium',
      );
    });
  });
});
