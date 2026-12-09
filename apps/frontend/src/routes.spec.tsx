import { screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { renderWithProviders as render } from './test/render';
import { routes } from './routes';

const renderAt = (path: string) =>
  render(
    <RouterProvider
      router={createMemoryRouter(routes, { initialEntries: [path] })}
    />,
  );

describe('routes', () => {
  it.each([
    ['/', 'Dashboard'],
    ['/today', 'Today’s Entry'],
    ['/entries', 'Past Entries'],
    ['/historical', 'Historical Import'],
    ['/pipeline', 'Pipeline Status'],
  ])('renders the header and the %s placeholder', async (path, title) => {
    renderAt(path);
    expect(
      await screen.findByRole('heading', { level: 1, name: title }),
    ).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { level: 1 }),
    );
  });

  it('renders the error page for an unknown path', async () => {
    renderAt('/nowhere');
    expect(
      await screen.findByRole('heading', { name: 'Oops!' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('banner')).not.toBeInTheDocument();
  });
});
