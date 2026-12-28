#!/usr/bin/env node
/**
 * Тег образа для Docker Hub в стиле уже собранных образов borisgra/greed:
 *   nginx-<N коммитов>
 *   nginx-99
 *
 * N — число коммитов в первой линии от HEAD (git rev-list --first-parent --count).
 * То же значение Dockerfile-nginx записывает в verCount (строка версии приложения),
 * поэтому тег и версия в образе должны совпадать; это проверяет smoke-тест workflow.
 *
 * Использование:
 *   node scripts/docker-tag.mjs
 *   TAG="borisgra/greed:$(node scripts/docker-tag.mjs)" docker build ...
 */
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

function git(args) {
  try {
    return execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

const commitCount = git(['rev-list', '--first-parent', '--count', 'HEAD']);
const shortHash = git(['rev-parse', '--verify', '--short', 'HEAD']);

if (!commitCount || !shortHash) {
  console.error('docker-tag: git недоступен — не удалось определить номер коммита для тега.');
  process.exit(1);
}

process.stdout.write(`nginx-${commitCount}`);
