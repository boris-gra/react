import { defineConfig } from 'vitest/config';

/**
 * Тесты запускаются в jsdom: компонентам MUI и выборке из DOM нужен браузерный API.
 * Сборка проекта о тестовом конфиге не знает — он подключается только Vitest.
 */
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
