/**
 * Reusable Button component matching the LeafCare Sunlight Field System.
 * Supports `primary` (deep forest green) and `secondary` (white with green outline) variants.
 * Enforces a minimum 48px touch target for outdoor mobile usability.
 */
export default function Button({
  children,
  variant = 'primary',
  icon,
  type = 'button',
  className = '',
  ...props
}) {
  const baseClasses =
    'w-full min-h-[52px] rounded-lg px-gutter-lg py-gutter-sm flex items-center justify-center gap-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-50 disabled:pointer-events-none';

  const variantClasses = {
    primary:
      'bg-light-primary text-light-on-primary hover:bg-light-primary-container active:scale-[0.98]',
    secondary:
      'bg-light-surface-container-lowest text-light-primary border-2 border-light-primary hover:bg-light-surface-variant',
  };

  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`}
      {...props}
    >
      {icon && (
        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </button>
  );
}
