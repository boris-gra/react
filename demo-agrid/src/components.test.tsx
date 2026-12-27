import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NestedDropdownImg } from './NestedDropdownImg';
import { Image_click } from './suplements';

describe('Image_click', () => {
  it('показывает картинку с подписью и передаёт клик обработчику', () => {
    const onClick = vi.fn();
    render(<Image_click srs="img/menu.png" title="menu" height={25} onClick={onClick} />);

    const image = screen.getByAltText('menu');
    expect(image.getAttribute('src')).toBe('img/menu.png');
    expect(image.getAttribute('height')).toBe('25');

    fireEvent.click(image);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('NestedDropdownImg', () => {
  it('передаёт ref на ссылку-обёртку', () => {
    const ref = createRef<HTMLAnchorElement>();
    const data = { label: 'menu', items: [{ label: 'Olympic winners', callback: vi.fn() }] };

    const { container } = render(<NestedDropdownImg ref={ref} menuItemsData={data} />);

    expect(ref.current).toBe(container.querySelector('a'));
  });

  it('открывает меню по клику и вызывает callback выбранного пункта', async () => {
    const onClick = vi.fn();
    const itemCallback = vi.fn();
    const data = {
      label: 'menu',
      items: [
        { label: 'Olympic winners', callback: itemCallback },
        { label: 'Jsonplaceholder', items: [{ label: 'users', callback: vi.fn() }] },
      ],
    };

    render(<NestedDropdownImg menuItemsData={data} onClick={onClick} />);

    fireEvent.click(screen.getByAltText('menu'));
    expect(onClick).toHaveBeenCalledTimes(1);

    fireEvent.click(await screen.findByText('Olympic winners'));
    expect(itemCallback).toHaveBeenCalledTimes(1);
  });
});
