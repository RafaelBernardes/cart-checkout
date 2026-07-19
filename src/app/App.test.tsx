import { render, screen } from '@testing-library/react';

import { App } from './App';
import { AppProviders } from './providers/AppProviders';

describe('App', () => {
  it('renders the initial shell', () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>,
    );

    expect(screen.getByRole('heading', { name: /cart checkout/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /iniciar checkout/i })).toBeInTheDocument();
  });
});
