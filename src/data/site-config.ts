/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://calcoloquinto.it";
export const SITE_NAMES: Record<string, string> = {"it": "Calcolo Quinto", "en": "Calcolo Quinto"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Quinto";
export const LANG_TAGS: Record<string, string> = {"it": "it-IT", "en": "en-IT"};
export const OG_LOCALES: Record<string, string> = {"it": "it_IT", "en": "en_GB"};
export const LOCALE_TAG = 'it-IT';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
/** Date du dernier vrai changement, tirée de git par scripts/date-maj.mjs (MASTERFACTORY IV.8.2). */
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"it": "Editore di calcolatori indipendenti su cessione del quinto, prestiti INPS, tassi di usura e procedure per i debiti in Italia", "en": "Publisher of independent calculators on salary and pension assignment loans, INPS loans, usury thresholds and debt procedures in Italy"};
export const AUTHOR_DESC: Record<string, string> = {"it": "Radif Partners legge da sé i testi da cui dipende ogni calcolo: il DPR 180/1950 sulla cessione del quinto, il codice di procedura civile sul pignoramento, la legge 108/1996 e i decreti trimestrali del MEF sui tassi di usura, il Testo unico bancario, il Codice della crisi d'impresa, le schede e le tabelle dell'INPS e il codice di condotta dei sistemi di informazioni creditizie. Il browser ne ricava la rata che si può cedere, il costo di un prestito, la soglia di usura del trimestre e le date che contano. Radif Partners non è una banca né un intermediario, non propone né consiglia prestiti e non riceve commissioni.", "en": "Radif Partners reads the texts behind every calculation itself: Presidential Decree 180/1950 on salary and pension assignment, the Code of Civil Procedure on garnishment, Law 108/1996 and the Treasury's quarterly usury decrees, the Consolidated Banking Act, the Business Crisis Code, INPS guidance and tables, and the code of conduct for credit bureaus. Your browser turns them into the instalment you can assign, the cost of a loan, the quarter's usury threshold and the dates that matter. Radif Partners is not a bank or a broker, offers or recommends no loan and takes no commission."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"it": ["Cessione del quinto dello stipendio e della pensione (DPR 180/1950)", "Delega di pagamento", "Piccoli prestiti e prestiti pluriennali INPS", "Tassi effettivi globali medi e tassi soglia di usura", "Pignoramento di stipendio e pensione (art. 545 c.p.c.)", "Sovraindebitamento ed esdebitazione (Codice della crisi)", "Segnalazioni nei sistemi di informazioni creditizie", "Surroga e rinegoziazione del mutuo"], "en": ["Salary and pension assignment loans in Italy", "Payment delegation from salary", "INPS small and multi-year loans", "Italian usury rate thresholds", "Garnishment of wages and pensions in Italy", "Over-indebtedness and debt discharge in Italy", "Credit bureau records in Italy", "Mortgage portability and renegotiation in Italy"]};
export const CONTACT_EMAIL = "contatti@calcoloquinto.it";
export const THEME_COLOR = '#A3172B';
export const LOGO_SYMBOL = 'CQ';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-FHJVQ7HT3T';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwx44a8rh';
export const INDEXNOW_KEY = '1e33693b43964db9f1b3467721ea98a5';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Francia / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
