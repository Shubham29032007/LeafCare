/**
 * Reusable container card following LeafCare's tonal surface hierarchy.
 * Variants: 'elevated' (crisp white with subtle outline) or 'tonal' (warm highlight).
 */
export default function Card({
  children,
  variant = 'elevated',
  interactive = false,
  className = '',
  ...props
}) {
  const variantClasses = {
    elevated: 'bg-light-surface-container-lowest border border-light-outline-variant',
    tonal: 'bg-light-secondary-container border-2 border-light-secondary text-light-on-secondary-container',
  };

  const interactiveClasses = interactive
    ? 'hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary'
    : '';

  return (
    <div
      className={`rounded-xl p-gutter-lg ${variantClasses[variant] || variantClasses.elevated} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
