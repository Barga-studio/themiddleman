import ContactProposals from "./contact-proposals";
import HeroIntro from "./hero-intro";
import { getContent, isPreview, Lines, src, whatsappUrl } from "./content";
import { LABELS, localePath } from "./i18n";
import LangSwitch from "./lang-switch";
import LivePreview from "./live-preview";
import PersonalPiece from "./personal-piece";
import SiteScripts from "./site-scripts";
import WhatsAppIcon from "./whatsapp-icon";

const PlusIcon = () => (
  <svg aria-hidden={"true"} viewBox={"0 0 24 24"}>
    <path d={"M5 12h14M12 5v14"}></path>
  </svg>
);

export default async function Home({ searchParams }) {
  const preview = await isPreview(searchParams);
  const { home, settings, legalTitles, locale } = await getContent(preview);
  const t = LABELS[locale];
  const { header, hero, gallery, inspiration, journey, founder, contact, questions, footer, original } = home;
  const brand = settings.brand;
  const whatsapp = whatsappUrl(settings.whatsapp);
  // Sans numéro, les liens WhatsApp mènent à la section contact, qui l'indique.
  const whatsappLink = whatsapp ? { href: whatsapp, target: "_blank", rel: "noopener noreferrer" } : { href: "#projet" };
  return <>
{preview ? <LivePreview /> : null}
<HeroIntro skipLabel={settings.ui.skipIntro} />
<a className={"skip-link"} href={"#contenu"}>{t.skip}</a>
<header className={"header"}><a className={"header-creation"} href={localePath(locale, "/creations")} data-transition={header.creations}>{header.creations}</a>
<a className={"wordmark"} href={"#accueil"}>{brand}</a>
<div className={"header-actions"}><button aria-controls={"navigation"} aria-expanded={"false"} aria-label={t.openMenu} data-label-open={t.openMenu} data-label-close={t.closeMenu} className={"menu-button"}><span></span>
<span></span>
</button>
</div>
<nav aria-label={t.mainNav} className={"nav"} id={"navigation"} inert={true}><div className={"menu-links"}><a href={"#piece"}>{header.menu.pieces}</a>
<a href={"#volume"}>{header.menu.inspiration}</a>
<a href={"#sur-mesure"}>{header.menu.custom}</a>
<a href={"#projet"}>{header.menu.project}</a>
</div>
<div className={"menu-bottom"}><span>{header.menu.tagline}</span>
<LangSwitch />
<span>{brand}</span>
</div>
</nav>
</header>
<main id={"contenu"}><div className={"hero-passage"}><section aria-labelledby={"hero-title"} className={"hero central-hero"} id={"accueil"}><div className={"hero-art"}><img alt={hero.image.alt} className={"hero-necklace"} decoding={"async"} fetchPriority={"high"} height={String(hero.image.height)} src={src(hero.image)} width={String(hero.image.width)} /></div>
<div className={"hero-copy"}><h1 id={"hero-title"}>{hero.title}</h1>
<p className={"hero-description"}>{hero.description}</p>
<a className={"text-link hero-whatsapp"} {...whatsappLink}><WhatsAppIcon />{hero.cta}
</a>
</div>
</section>
<section className={"hero-statement"} aria-labelledby={"statement-title"}><h2 id={"statement-title"}><Lines text={hero.statement} />
</h2>
</section>
</div>
<section aria-labelledby={"piece-title"} className={"story motion-gallery network-gallery"} id={"piece"}><div className={"story-title page-width"}><h2 id={"piece-title"}>{gallery.title}</h2>
</div>
<div className={"network-brand"} aria-hidden={"true"}>{brand}</div>
<div className={"gallery-window"} tabIndex={"0"} aria-label={t.gallery}><div className={"story-spread gallery-track"}>{gallery.photos.map((photo) => <figure className={"network-photo"} key={photo.id}><button type={"button"} className={"network-open"} aria-label={`${t.enlarge} ${photo.caption}`}><img src={src(photo.image)} alt={photo.image.alt} width={String(photo.image.width)} height={String(photo.image.height)} loading={"lazy"} /></button>
<figcaption>{photo.caption}</figcaption>
</figure>)}
</div>
</div>
</section>
<section className={"creation-journey"} id={"sur-mesure"} aria-labelledby={"journey-title"}><header className={"journey-heading"}><span>{journey.eyebrow}</span>
<h2 id={"journey-title"}><Lines text={journey.title} />
</h2>
</header>
<div className={"journey-layout"}><div className={"journey-visual"}>{journey.steps.map((step, index) => <figure className={`journey-frame ${index === 0 ? "is-active" : ""}`} key={step.id}><img src={src(step.image)} alt={step.image.alt} loading={"lazy"} /><figcaption>{step.caption}</figcaption>
</figure>)}
</div>
<div className={"journey-steps"}>{journey.steps.map((step, index) => <article className={"journey-step"} key={step.id}><span className={"journey-number"}>{String(index + 1).padStart(2, "0")}</span>
<h3>{step.title}</h3>
<p>{step.text}</p>
<figure className={"journey-mobile"}><img src={src(step.image)} alt={step.image.alt} loading={"lazy"} /><figcaption>{step.caption}</figcaption>
</figure>
</article>)}
<a className={"text-link"} {...whatsappLink}>{journey.cta}</a>
</div>
</div>
</section>
<section className={"founder-option founder-signature founder-mobile"} id={"portrait-1"} aria-labelledby={"founder-title-1"}><h2 id={"founder-title-1"}><Lines text={founder.title} />
</h2>
<figure className={"signature-photo"}><img src={src(founder.mobile.photo)} alt={founder.mobile.photo.alt} loading={"lazy"} /></figure>
<div className={"signature-note founder-copy"}><span>{brand.toUpperCase()}</span>
<h3><Lines text={founder.mobile.subtitle} /></h3>
<p>{founder.mobile.text}</p>
{founder.mobile.note ? <small>{founder.mobile.note}</small> : null}
<a className={"text-link"} href={founder.linkUrl} target={"_blank"} rel={"noopener noreferrer"}>{founder.mobile.link}</a>
</div>
<span className={"signature-foot"}>{founder.mobile.foot}</span>
</section>
<section className={"founder-option founder-duo founder-desktop"} id={"portrait-2"} aria-labelledby={"founder-title-2"}><div className={"duo-heading"}>{founder.desktop.eyebrow ? <span>{founder.desktop.eyebrow}</span> : null}
<h2 id={"founder-title-2"}><Lines text={founder.title} />
</h2>
</div>
<div className={"duo-grid"}><figure className={"duo-tall"}><img src={src(founder.desktop.first.image)} alt={founder.desktop.first.image.alt} loading={"lazy"} /><figcaption>{founder.desktop.first.caption}</figcaption>
</figure>
<div className={"duo-right"}><figure><img src={src(founder.desktop.second.image)} alt={founder.desktop.second.image.alt} loading={"lazy"} /><figcaption>{founder.desktop.second.caption}</figcaption>
</figure>
<div className={"founder-copy"}><h3>{founder.desktop.subtitle}</h3>
<p>{founder.desktop.text}</p>
{founder.desktop.note ? <small>{founder.desktop.note}</small> : null}
<a className={"text-link"} href={founder.linkUrl} target={"_blank"} rel={"noopener noreferrer"}>{founder.desktop.link}</a>
</div>
</div>
</div>
</section>
<PersonalPiece content={inspiration} image={src(inspiration.image)} link={whatsappLink} />


<ContactProposals content={contact} whatsapp={whatsapp} />
<div className={"concierge-questions"} id={"questions"}><h3>{questions.title}</h3>
<div className={"question-list"}>{(questions.items ?? []).map((item) => <details key={item.id}><summary>{item.question}<PlusIcon />
</summary>
<p>{item.answer}</p>
</details>)}
</div>
</div>
</main>
<footer className={"campaign-footer"} id={"footer"}><div className={"campaign-stage"}><div className={"campaign-top"}><div><a className={"campaign-logo"} href={"#accueil"}>{brand}</a>
<p className={"campaign-invitation"}><Lines text={footer.invitation} /></p>
</div>
<p className={"campaign-description"}><Lines text={footer.description} /></p>
</div>
<div className={"campaign-navigation"}><div className={"campaign-nav-pair"}><nav aria-label={footer.discover}><h3>{footer.discover}</h3>
<a href={"#piece"}>{footer.pieces}</a>
<a href={"#sur-mesure"}>{footer.custom}</a>

</nav>
<nav aria-label={footer.projectTitle}><h3>{footer.projectTitle}</h3>
<a {...whatsappLink}>{footer.project}</a>
<a href={"#questions"}>{footer.questions}</a>
</nav>
</div>
<div className={"campaign-nav-pair"}><nav aria-label={t.social}><h3>{footer.social}</h3>
<a href={settings.instagramUrl} target={"_blank"} rel={"noopener noreferrer"}>{`${footer.instagram} ↗`}</a>
</nav>
<nav aria-label={t.contact}><h3>{footer.contactTitle}</h3>
<a {...whatsappLink}>{`${footer.contact} ↗`}</a>
<a href={localePath(locale, "/mentions-legales")}>{legalTitles["mentions-legales"] ?? t.legalNotice}</a>
<a href={localePath(locale, "/politique-de-confidentialite")}>{legalTitles["politique-de-confidentialite"] ?? t.privacy}</a>
</nav>
</div>
</div>
<div className={"campaign-wordmark"} aria-hidden={"true"}>{brand}</div>
<img className={"campaign-jewel"} src={src(footer.image)} width={String(footer.image.width)} height={String(footer.image.height)} loading={"lazy"} decoding={"async"} alt={footer.image.alt} /></div>
</footer>
<a className={"whatsapp-pill"} aria-label={t.whatsapp} {...whatsappLink}><WhatsAppIcon /><span aria-hidden={"true"}>{settings.ui.contact}</span></a>
<dialog aria-label={t.originalPhoto} data-gallery-label={t.galleryPhoto} id={"photo-dialog"}><button aria-label={t.closePhoto} className={"dialog-close"}><svg aria-hidden={"true"} viewBox={"0 0 24 24"}><path d={"m6 6 12 12M18 6 6 18"}></path>
</svg>
</button>
<img alt={original.image.alt} src={src(original.image)} /><p>{original.caption}</p>
</dialog>


<SiteScripts />
</>;
}
