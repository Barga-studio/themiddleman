import { getContent, getLegalPage } from './content';
import { LABELS, localePath } from './i18n';
import LangSwitch from './lang-switch';
import styles from './legal-page.module.css';

/** Titre et indexation d'une page légale, lus dans le CMS. */
export async function legalMetadata(slug) {
 const [page, {settings}] = await Promise.all([getLegalPage(slug), getContent()]);
 // Description : le début du premier paragraphe de la page.
 const first = (page.sections?.[0]?.text ?? '').split(/\n\s*\n/u)[0].replace(/\s+/gu, ' ').trim();
 const description = first.length > 155 ? `${first.slice(0, 154).replace(/\s\S*$/u, '')}…` : first || undefined;
 return {title: `${page.title} — ${settings.brand}`, description, robots: page.provisional ? {index: false, follow: true} : undefined};
}

export default async function LegalPage({slug}) {
 const [{title, provisional, sections = []}, {settings, legalTitles, locale}] = await Promise.all([getLegalPage(slug), getContent()]);
 const path = page => localePath(locale, page);
 return <div className={styles.page}>
  <header className={styles.header}>
   <a className={styles.brand} href={path('/')}>{settings.brand}</a>
   <span className={styles.actions}><LangSwitch /><a href={path('/')}>{settings.ui.backToSite}</a></span>
  </header>
  <main className={styles.content}>
   <p className={styles.eyebrow}>{settings.ui.legalEyebrow}</p>
   <h1>{title}</h1>
   {provisional ? <p className={styles.notice}>{settings.ui.provisionalNotice}</p> : null}
   {sections.map(({id, title, text}) => <section className={styles.section} key={id}><h2>{title}</h2>{text.split(/\n\s*\n/u).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</section>)}
  </main>
  <footer className={styles.footer}><nav aria-label={LABELS[locale].legalNav}>
   <a href={path('/mentions-legales')}>{legalTitles['mentions-legales'] ?? LABELS[locale].legalNotice}</a>
   <a href={path('/politique-de-confidentialite')}>{legalTitles['politique-de-confidentialite'] ?? LABELS[locale].privacy}</a>
  </nav></footer>
 </div>;
}
