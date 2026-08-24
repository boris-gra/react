// Preload patch: route synchronous spawn EPERM (blocked piped-stdio spawn
// under the harness sandbox) into the callback, as Node would on async error.
// Vite's exec("net use", ...) already handles a callback error (`if (error) return`)
// so this lets the build proceed without leaving the sandbox.
const cp = require('node:child_process');
const { Readable } = require('node:stream');

function wrap(name, orig) {
  cp[name] = function (cmd, options, cb) {
    if (typeof options === 'function') {
      cb = options;
      options = {};
    }
    try {
      return orig.call(cp, cmd, options, cb);
    } catch (err) {
      // Sandbox denounces the spawn (blocked pipe stdio). Deliver the error
      // to the callback and return a harmless placeholder child so Vite's
      // `if (error) return` path is exercised instead of crashing.
      const err2 = new Error(err && err.message || String(err));
      err2.code = err && err.code || 'EPERM';
      err2.syscall = 'spawn';
      const fake = {
        pid: undefined,
        killed: false,
        stdout: Readable.from([]),
        stderr: Readable.from([]),
        on() { return this; },
        once() { return this; },
        removeListener() { return this; },
        emit() { return false; },
        kill() { return false; },
        unref() { return this; },
        ref() { return this; },
      };
      process.nextTick(() => {
        if (typeof cb === 'function') cb(err2, '', '');
      });
      return fake;
    }
  };
}

wrap('exec', cp.exec);
wrap('execFile', cp.execFile);
wrap('spawn', cp.spawn);
