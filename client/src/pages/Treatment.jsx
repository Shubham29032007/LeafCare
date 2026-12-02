import PageHeader from '../components/PageHeader';

/**
 * Placeholder Treatment page.
 */
export default function Treatment() {
  return (
    <>
      <PageHeader title="Treatment" showBack backTo="/result" />
      <main className="flex-1 px-page-margin pb-gutter-lg">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Treatment page placeholder
        </p>
      </main>
    </>
  );
}
