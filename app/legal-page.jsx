import styles from './legal-page.module.css';

export default function LegalPage({title, sections}) {
 return <div className={styles.page}>
  <header className={styles.header}>
   <a className={styles.brand} href="/">themiddleman21</a>
   <a href="/">Retour au site ↗</a>
  </header>
  <main className={styles.content}>
   <p className={styles.eyebrow}>Informations</p>
   <h1>{title}</h1>
   <p className={styles.notice}>Contenu provisoire — cette page sera complétée avec les informations définitives avant la mise en ligne du site.</p>
   {sections.map(({title, text}) => <section className={styles.section} key={title}><h2>{title}</h2><p>{text}</p></section>)}
  </main>
  <footer className={styles.footer}><nav aria-label="Informations légales">
   <a href="/mentions-legales">Mentions légales</a>
   <a href="/politique-de-confidentialite">Politique de confidentialité</a>
  </nav></footer>
 </div>;
}
