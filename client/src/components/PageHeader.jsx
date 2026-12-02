import { useNavigate } from 'react-router-dom';

/**
 * Top page header supporting two modes:
 * 1. Brand/Tab header: square primary icon badge + large title + optional rightAction.
 * 2. Contextual sub-page header: circular back button (48x48) + centered title + optional rightAction.
 */
export default function PageHeader({
  title,
  brandIcon,
  showBack = false,
  backTo,
  rightAction,
}) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
      {showBack ? (
        <>
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-state-change shrink-0"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <h1 className="font-headline text-headline-md text-light-on-surface text-center truncate">
            {title}
          </h1>
          <div className="min-w-[48px] flex justify-end shrink-0">
            {rightAction || null}
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center gap-gutter-sm min-w-0">
            {brandIcon && (
              <div className="w-11 h-11 rounded-md bg-light-primary flex items-center justify-center text-light-on-primary shrink-0">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                  {brandIcon}
                </span>
              </div>
            )}
            <h1 className="font-display text-display-lg-mobile text-light-on-surface truncate">
              {title}
            </h1>
          </div>
          {rightAction && <div className="shrink-0">{rightAction}</div>}
        </>
      )}
    </header>
  );
}
