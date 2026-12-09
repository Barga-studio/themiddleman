import { getLocale, getPath, LABELS, LOCALES, localePath } from "./i18n";
import "./lang-switch.css";

/** FR / EN : la même page dans l'autre langue. */
export default async function LangSwitch() {
  const [locale, path] = await Promise.all([getLocale(), getPath()]);
  return <nav className="lang-switch" aria-label={LABELS[locale].language}>
    {LOCALES.map((code, index) => <span key={code}>
      {index > 0 ? <span aria-hidden="true">/</span> : null}
      <a href={localePath(code, path)} hrefLang={code} lang={code} aria-label={LABELS[code].name} aria-current={code === locale ? "true" : undefined}>{code.toUpperCase()}</a>
    </span>)}
  </nav>;
}
