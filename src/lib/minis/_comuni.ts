/** Champs partagés par plusieurs mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import type { MiniInput } from '../mini-types';
import { P } from '../engine/params';
import { trimestreCorrente, trimestreDi, soglia, categoriaCessione } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, EX, pctS, eur, type L } from './_kit';
export const qOggi = trimestreCorrente(BUILD_TODAY);
/** Vrai quand aucun décret saisi ne couvre la date (trimestre suivant pas encore publié ou pas encore saisi). */
export const inAttesa = (d: string) => trimestreDi(d) < 0;
export const trimLabel = (q: number, l: L, d: string = BUILD_TODAY) => { const t = P.usura.trimestri[q]; const att = inAttesa(d) && q === P.usura.trimestri.length - 1 ? T(l, ', ultimo decreto pubblicato', ', latest decree published') : ''; return T(l, `${t.id.slice(-1)}° trimestre ${t.id.slice(0, 4)}${att}`, `Q${t.id.slice(-1)} ${t.id.slice(0, 4)}${att}`); };
/** Durée maximale de la cessione en années (DPR 180/1950 art. 1, 5, 52). */
export const ANNI_MAX = P.quinto.durata_max_mesi / 12;
export const netto = (l: L, label?: string): MiniInput => ({ id: 'netto', label: label ?? T(l, 'Stipendio netto mensile (in busta paga)', 'Net monthly pay (on the payslip)'), def: EX.netto, unit: '€', max: 50000, help: T(l, 'Il netto mensile della busta paga, senza tredicesima', 'The monthly net amount on your payslip, without the 13th month') });
export const durataSel = (l: L, def = EX.durata): MiniInput => ({ id: 'durata', label: T(l, 'Durata', 'Length'), def, options: Array.from({ length: ANNI_MAX - 1 }, (_, k) => (k + 2) * 12).map((m) => ({ value: String(m), label: T(l, `${m} mesi (${m / 12} anni)`, `${m} months (${m / 12} years)`) })) });
/** TAEG proposé par défaut : le TEGM de la cessione au-delà du seuil de montant, publié pour le trimestre en cours. */
export const taegDef = () => soglia('cessione_oltre', qOggi).tegm;
export const taegIn = (l: L, def = taegDef(), help?: string): MiniInput => ({ id: 'taeg', label: T(l, 'TAEG (costo annuo del prestito, spese comprese)', 'APR (TAEG: yearly cost of the loan, charges included)'), def, unit: '%', max: 30, decimals: 2, help: help ?? T(l, `È la percentuale «TAEG» scritta nel preventivo o nel contratto. Valore di esempio: il tasso medio ufficiale delle cessioni oltre ${eur(P.usura.limite_cessione, 'it')} nel ${trimLabel(qOggi, 'it')}`, `The «TAEG» percentage on the quote or contract. Example value: the official average rate for assignments above ${eur(P.usura.limite_cessione, 'en')} in ${trimLabel(qOggi, 'en')}`) });
/** Ligne « seuil d'usure » : 4 décimales, comme l'Allegato A des décrets. */
export const sogliaRiga = (importo: number, taeg: number, l: L): [string, string] => { const c = categoriaCessione(importo), s = soglia(c, qOggi); return [T(l, `Soglia di usura, il limite di legge (${P.usura.categorie[c].it.toLowerCase()}, ${trimLabel(qOggi, l)})`, `Usury cap, the legal limit (${P.usura.categorie[c].en.toLowerCase()}, ${trimLabel(qOggi, l)})`), `${pctS(s.soglia, l)}${taeg > s.soglia ? T(l, ' – superata', ' – exceeded') : ''}`]; };
/** L. 108/1996 art. 2, c.p. art. 644 : la loi compare un taux analogue au TAEG, hors impôts et taxes → un TAEG au-dessus du seuil est un signal, pas un verdict. */
export const avvisoSoglia = (l: L) => T(l, 'Questo TAEG supera il tasso soglia del trimestre: è un segnale da far verificare. La legge confronta un tasso simile al TAEG, calcolato senza imposte e tasse.', 'This APR is above the quarter’s usury cap: have it checked. The law compares a rate similar to the APR, worked out without taxes.');
/** Prestations non cessibles selon la fiche INPS « La cessione del quinto della pensione ». */
export const esclusioni = (l: L) => T(l, 'assegni e pensioni sociali, invalidità civili, assegni per l’assistenza ai pensionati per inabilità, assegni di sostegno al reddito, assegni al nucleo familiare, prestazioni di esodo, APE Sociale e pensioni integrate al minimo', 'social allowances and social pensions, civil disability benefits, care allowances for pensioners unable to work, income-support allowances, family allowances, early-exit benefits, APE Sociale and pensions topped up to the minimum');
/** Étapes suivantes communes, tirées des sources lues (reports/sources-lues). */
// TUB art. 125-bis c. 6 : clause sur un coût laissé hors du TAEG = nulle.
export const eContratto = (l: L) => ({ texte: T(l, 'Controlla che il TAEG scritto nel contratto comprenda ogni costo a tuo carico: una clausola su un costo lasciato fuori dal TAEG è nulla.', 'Check that the APR written in the contract includes every cost you pay: a clause on a cost left out of the APR is void.') });
// TUB art. 128-bis c. 3-bis : la Banca d'Italia, saisie d'un esposto, indique l'ABF.
export const eEsposto = (l: L) => ({ texte: T(l, 'Puoi presentare un esposto alla Banca d’Italia: nella risposta ti indica l’Arbitro bancario finanziario, che decide le controversie con banche e finanziarie.', 'You can file a complaint with the Bank of Italy: its reply points you to the Banking and Financial Ombudsman, which settles disputes with banks and lenders.') });
// Fiche INPS « La cessione del quinto della pensione » : comunicazione di cedibilità, en sede ou par la banque conventionnée.
export const eCedibilita = (l: L) => ({ texte: T(l, 'Chiedi all’INPS la comunicazione di cedibilità, in una sede INPS o tramite una banca convenzionata: indica la rata massima esatta della tua pensione.', 'Ask INPS for the assignability statement, at an INPS office or through a lender that signed the INPS agreement: it gives the exact maximum instalment on your pension.') });
