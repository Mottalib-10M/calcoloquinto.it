import { pluriennale, taegInps, quinto } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Prestito pluriennale INPS: rata e tetto del quinto', 'INPS multi-year loan: instalment and one-fifth cap'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.importo, l)} in ${v.durata} rate, ${eur(v.netto, l)} netti, ${v.eta} anni`, `Example: ${eur(v.importo, l)} over ${v.durata} instalments, ${eur(v.netto, l)} net, age ${v.eta}`),
  inputs: [
    { id: 'importo', label: T(l, 'Importo richiesto', 'Amount requested'), def: EX.importo, unit: '€', max: 200000 },
    { id: 'durata', label: T(l, 'Durata', 'Term'), def: 120, options: P.inps.durate_pluriennale.map((m) => ({ value: String(m), label: T(l, `${m / 12} anni (${m} rate)`, `${m / 12} years (${m} instalments)`) })) },
    { id: 'netto', label: T(l, 'Stipendio o pensione netta', 'Net pay or pension'), def: EX.netto, unit: '€', max: 50000 },
    { id: 'eta', label: T(l, 'La tua età oggi', 'Your age today'), def: EX.eta, max: 99 },
  ],
  run: (v) => {
    const d = v.durata as 60 | 120, p = pluriennale(v.importo, d), q = quinto(v.netto), taeg = taegInps(d, Math.ceil(v.eta + d / 12));
    return {
      head: [T(l, 'Rata mensile', 'Monthly instalment'), eur(p.rata, l, 2)],
      alert: p.rata > q + 0.005 ? T(l, `La rata supera il quinto (${eur(q, l, 2)}): l’INPS concede un importo più basso.`, `The instalment exceeds one fifth (${eur(q, l, 2)}): INPS grants a lower amount.`) : taeg === null ? T(l, 'Età fuori dalla tabella INPS per questa durata.', 'Age outside the INPS table for this term.') : undefined,
      rows: [
        [T(l, 'Quinto del netto', 'One fifth of net pay'), eur(q, l, 2)],
        [T(l, 'Tasso nominale (TAN)', 'Nominal rate (TAN)'), pct(P.inps.tan_pluriennale / 100, l, 2)],
        [T(l, 'TAEG INPS per la tua età a fine prestito', 'INPS APR for your age at the end'), taeg === null ? '—' : pct(taeg / 100, l, 2)],
        [T(l, 'Spese di amministrazione', 'Administration fee'), eur(p.spese, l, 2)],
        [T(l, 'Totale delle rate', 'Total of instalments'), eur(p.totale, l)],
      ],
      details: T(l, 'Il pluriennale diretto si chiede per una delle finalità previste dal regolamento INPS, da documentare. Dura cinque o dieci anni; il rinnovo è possibile dopo due o quattro anni, o un anno dopo un’estinzione anticipata.', 'The multi-year direct loan is granted for one of the purposes in the INPS rules, which must be documented. It runs five or ten years; renewal is possible after two or four years, or a year after early repayment.'),
      sources: T(l, 'INPS, scheda Prestito pluriennale diretto; tabelle TAN e TAEG INPS in vigore dal 1° maggio 2020.', 'INPS multi-year direct loan page; INPS nominal rate and APR tables in force since 1 May 2020.'),
    };
  },
});
