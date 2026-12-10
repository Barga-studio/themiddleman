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
    enlarge: "Agrandir :",
    close: "Fermer",
    social: "Réseaux sociaux",
    contact: "Contact",
    whatsapp: "Contacter sur WhatsApp",
    legalNav: "Informations légales",
    legalNotice: "Mentions légales",
    privacy: "Politique de confidentialité",
    // Description Google de la page Créations (pas de champ dédié dans le CMS).
    creationsDescription: "Les créations themiddleman21 : pendentifs, chaînes et bijoux personnalisés, pensés autour d'un chiffre, d'initiales ou d'un symbole.",
  },
  en: {
    name: "English",
    language: "Language",
    skip: "Skip to content",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
    mainNav: "Main navigation",
    gallery: "Real photographs: scroll to browse the gallery",
    enlarge: "Enlarge:",
    close: "Close",
    social: "Social media",
    contact: "Contact",
    whatsapp: "Contact us on WhatsApp",
    legalNav: "Legal information",
    legalNotice: "Legal notice",
    privacy: "Privacy policy",
    creationsDescription: "themiddleman21 creations: pendants, chains and personalised jewellery built around a number, initials or a symbol.",
  },
};
