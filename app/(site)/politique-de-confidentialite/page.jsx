import LegalPage, { legalMetadata } from '../legal-page';

export const generateMetadata = () => legalMetadata('politique-de-confidentialite');

export default function Page() {
 return <LegalPage slug="politique-de-confidentialite" />;
}
