import PageHeader from '../components/PageHeader';

/**
 * Placeholder History page.
 */
export default function History() {
  return (
    <>
      <PageHeader title="Past scans" brandIcon="history" />
      <main className="flex-1 px-page-margin pb-32">
        <p className="font-body text-body-md text-light-on-surface-variant">
          History page placeholder
        </p>
      </main>
    </>
  );
}
