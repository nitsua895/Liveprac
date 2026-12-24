import type { CueTone } from '../types'

/**
 * Per-tone color overrides for ambient cues. Absent
 * overrides fall through to the defaults already baked into index.css /
 * AppStateContext — this only ever stores what's actually been customized.
 */
const COLOR_KEY = 'liveprac:v1:cueColors'

/** Hex equivalents of the rgba() defaults hardcoded per [data-tone] in index.css. */
export const DEFAULT_CUE_COLORS: Record<CueTone, string> = {
  next: '#8246e6',
}

export const TONE_LABELS: Record<CueTone, string> = {
  next: 'Section change',
}

function readMap<T extends string>(key: string): Partial<Record<T, string>> {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as Partial<Record<T, string>>) : {}
  } catch {
    return {}
  }
}

function writeMap<T extends string>(key: string, map: Partial<Record<T, string>>) {
  try {
    localStorage.setItem(key, JSON.stringify(map))
  } catch {
    // Storage unavailable — customization just won't persist across reloads.
  }
}

/** null means "no override" — the CSS default for that tone applies. */
export function getCueColor(tone: CueTone): string | null {
  return readMap<CueTone>(COLOR_KEY)[tone] ?? null
}

export function setCueColor(tone: CueTone, hex: string): void {
  const map = readMap<CueTone>(COLOR_KEY)
  writeMap(COLOR_KEY, { ...map, [tone]: hex })
}

export function resetCueColor(tone: CueTone): void {
  const map = readMap<CueTone>(COLOR_KEY)
  delete map[tone]
  writeMap(COLOR_KEY, map)
}
