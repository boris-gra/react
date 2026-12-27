import { afterEach, describe, expect, it, vi } from 'vitest';
import { dateComparator, filterParams, returnJSON } from './suplements';

describe('dateComparator — даты из разных форматов', () => {
  it('сравнивает даты в формате dd.MM.yyyy', () => {
    expect(dateComparator('01.02.2024', '31.01.2024')).toBeGreaterThan(0);
    expect(dateComparator('31.01.2024', '01.02.2024')).toBeLessThan(0);
    expect(dateComparator('01.02.2024', '01.02.2024')).toBe(0);
  });

  it('понимает даты со временем', () => {
    expect(dateComparator('2024-02-01T10:00:00', '2024-02-01T11:00:00')).toBeLessThan(0);
    expect(dateComparator('2024/02/01T10:00:00', '2024.02.01T10:00:00')).toBe(0);
  });

  it('понимает остальные поддерживаемые форматы', () => {
    expect(dateComparator('01/02/2024', '01.02.2024')).toBe(0);
    expect(dateComparator('01-02-2024', '01.02.2024')).toBe(0);
  });
});

describe('filterParams — сравнение даты ячейки с датой фильтра', () => {
  it('возвращает 0 для той же даты', () => {
    expect(filterParams(new Date(2024, 1, 1), '01.02.2024')).toBe(0);
  });

  it('говорит, что дата ячейки раньше или позже фильтра', () => {
    expect(filterParams(new Date(2024, 1, 1), '31.01.2024')).toBeLessThan(0);
    expect(filterParams(new Date(2024, 1, 1), '02.02.2024')).toBeGreaterThan(0);
  });
});

describe('returnJSON', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('возвращает JSON успешного ответа', async () => {
    const rows = [{ id: 1, name: 'Alice' }];
    const fetchMock = vi.fn().mockResolvedValue({ json: async () => rows });
    vi.stubGlobal('fetch', fetchMock);

    const url = new URL('https://example.test/data.json');
    await expect(returnJSON(url)).resolves.toEqual(rows);
    expect(fetchMock).toHaveBeenCalledWith(url);
  });

  it('при ошибке загрузки возвращает заглушку и сообщает пользователю', async () => {
    const error = new Error('network down');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(error));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    const url = new URL('https://example.test/data.json');
    await expect(returnJSON(url)).resolves.toEqual([{}]);
    expect(errorSpy).toHaveBeenCalled();
    expect(alertSpy).toHaveBeenCalledTimes(1);
    expect(alertSpy.mock.calls[0]?.[0]).toContain('https://example.test/data.json');
  });
});
