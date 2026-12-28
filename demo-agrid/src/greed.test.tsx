import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Greed } from './greed';

vi.mock('./menuLoader', () => ({
  loadMenu: vi.fn(async () => (newGreed: (url: string, title: string) => void) => ({
    label: 'menu',
    items: [
      {
        label: 'Olympic winners',
        callback: (_event: unknown, item: { label?: string }) => {
          newGreed('https://www.ag-grid.com/example-assets/olympic-winners.json', item.label ?? '');
        },
      },
    ],
  })),
}));

describe('Greed', () => {
  beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('загружает меню и показывает заголовок выбранного набора', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      json: async () => [{ name: 'Alice', points: 1, birthDate: '01.02.2024' }],
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<Greed />);

    expect(await screen.findByText('Olympic winners')).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect((fetchMock.mock.calls[0]?.[0] as URL).toString()).toBe(
      'https://www.ag-grid.com/example-assets/olympic-winners.json',
    );
  });
});
