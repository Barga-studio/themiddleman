import LegalPage from '../legal-page';

export const metadata = {"title": "Politique de confidentialité — themiddleman21", "robots": {"index": false, "follow": true}};

export default function Page() {
 return <LegalPage title="Politique de confidentialité" sections={[{"title": "Responsable des données", "text": "[À compléter : identité et coordonnées de la personne ou de l’entreprise responsable.]"}, {"title": "Données et finalités", "text": "[À compléter selon le fonctionnement définitif du site : données traitées, usages et bases applicables.]"}, {"title": "Contact via WhatsApp", "text": "[À compléter : fonctionnement de la redirection vers WhatsApp et traitement des échanges par les services concernés.]"}, {"title": "Cookies et services tiers", "text": "[À compléter après vérification des cookies, outils de mesure et services effectivement utilisés.]"}, {"title": "Destinataires et conservation", "text": "[À compléter : destinataires des données, éventuels transferts et durées de conservation.]"}, {"title": "Vos droits et votre contact", "text": "[À compléter : modalités d’exercice des droits et coordonnées de contact.]"}]} />;
}
