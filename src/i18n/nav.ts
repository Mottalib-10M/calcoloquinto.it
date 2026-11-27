import { route, type Locale } from './routes';
import { pageById, PAGES } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  it: { home: 'Cessione del quinto', method: 'Metodo e fonti', about: 'Chi siamo', widget: 'Inserisci lo strumento', contact: 'Contatti', editorial: 'Politica editoriale', privacy: 'Privacy', terms: 'Note legali', cookies: 'Cookie' },
  en: { home: 'Assignment loan', method: 'Method and sources', about: 'About', widget: 'Embed the tool', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu per situazione (trame 2026-11-25, §17.9) : 5 rubriche brevi (l'intestazione sta in 1 024 px), una riga `sub`.
const RUBRIQUES: Array<{ g: Group; it: [string, string]; en: [string, string] }> = [
  { g: 'quinto', it: ['Quinto', 'Stipendio, pensione, rinnovo, delega'], en: ['Assignment', 'Salary, pension, renewal, delegation'] },
  { g: 'inps', it: ['Prestiti INPS', 'Piccolo prestito, pluriennale, ex INPDAP'], en: ['INPS loans', 'Small loan, multi-year, ex INPDAP'] },
  { g: 'crif', it: ['CRIF e usura', 'Controlla un’offerta, segnalazioni, tassi soglia'], en: ['Credit, usury', 'Check an offer, bureau records, usury caps'] },
  { g: 'debiti', it: ['Debiti', 'Consolidamento, esdebitazione, protesti'], en: ['Debts', 'Consolidation, discharge, protests'] },
  { g: 'mutuo', it: ['Mutuo', 'Surroga, rinegoziazione'], en: ['Mortgage', 'Portability, renegotiation'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> =>
  RUBRIQUES.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: PAGES.filter((p) => p.group === c.g).map((p) => link(p.id, lang)) })).filter((c) => c.links.length);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'it' ? 'Il sito' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Un solo paese : nessuna scelta di regione (trame : `navChoix` facoltativo). */
export const navChoix = undefined;
