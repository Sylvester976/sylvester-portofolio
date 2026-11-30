import { useSyncExternalStore } from 'react';

const noop = () => () => {};
const clientToday = () => new Date().toISOString().slice(0, 10);

// Today's date as "YYYY-MM-DD". The static HTML is rendered with the build date; after
// hydration the browser's date takes over, so counts like years of experience never go stale
// between deploys and never cause a hydration mismatch.
export function useToday(builtAt) {
  return useSyncExternalStore(noop, clientToday, () => builtAt.slice(0, 10));
}
