# Vite + Windows sandbox: spawn EPERM workaround

## Problem
`npm run build` (vite build) fails on Windows under the harness sandbox:

```
Error: Build failed with 1 error:
[plugin externalize-deps]
Error: spawn EPERM
    at ChildProcess.spawn (node:internal/child_process:457:11)
    ...
    at windowsSafeRealPathSync (.../vite/dist/node/chunks/node.js:2483)
    at optimizeSafeRealPathSync (.../vite/dist/node/chunks/node.js:2497)
```

## Root cause
Vite's `windowsSafeRealPathSync()` → `optimizeSafeRealPathSync()` runs:

```js
exec("net use", { windowsHide: true }, (error, stdout) => { ... })
```

`exec` spawns `cmd.exe` and captures stdout via **piped stdio**. On Windows the
sandbox (workspace-write / piped-stdio boundary) denies creating those pipes and
throws `spawn EPERM` **synchronously** from `ChildProcess.spawn`. Because it throws
synchronously it bypasses the error callback, so Vite's `if (error) return;`
handler never runs and the whole build crashes.

It only triggers when `fs.realpathSync.native(path.resolve("./"))` does NOT throw
EISDIR on the first call (so `optimizeSafeRealPathSync` proceeds to `exec`).
This happens on every first realpath resolution on Windows.

## Solution (stays inside the sandbox, no escalation)
Preload a patch that catches the synchronous `EPERM` from `child_process`
spawn calls and delivers it to the callback, which Vite already handles.

File: `.dhs/for-vite/vite-patch.cjs` (path depends on where the project lives).

```js
const cp = require('node:child_process');
const { Readable } = require('node:stream');

function wrap(name, orig) {
  cp[name] = function (cmd, options, cb) {
    if (typeof options === 'function') { cb = options; options = {}; }
    try {
      return orig.call(cp, cmd, options, cb);
    } catch (err) {
      const err2 = new Error((err && err.message) || String(err));
      err2.code = (err && err.code) || 'EPERM';
      err2.syscall = 'spawn';
      const fake = {
        pid: undefined, killed: false,
        stdout: Readable.from([]), stderr: Readable.from([]),
        on() { return this; }, once() { return this; },
        removeListener() { return this; }, emit() { return false; },
        kill() { return false; }, unref() { return this; }, ref() { return this; },
      };
      process.nextTick(() => { if (typeof cb === 'function') cb(err2, '', ''); });
      return fake;
    }
  };
}
wrap('exec', cp.exec);
wrap('execFile', cp.execFile);
wrap('spawn', cp.spawn);
```

Run:
```powershell
$env:NODE_OPTIONS="--require <abs path to vite-patch.cjs>"
npm run build
```

## Gotchas / lessons learned
- Do NOT `fake.emit('error', ...)` on the placeholder child — it becomes an
  unhandled `'error'` event and crashes anyway. Only call the callback.
- `exec` with a callback is the common sandbox-failing case; `execFile`/`spawn`
  can also hit it, so patch all three.
- Escalating build to `danger-full-access` works but the user may reject it, so
  prefer this in-place patch.
- npm's global cache (`%AppData%\Local\npm-cache`) is outside the workspace and
  blocked too → use `npm install --cache "<project>\.npm-cache"`.
- Prefer storing the cache inside the project to avoid EPERM on install as well.

## Result
Vite 8.2.2 production build: 777 modules, ~1.2s, warnings only (chunk > 500 kB,
`configLoader: 'native'` ESM-in-CJS suggestion). No errors.

## Related notes
- Vite also suggests `resolve.preserveSymlinks` / `fs.realpathSync.native` topics
  if realpath behavior changes.
- If the ESM-in-CJS warning is annoying, rename `vite.config.js` → `vite.config.mjs`
  or add `"type": "module"` in the closest package.json.
