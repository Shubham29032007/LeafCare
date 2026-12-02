/**
 * Pill language selector for switching between English and Hindi.
 * Both buttons maintain a minimum 48px touch target height.
 */
const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
];

export default function LanguageToggle({ value = 'en', onChange }) {
  return (
    <div
      className="inline-flex items-center rounded-full bg-light-surface-container p-1 border border-light-outline-variant"
      role="group"
      aria-label="Language selector"
    >
      {LANGUAGES.map((lang) => {
        const isActive = value === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => onChange?.(lang.code)}
            aria-pressed={isActive}
            className={`min-h-[48px] px-gutter-sm rounded-full font-label text-label-md transition-colors duration-state-change ${
              isActive
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface hover:bg-light-surface-container-high'
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
