/** Champs partagés par plusieurs mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import type { MiniInput } from '../mini-types';
import { P } from '../engine/params';
import { trimestreCorrente, soglia, categoriaCessione } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, EX, pct, type L } from './_kit';
export const qOggi = trimestreCorrente(BUILD_TODAY);
export const trimLabel = (q: number, l: L) => { const t = P.usura.trimestri[q]; return T(l, `${q + 1}° trimestre ${t.id.slice(0, 4)}`, `Q${q + 1} ${t.id.slice(0, 4)}`); };
export const netto = (l: L, label?: string): MiniInput => ({ id: 'netto', label: label ?? T(l, 'Stipendio netto mensile (in busta paga)', 'Net monthly pay (on the payslip)'), def: EX.netto, unit: '€', max: 50000, help: T(l, 'Il netto dopo tasse e contributi, senza tredicesima', 'Net of tax and contributions, without the 13th month') });
export const durataSel = (l: L, def = EX.durata): MiniInput => ({ id: 'durata', label: T(l, 'Durata', 'Length'), def, options: [24, 36, 48, 60, 72, 84, 96, 108, 120].map((m) => ({ value: String(m), label: T(l, `${m} mesi (${m / 12} anni)`, `${m} months (${m / 12} years)`) })) });
/** TAEG proposé par défaut : le TEGM de la cessione oltre 15 000 € du trimestre en cours (taux moyen pratiqué). */
export const taegDef = () => soglia('cessione_oltre', qOggi).tegm;
export const taegIn = (l: L, def = taegDef(), help?: string): MiniInput => ({ id: 'taeg', label: T(l, 'TAEG del prestito', 'APR (TAEG) of the loan'), def, unit: '%', max: 30, decimals: 2, help: help ?? T(l, `Lo trovi nel preventivo (SECCI). Valore iniziale: tasso medio delle cessioni oltre 15.000 € nel ${trimLabel(qOggi, 'it')}`, `It is on the quote (SECCI form). Starting value: average rate for assignments above €15,000 in ${trimLabel(qOggi, 'en')}`) });
export const sogliaRiga = (importo: number, taeg: number, l: L): [string, string] => { const s = soglia(categoriaCessione(importo), qOggi); return [T(l, `Tasso soglia usura (${trimLabel(qOggi, l)})`, `Usury cap (${trimLabel(qOggi, l)})`), `${pct(s.soglia / 100, l, 2)}${taeg > s.soglia ? T(l, ' – superato', ' – exceeded') : ''}`]; };
