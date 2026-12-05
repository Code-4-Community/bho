import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/render';
import { ParsedViewHeader } from './ParsedViewHeader';

const renderHeader = (flaggedCount: number) => {
  const handlers = {
    onCancel: vi.fn(),
    onSubmit: vi.fn(),
    onReupload: vi.fn(),
  };
  renderWithProviders(
    <ParsedViewHeader
      date="2026-10-20"
      flaggedCount={flaggedCount}
      {...handlers}
    />,
  );
  return handlers;
};

describe('ParsedViewHeader', () => {
  it('shows the title and the day', () => {
    renderHeader(0);

    expect(screen.getByRole('heading', { name: 'Parsed View' })).toBeTruthy();
    expect(screen.getByText('October 20, 2026')).toBeTruthy();
  });

  it('lets staff submit a file with no flagged values', async () => {
    const { onSubmit, onReupload } = renderHeader(0);

    expect(screen.getByRole('img', { name: 'No flagged values' })).toBeTruthy();
    expect(screen.queryByText('Flagged')).toBeNull();
    expect(screen.queryByText('Rejected Values')).toBeNull();
    expect(screen.queryByRole('button', { name: /Re-Upload/ })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onReupload).not.toHaveBeenCalled();
  });

  it('asks for a re-upload, with the count, when values are flagged', async () => {
    const { onSubmit, onReupload } = renderHeader(3);

    expect(screen.getByText('Flagged')).toBeTruthy();
    expect(screen.getByText('Rejected Values')).toBeTruthy();
    expect(screen.getByTestId('flagged-count').textContent).toBe('3');
    expect(screen.queryByRole('button', { name: 'Submit' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: /Re-Upload/ }));
    expect(onReupload).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it.each([0, 3])('cancels with %i flagged values', async (count) => {
    const { onCancel } = renderHeader(count);

    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
