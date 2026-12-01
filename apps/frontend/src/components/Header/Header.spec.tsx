import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { renderWithProviders as render } from '../../test/render';
import { Header, NAV_ITEMS } from './Header';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  );

const nav = () => screen.getByRole('navigation', { name: 'Main' });

describe('Header', () => {
  it.each(NAV_ITEMS)('links $label to $to', ({ label, to }) => {
    renderAt('/');
    const link = screen.getByRole('link', { name: label });
    expect(nav()).toContainElement(link);
    expect(link).toHaveAttribute('href', to);
  });

  it.each(NAV_ITEMS)('marks only $label active at $to', ({ label, to }) => {
    renderAt(to);
    for (const item of NAV_ITEMS) {
      const link = screen.getByRole('link', { name: item.label });
      if (item.label === label) {
        expect(link).toHaveAttribute('aria-current', 'page');
      } else {
        expect(link).not.toHaveAttribute('aria-current');
      }
    }
  });

  it('marks nothing active on an unknown path', () => {
    renderAt('/nowhere');
    for (const { label } of NAV_ITEMS) {
      expect(screen.getByRole('link', { name: label })).not.toHaveAttribute(
        'aria-current',
      );
    }
  });

  it('moves the active item when a link is clicked', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('link', { name: 'Past Entries' }));
    expect(screen.getByRole('link', { name: 'Past Entries' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('renders the logo as a link home', () => {
    renderAt('/today');
    const logo = screen.getByRole('img', {
      name: 'Blue Hill Observatory and Science Center',
    });
    expect(logo.closest('a')).toHaveAttribute('href', '/');
  });

  it('renders a decorative avatar placeholder', () => {
    renderAt('/');
    expect(screen.getByTestId('header-avatar')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });
});
