import type { ClientOuttake, ClientProfile, SessionRecord } from '../types'

/** Shared between the checkout question and every place that later displays
 *  its answer, so the two can't drift into mismatched wording. */
export const OUTTAKE_PRESSURE_LABELS: Record<NonNullable<ClientOuttake['pressure']>, string> = {
  lighter: 'Too light',
  right: 'Just right',
  firmer: 'Too firm',
}

/**
 * ClinicSense and MassageBook don't publish a public API for third-party
 * apps, so there's no direct sync target yet. This produces plain text
 * formatted for pasting into either tool's client-notes field by hand.
 */
export function formatSessionSummary(
  record: SessionRecord,
  client: ClientProfile | null,
  note: string,
): string {
  const lines = [`${record.templateName} — ${new Date(record.startedAt).toLocaleDateString()}`]
  if (client) lines.push(`Client: ${client.name}`)

  lines.push('', 'Time by section (planned → actual):')
  record.plannedSections.forEach((planned, index) => {
    const actual = record.actualSections[index]?.durationSec ?? 0
    lines.push(`  - ${planned.name}: ${Math.round(planned.durationSec / 60)}m → ${Math.round(actual / 60)}m`)
  })

  const { pressure, highlight, nextFocus } = record.outtake ?? {}
  if (pressure || highlight?.trim() || nextFocus?.trim()) {
    lines.push('', 'Client checkout:')
    if (pressure) lines.push(`  - Overall pressure: ${OUTTAKE_PRESSURE_LABELS[pressure]}`)
    if (highlight?.trim()) lines.push(`  - Especially helpful: ${highlight.trim()}`)
    if (nextFocus?.trim()) lines.push(`  - Focus next time: ${nextFocus.trim()}`)
  }

  if (note.trim()) lines.push('', 'Practitioner notes:', note.trim())
  return lines.join('\n')
}
