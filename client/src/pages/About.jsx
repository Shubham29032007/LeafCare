import PageHeader from '../components/PageHeader';

/**
 * Placeholder About page.
 */
export default function About() {
  return (
    <>
      <PageHeader title="About LeafCare" brandIcon="eco" />
      <main className="flex-1 px-page-margin pb-32">
        <p className="font-body text-body-md text-light-on-surface-variant">
          About page placeholder
        </p>
      </main>
    </>
  );
}
