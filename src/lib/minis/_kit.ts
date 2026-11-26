/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber } from '../format';
export type L = 'it' | 'en';
export const T = <A>(l: L, it: A, en: A) => (l === 'en' ? en : it);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const pct = (x: number, l: L, d = 1) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
const MOIS = { it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
/** « mars 2027 » / « March 2027 » à partir d'une date ISO. */
export const moisAnnee = (iso: string, l: L) => { const [y, m] = iso.split('-').map(Number); return `${MOIS[l][m - 1]} ${y}`; };
export const moisOptions = (l: L) => MOIS[l].map((m, i) => ({ value: String(i + 1), label: m }));
export const yesNoOpts = (l: L) => [{ value: '0', label: 'No' }, { value: '1', label: l === 'en' ? 'Yes' : 'Sì' }];
import { jour, iso } from '../engine/dates';
import { P } from '../engine/params';
/** Valeurs du personnage d'exemple (params.exemple) : un seul exemple pour tout le site. */
export const EX = P.exemple.valeurs;
/** Champ date : valeur par défaut depuis une date ISO ; lecture en ISO dans `run`. */
export const J = jour;
export const D = (v: number) => iso(v);
/** Date lisible dans la langue (« 1. Dezember 2026 », « 1 December 2026 »), jour de semaine compris si `wt`. */
export const datum = (isoD: string, l: L, wt = false) => new Intl.DateTimeFormat(l === 'en' ? 'en-GB' : 'it-IT', { ...(wt ? { weekday: 'long' } : {}), day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(isoD + 'T00:00:00Z'));
