import LegalPage from '../legal-page';

export const metadata = {"title": "Mentions légales — themiddleman21", "robots": {"index": false, "follow": true}};

export default function Page() {
 return <LegalPage title="Mentions légales" sections={[{"title": "Éditeur du site", "text": "[À compléter : nom ou raison sociale, statut, adresse et informations d’immatriculation.]"}, {"title": "Responsable de la publication", "text": "[À compléter : nom du responsable de la publication.]"}, {"title": "Contact", "text": "[À compléter : adresse e-mail et coordonnées professionnelles.]"}, {"title": "Hébergement", "text": "[À compléter : nom de l’hébergeur, adresse et coordonnées.]"}, {"title": "Contenus et propriété intellectuelle", "text": "[Texte provisoire : préciser les droits relatifs aux textes, photographies, créations et autres contenus du site.]"}]} />;
}
