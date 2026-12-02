import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import LanguageToggle from '../components/LanguageToggle';

/**
 * Placeholder Home page.
 */
export default function Home() {
  const [lang, setLang] = useState('en');

  return (
    <>
      <PageHeader
        title="LeafCare"
        brandIcon="eco"
        rightAction={<LanguageToggle value={lang} onChange={setLang} />}
      />
      <main className="flex-1 px-page-margin pb-32">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Home page placeholder
        </p>
      </main>
    </>
  );
}
