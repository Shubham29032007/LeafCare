import PageHeader from '../components/PageHeader';

/**
 * Placeholder Result page.
 */
export default function Result() {
  return (
    <>
      <PageHeader title="Scan result" showBack backTo="/" />
      <main className="flex-1 px-page-margin pb-gutter-lg">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Result page placeholder
        </p>
      </main>
    </>
  );
}
