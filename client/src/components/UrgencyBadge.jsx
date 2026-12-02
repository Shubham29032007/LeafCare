/**
 * Color-coded urgency badge for diagnostic results and scan history.
 * Levels: 'low' (green), 'medium' (amber), 'high' (red).
 */
const URGENCY_CONFIG = {
  low: {
    label: 'Low urgency',
    icon: 'check_circle',
    classes: 'bg-success-container text-on-success-container',
  },
  medium: {
    label: 'Medium urgency',
    icon: 'warning',
    classes: 'bg-warning-container text-on-warning-container',
  },
  high: {
    label: 'High urgency',
    icon: 'error',
    classes: 'bg-light-error-container text-light-on-error-container',
  },
};

export default function UrgencyBadge({ level = 'low', size = 'md', className = '' }) {
  const config = URGENCY_CONFIG[level] || URGENCY_CONFIG.low;
  const sizeClasses =
    size === 'sm'
      ? 'px-gutter-md py-gutter-xs text-label-md gap-gutter-xs'
      : 'min-h-[48px] px-gutter-lg py-gutter-sm text-label-lg gap-gutter-sm';
  const iconSize = size === 'sm' ? 'text-[20px]' : 'text-[24px]';

  return (
    <span
      role="status"
      className={`inline-flex items-center rounded-full font-label ${config.classes} ${sizeClasses} ${className}`}
    >
      <span className={`material-symbols-outlined ${iconSize}`} aria-hidden="true">
        {config.icon}
      </span>
      <span>{config.label}</span>
    </span>
  );
}
