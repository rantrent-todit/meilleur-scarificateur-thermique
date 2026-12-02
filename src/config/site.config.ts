export interface SiteConfig {
  siteName: string;
  siteDomain: string;
  tagline: string;
  description: string;
  contactEmail: string;
  // Métadonnées SEO prioritaires (optimisation mot-clé "Meilleur", sans branding)
  primaryKeyword?: string;
  homeSeoTitle?: string;
  homeH1?: string;
  homeTagline?: string;
  homeDescription?: string;
  affiliate: {
    amazonTag: string;
    disclaimer: string;
  };
  theme: {
    primaryColor: string;
    primaryHoverColor: string;
    accentColor: string;
  };
}

const defaultDomain = "https://meilleur-scarificateur-thermique.fr";
const envDomain = typeof process !== 'undefined' ? process.env?.SITE_URL : undefined;
const resolvedDomain = (envDomain ? (envDomain.startsWith('http') ? envDomain : 'https://' + envDomain) : defaultDomain).replace(/\/$/, '');
const resolvedHost = resolvedDomain.replace(/^https?:\/\//, '');

export const siteConfig: SiteConfig = {
  siteName: "Meilleur Scarificateur Thermique",
  siteDomain: resolvedDomain,
  tagline: "Le guide indépendant et comparatif complet des scarificateurs thermiques pour votre pelouse",
  description: "Comparatif indépendant pour choisir le meilleur scarificateur thermique : tests, avis, guides d'achat et sélection par surface, moteur et budget.",
  contactEmail: "contact@" + resolvedHost,
  primaryKeyword: "Meilleur scarificateur thermique",
  homeSeoTitle: "Meilleur scarificateur thermique : Comparatif, Tests & Guide",
  homeH1: "Meilleur scarificateur thermique",
  homeTagline: "Le guide indépendant et comparatif complet des scarificateurs thermiques pour votre pelouse",
  homeDescription: "Comparatif indépendant pour choisir le meilleur scarificateur thermique : tests, avis, guides d'achat et sélection par surface, moteur et budget.",
  affiliate: {
    amazonTag: "amazonwp0b-21",
    disclaimer: "En tant que Partenaire Amazon, ce site réalise un bénéfice sur les achats remplissant les conditions requises."
  },
  theme: {
    primaryColor: "#1E5631",
    primaryHoverColor: "#143D22",
    accentColor: "#D96B27"
  }
};
