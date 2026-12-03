import { getContent, getLegalPage } from './content';
import styles from './legal-page.module.css';

/** Titre et indexation d'une page légale, lus dans le CMS. */
export async function legalMetadata(slug) {
 const [page, {settings}] = await Promise.all([getLegalPage(slug), getContent()]);
 return {title: `${page.title} — ${settings.brand}`, robots: page.provisional ? {index: false, follow: true} : undefined};
}

export default async function LegalPage({slug}) {
 const [{title, provisional, sections = []}, {settings, legalTitles}] = await Promise.all([getLegalPage(slug), getContent()]);
 return <div className={styles.page}>
  <header className={styles.header}>
   <a className={styles.brand} href="/">{settings.brand}</a>
   <a href="/">Retour au site ↗</a>
  </header>
  <main className={styles.content}>
   <p className={styles.eyebrow}>Informations</p>
   <h1>{title}</h1>
   {provisional ? <p className={styles.notice}>Contenu provisoire — cette page sera complétée avec les informations définitives avant la mise en ligne du site.</p> : null}
   {sections.map(({id, title, text}) => <section className={styles.section} key={id}><h2>{title}</h2>{text.split(/\n\s*\n/u).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</section>)}
  </main>
  <footer className={styles.footer}><nav aria-label="Informations légales">
   <a href="/mentions-legales">{legalTitles['mentions-legales']}</a>
   <a href="/politique-de-confidentialite">{legalTitles['politique-de-confidentialite']}</a>
  </nav></footer>
 </div>;
}
