// Loaded into the app's server process (NODE_OPTIONS=--import, see playwright.config.ts), before the app's own code.
// Moves the process's Date by the milliseconds in E2E_CLOCK_FILE, which setNow in bookings.ts writes. No file: the real time.
import { readFileSync } from 'node:fs';

const file = process.env.E2E_CLOCK_FILE;

if (file) {
  const RealDate = Date;
  const realNow = Date.now;
  const now = () => {
    let offset = 0;
    try {
      offset = Number(readFileSync(file, 'utf8'));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    return realNow() + offset;
  };
  RealDate.now = now;
  globalThis.Date = new Proxy(RealDate, {
    construct: (target, args, newTarget) => Reflect.construct(target, args.length === 0 ? [now()] : args, newTarget),
    apply: () => new RealDate(now()).toString(),
  });
}
