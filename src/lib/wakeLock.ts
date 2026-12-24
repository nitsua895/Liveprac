/**
 * Keeps the screen on while active, so the timer stays readable for a whole
 * appointment without anyone having to touch the iPad.
 */
let sentinel: WakeLockSentinel | null = null

export function isWakeLockSupported(): boolean {
  return typeof navigator !== 'undefined' && 'wakeLock' in navigator
}

export async function acquireWakeLock(): Promise<void> {
  if (!isWakeLockSupported()) return
  try {
    sentinel = await navigator.wakeLock.request('screen')
  } catch {
    // Denied (e.g. low battery mode) or page not visible — not fatal.
  }
}

export function releaseWakeLock(): void {
  void sentinel?.release()
  sentinel = null
}

/** Wake locks are auto-released when the tab is hidden; re-acquire on return. */
export function reacquireOnVisible(): () => void {
  function handler() {
    if (document.visibilityState === 'visible' && sentinel === null) void acquireWakeLock()
  }
  document.addEventListener('visibilitychange', handler)
  return () => document.removeEventListener('visibilitychange', handler)
}
