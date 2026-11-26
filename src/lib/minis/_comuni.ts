/** Champs partagés par plusieurs mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import type { MiniInput } from '../mini-types';
import { P } from '../engine/params';
import { trimestreCorrente, soglia, categoriaCessione } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, EX, pct, eur, type L } from './_kit';
export const qOggi = trimestreCorrente(BUILD_TODAY);
export const trimLabel = (q: number, l: L) => { const t = P.usura.trimestri[q]; return T(l, `${q + 1}° trimestre ${t.id.slice(0, 4)}`, `Q${q + 1} ${t.id.slice(0, 4)}`); };
/** Durée maximale de la cessione en années (DPR 180/1950 art. 1, 5, 52). */
export const ANNI_MAX = P.quinto.durata_max_mesi / 12;
export const netto = (l: L, label?: string): MiniInput => ({ id: 'netto', label: label ?? T(l, 'Stipendio netto mensile (in busta paga)', 'Net monthly pay (on the payslip)'), def: EX.netto, unit: '€', max: 50000, help: T(l, 'Il netto mensile della busta paga, senza tredicesima', 'The monthly net amount on your payslip, without the 13th month') });
export const durataSel = (l: L, def = EX.durata): MiniInput => ({ id: 'durata', label: T(l, 'Durata', 'Length'), def, options: Array.from({ length: ANNI_MAX - 1 }, (_, k) => (k + 2) * 12).map((m) => ({ value: String(m), label: T(l, `${m} mesi (${m / 12} anni)`, `${m} months (${m / 12} years)`) })) });
/** TAEG proposé par défaut : le TEGM de la cessione au-delà du seuil de montant, publié pour le trimestre en cours. */
export const taegDef = () => soglia('cessione_oltre', qOggi).tegm;
export const taegIn = (l: L, def = taegDef(), help?: string): MiniInput => ({ id: 'taeg', label: T(l, 'TAEG (costo annuo del prestito, spese comprese)', 'APR (TAEG: yearly cost of the loan, charges included)'), def, unit: '%', max: 30, decimals: 2, help: help ?? T(l, `Lo trovi nel modulo europeo con le condizioni del prestito (SECCI). Valore iniziale: tasso medio delle cessioni oltre ${eur(P.usura.limite_cessione, 'it')} pubblicato per il ${trimLabel(qOggi, 'it')}`, `It is on the European form setting out the loan terms (SECCI). Starting value: average rate for assignments above ${eur(P.usura.limite_cessione, 'en')} published for ${trimLabel(qOggi, 'en')}`) });
/** Ligne « seuil d'usure » : 4 décimales, comme l'Allegato A des décrets. */
export const sogliaRiga = (importo: number, taeg: number, l: L): [string, string] => { const s = soglia(categoriaCessione(importo), qOggi); return [T(l, `Tasso soglia di usura, il limite di legge (${trimLabel(qOggi, l)})`, `Usury cap, the legal limit (${trimLabel(qOggi, l)})`), `${pct(s.soglia / 100, l, 4)}${taeg > s.soglia ? T(l, ' – superato', ' – exceeded') : ''}`]; };
/** L. 108/1996 art. 2, c.p. art. 644 : la loi compare un taux analogue au TAEG, hors impôts et taxes → un TAEG au-dessus du seuil est un signal, pas un verdict. */
export const avvisoSoglia = (l: L) => T(l, 'Questo TAEG supera il tasso soglia del trimestre: è un segnale da far verificare. La legge confronta un tasso simile al TAEG, calcolato senza imposte e tasse.', 'This APR is above the quarter’s usury cap: have it checked. The law compares a rate similar to the APR, worked out without taxes.');
/** Prestations non cessibles selon la fiche INPS « La cessione del quinto della pensione ». */
export const esclusioni = (l: L) => T(l, 'assegni e pensioni sociali, invalidità civili, assegni per l’assistenza ai pensionati per inabilità, assegni di sostegno al reddito, assegni al nucleo familiare, prestazioni di esodo, APE Sociale e pensioni integrate al minimo', 'social allowances and social pensions, civil disability benefits, care allowances for pensioners unable to work, income-support allowances, family allowances, early-exit benefits, APE Sociale and pensions topped up to the minimum');
export const minimoHelp = (l: L) => T(l, 'Importo minimo di pensione fissato ogni anno per legge: la pensione non può scendere sotto. Lascia 0 se non lo conosci', 'Minimum pension amount set by law each year: the pension cannot fall below it. Leave 0 if you do not know it');
