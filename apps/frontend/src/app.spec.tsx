import { screen } from '@testing-library/react';
import { renderWithProviders as render } from './test/render';
import App from './app';

describe('App', () => {
  it('renders the app shell', async () => {
    render(<App />);
    expect(
      await screen.findByRole('navigation', { name: 'Main' }),
    ).toBeInTheDocument();
  });
});
