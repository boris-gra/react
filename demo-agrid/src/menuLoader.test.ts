import { describe, expect, it } from 'vitest';
import { resolveMenuUrl } from './menuLoader';

describe('resolveMenuUrl', () => {
  it('делает абсолютный URL для меню из public', () => {
    expect(resolveMenuUrl('/menus/menu-second.js')).toBe(
      `${window.location.origin}/menus/menu-second.js`,
    );
  });

  it('оставляет внешний URL без изменений', () => {
    const external = 'https://borisgra.github.io/menus/menu-host.js';
    expect(resolveMenuUrl(external)).toBe(external);
  });
});
