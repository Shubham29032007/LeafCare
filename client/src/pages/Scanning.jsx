import PageHeader from '../components/PageHeader';

/**
 * Placeholder Scanning page.
 */
export default function Scanning() {
  return (
    <>
      <PageHeader title="Scanning" showBack backTo="/" />
      <main className="flex-1 px-page-margin pb-gutter-lg">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Scanning page placeholder
        </p>
      </main>
    </>
  );
}
