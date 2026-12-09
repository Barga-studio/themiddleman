import { headers } from "next/headers";

// Site en français à la racine, en anglais sous /en. proxy.ts lit l'adresse et transmet la
// langue et l'adresse française de la page par en-têtes. Les textes visibles viennent du CMS ;
// ce dictionnaire ne garde que les libellés techniques (lecteurs d'écran, secours).

export const LOCALES = ["fr", "en"];

/** Langue de la requête en cours. */
export async function getLocale() {
  return (await headers()).get("x-site-locale") === "en" ? "en" : "fr";
}

/** Adresse de la page sans le préfixe de langue (« / », « /creations »…). */
export async function getPath() {
  return (await headers()).get("x-site-path") ?? "/";
}

/** Adresse d'une page du site dans une langue. */
export const localePath = (locale, path) => (locale === "en" ? (path === "/" ? "/en" : `/en${path}`) : path);

export const LABELS = {
  fr: {
    name: "Français",
    language: "Langue",
    skip: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Navigation principale",
    gallery: "Photographies réelles : faites défiler pour parcourir la galerie",
    galleryPhoto: "Photographie de la galerie",
    enlarge: "Agrandir :",
    close: "Fermer",
    social: "Réseaux sociaux",
    contact: "Contact",
    whatsapp: "Contacter sur WhatsApp",
    originalPhoto: "Photographie originale du pendentif",
    closePhoto: "Fermer la photographie",
    legalNav: "Informations légales",
    legalNotice: "Mentions légales",
    privacy: "Politique de confidentialité",
  },
  en: {
    name: "English",
    language: "Language",
    skip: "Skip to content",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
    mainNav: "Main navigation",
    gallery: "Real photographs: scroll to browse the gallery",
    galleryPhoto: "Gallery photograph",
    enlarge: "Enlarge:",
    close: "Close",
    social: "Social media",
    contact: "Contact",
    whatsapp: "Contact us on WhatsApp",
    originalPhoto: "Original photograph of the pendant",
    closePhoto: "Close the photograph",
    legalNav: "Legal information",
    legalNotice: "Legal notice",
    privacy: "Privacy policy",
  },
};
