import { render, screen } from '@testing-library/react';

import { App } from '@/app/App';
import { AppProviders } from '@/app/providers/AppProviders';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the default brand shell', async () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    expect(screen.getByRole('heading', { name: /aurora store/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: /carrinho/i })).toBeInTheDocument();
  });

  it('can render another white-label brand centrally', async () => {
    render(
      <AppProviders brandId="brisa">
        <App />
      </AppProviders>,
    );

    expect(screen.getByRole('heading', { name: /brisa market/i })).toBeInTheDocument();
    expect(await screen.findByText(/checkout rapido/i)).toBeInTheDocument();
  });
});
