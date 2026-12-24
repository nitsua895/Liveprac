export function TimerDial({
  sizePx,
  remainingFraction,
  over,
  strokeWidth,
  sessionFraction,
  sessionOver = false,
  children,
}: {
  sizePx: number
  /** 0 = time's up, 1 = full time remaining. Can go negative when over. */
  remainingFraction: number
  over: boolean
  strokeWidth: number
  /** Optional outer ring for the full appointment, distinct from the section ring. */
  sessionFraction?: number
  sessionOver?: boolean
  children: React.ReactNode
}) {
  const hasSessionRing = sessionFraction !== undefined
  const outerStroke = Math.max(4, Math.round(strokeWidth * 0.45))
  const outerRadius = sizePx / 2 - outerStroke
  const radius = sizePx / 2 - strokeWidth - (hasSessionRing ? outerStroke + 8 : 0)
  const circumference = 2 * Math.PI * radius
  const clamped = Math.max(0, Math.min(1, remainingFraction))
  const dashoffset = circumference * (1 - clamped)
  const outerCircumference = 2 * Math.PI * outerRadius
  const outerClamped = Math.max(0, Math.min(1, sessionFraction ?? 0))

  return (
    <div className="timer-dial relative" style={{ width: sizePx, maxWidth: '100%', aspectRatio: '1' }}>
      <svg viewBox={`0 0 ${sizePx} ${sizePx}`} width="100%" height="100%" className="-rotate-90">
        {hasSessionRing && (
          <>
            <circle
              cx={sizePx / 2}
              cy={sizePx / 2}
              r={outerRadius}
              fill="none"
              strokeWidth={outerStroke}
              className="stroke-neutral-900"
            />
            <circle
              cx={sizePx / 2}
              cy={sizePx / 2}
              r={outerRadius}
              fill="none"
              strokeWidth={outerStroke}
              strokeLinecap="round"
              strokeDasharray={outerCircumference}
              strokeDashoffset={-outerCircumference * (1 - outerClamped)}
              className={`transition-[stroke-dashoffset] duration-500 ease-linear ${
                sessionOver ? 'stroke-red-500/60' : 'stroke-accent-700/80'
              }`}
            />
          </>
        )}
        <circle
          cx={sizePx / 2}
          cy={sizePx / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-neutral-800"
        />
        <circle
          cx={sizePx / 2}
          cy={sizePx / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={-dashoffset}
          className={`transition-[stroke-dashoffset] duration-500 ease-linear ${
            over ? 'stroke-red-400' : 'stroke-accent-400'
          }`}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}
