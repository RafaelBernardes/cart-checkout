import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';

import {
  MockCartService,
  MockCheckoutService,
  MockOrderService,
  MockPaymentService,
  MockShippingService,
} from '@/adapters/mock';
import { CheckoutView } from '@/components/checkout';
import { CartProvider } from '@/pages/cart';
import { type CheckoutServices } from '@/pages/checkout/checkoutServiceFactory';
import { WhiteLabelProvider } from '@/white-label';

const checkoutServices: CheckoutServices = {
  checkoutService: new MockCheckoutService({ latencyMs: 0 }),
  orderService: new MockOrderService({ latencyMs: 0 }),
  paymentService: new MockPaymentService({ latencyMs: 0 }),
  shippingService: new MockShippingService({ latencyMs: 0 }),
};

function renderCheckout(initialEntry = '/checkout/customer') {
  render(
    <WhiteLabelProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <CartProvider service={new MockCartService({ latencyMs: 0 })} storage={localStorage}>
          <Routes>
            <Route element={<CheckoutView services={checkoutServices} />} path="/checkout/:step" />
            <Route element={<div>Carrinho route</div>} path="/cart" />
          </Routes>
        </CartProvider>
      </MemoryRouter>
    </WhiteLabelProvider>,
  );
}

describe('CheckoutView', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the customer step and progress state', async () => {
    renderCheckout();

    expect(await screen.findByRole('heading', { name: 'Checkout' })).toBeInTheDocument();
    expect(screen.getByLabelText('CPF')).toBeInTheDocument();
    expect(screen.getByLabelText('Data de nascimento')).toBeInTheDocument();
    expect(screen.getByText('Dados do cliente')).toBeInTheDocument();
    expect(screen.getByText('Dados do cliente').closest('li')).toHaveAttribute(
      'aria-current',
      'step',
    );
    expect(screen.getByText('Atual')).toBeInTheDocument();
    expect(screen.getAllByText('Pendente')).toHaveLength(3);
  });

  it('navigates through shipping and payment steps with URL-backed state', async () => {
    const user = userEvent.setup();
    renderCheckout();

    await screen.findByLabelText('CPF');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByText('Endereco de entrega')).toBeInTheDocument();
    expect(screen.getByLabelText(/Entrega padrao/)).toBeInTheDocument();

    await user.click(screen.getByLabelText(/Entrega expressa/));
    expect(screen.getByLabelText(/Entrega expressa/)).toBeChecked();

    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByLabelText(/Cartao de credito/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Pix/)).toBeInTheDocument();
  });

  it('shows and validates mock card fields for credit card payments', async () => {
    const user = userEvent.setup();
    renderCheckout('/checkout/payment');

    await user.click(await screen.findByLabelText(/Cartao de credito/));

    expect(screen.getByLabelText('Nome no cartao')).toBeInTheDocument();
    expect(screen.getByLabelText('Numero do cartao')).toBeInTheDocument();

    const cardNumber = screen.getByLabelText('Numero do cartao');
    const cardExpiry = screen.getByLabelText('Validade');

    await user.clear(cardNumber);
    await user.type(cardNumber, '4111111111111111');
    await user.clear(cardExpiry);
    await user.type(cardExpiry, '1230');

    expect(cardNumber).toHaveValue('4111 1111 1111 1111');
    expect(cardExpiry).toHaveValue('12/30');

    await user.clear(cardNumber);
    await user.type(cardNumber, '4111');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByText('Informe os 16 numeros do cartao mockado.')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Resumo do pedido' })).not.toBeInTheDocument();

    await user.click(screen.getByLabelText(/Boleto/));

    expect(screen.queryByLabelText('Numero do cartao')).not.toBeInTheDocument();
  });

  it('blocks step navigation and marks invalid customer fields', async () => {
    const user = userEvent.setup();
    renderCheckout();

    const email = await screen.findByLabelText('E-mail');
    const phone = screen.getByLabelText('Telefone');

    await user.clear(email);
    await user.type(email, 'rafael');
    await user.clear(phone);
    await user.type(phone, '1199999abc');
    await user.click(screen.getByRole('button', { name: 'Continuar' }));

    expect(await screen.findByText('Informe um e-mail valido.')).toBeInTheDocument();
    expect(screen.getByText('Informe um telefone valido.')).toBeInTheDocument();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(phone).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByText('Endereco de entrega')).not.toBeInTheDocument();
  });

  it('creates a simulated order on the review step', async () => {
    const user = userEvent.setup();
    renderCheckout('/checkout/review');

    await screen.findByRole('heading', { name: 'Resumo do pedido' });
    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent('Pedido simulado criado');
    });
  });

  it('redirects invalid checkout steps to the customer step', async () => {
    renderCheckout('/checkout/invalid');

    expect(await screen.findByLabelText('CPF')).toBeInTheDocument();
  });
});
