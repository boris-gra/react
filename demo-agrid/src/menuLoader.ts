import type { MenuItemData } from 'mui-nested-menu';

export type NewGreed = (url: string, title: string) => void;
export type MenuItemsFactory = (newGreed: NewGreed) => MenuItemData;

/**
 * Абсолютный URL нужен, чтобы в dev Vite не дописывал ?import к файлу из public:
 * иначе браузер получает ошибку вместо модуля меню. В production результат тот же.
 */
export function resolveMenuUrl(menuUrl: string): string {
  return menuUrl.startsWith('http')
    ? menuUrl
    : new URL(menuUrl, window.location.origin).href;
}

/**
 * Загружает модуль меню (свой файл из public или внешний URL) и возвращает
 * фабрику пунктов меню. Модуль меню — обычный ES-модуль с экспортом menuItemsData.
 */
export async function loadMenu(menuUrl: string): Promise<MenuItemsFactory> {
  const module = await import(/* @vite-ignore */ resolveMenuUrl(menuUrl));
  const factory = module.menuItemsData as MenuItemsFactory | undefined;
  if (typeof factory !== 'function') {
    throw new Error('В модуле меню нет функции menuItemsData');
  }
  return factory;
}
