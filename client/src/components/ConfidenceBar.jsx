/**
 * Displays model confidence as a label, tabular-nums percentage, and progress bar.
 */
export default function ConfidenceBar({ value = 0, label = 'Confidence', className = '' }) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={`flex flex-col gap-gutter-xs ${className}`}>
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-lg text-light-on-surface">{label}</span>
        <span className="font-mono text-mono-md text-light-primary tabular-nums">
          {clamped}%
        </span>
      </div>
      <div
        className="w-full h-4 rounded-full bg-light-surface-container-high overflow-hidden"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${clamped}% confidence`}
      >
        <div
          className="h-full rounded-full bg-light-primary transition-all duration-surface-enter ease-surface-enter"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
