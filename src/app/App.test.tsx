import { render, screen } from '@testing-library/react';

import { App } from './App';
import { AppProviders } from './providers/AppProviders';

describe('App', () => {
  it('renders the default brand shell', () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    expect(screen.getByRole('heading', { name: /aurora store/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /iniciar checkout/i })).toBeInTheDocument();
  });

  it('can render another white-label brand centrally', () => {
    render(
      <AppProviders brandId="brisa">
        <App />
      </AppProviders>,
    );

    expect(screen.getByRole('heading', { name: /brisa market/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /finalizar compra/i })).toBeInTheDocument();
  });
});
