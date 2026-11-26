import { rata, mensileDaTaeg, quinto } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { durataSel, taegIn, sogliaRiga } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Rata e costo per l’importo che ti serve', 'Instalment and cost for the amount you need'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.importo, l)} in ${v.durata} mesi, netto di ${eur(v.netto, l)}`, `Example: ${eur(v.importo, l)} over ${v.durata} months, net pay of ${eur(v.netto, l)}`),
  inputs: [
    { id: 'importo', label: T(l, 'Importo che ti serve', 'Amount you need'), def: EX.importo, unit: '€', max: 200000 },
    durataSel(l), taegIn(l),
    { id: 'netto', label: T(l, 'Stipendio o pensione netta', 'Net pay or pension'), def: EX.netto, unit: '€', max: 50000 },
  ],
  run: (v) => {
    const r = rata(v.importo, mensileDaTaeg(v.taeg), v.durata), q = quinto(v.netto);
    return {
      head: [T(l, 'Rata mensile', 'Monthly instalment'), eur(r, l, 2)],
      alert: r > q + 0.005 ? T(l, `La rata supera il quinto (${eur(q, l, 2)}): importo non ottenibile con la cessione su questa durata.`, `The instalment exceeds one fifth (${eur(q, l, 2)}): this amount cannot be raised by assignment over this term.`) : undefined,
      rows: [
        [T(l, 'Totale restituito', 'Total repaid'), eur(r * v.durata, l)],
        [T(l, 'Costo totale', 'Total cost'), eur(r * v.durata - v.importo, l)],
        [T(l, 'Quinto disponibile', 'Fifth available'), eur(q, l, 2)],
        sogliaRiga(v.importo, v.taeg, l),
      ],
      details: T(l, 'Se estingui prima, il costo si riduce degli interessi e dei costi legati alla durata residua; la banca può chiedere un indennizzo dell’1% del debito residuo (0,5% nell’ultimo anno), mai sopra 10.000 € di debito.', 'If you repay early, the cost falls by the interest and the term-related charges; the lender may ask for compensation of 1% of the remaining debt (0.5% in the last year), never on debts up to €10,000.'),
      sources: T(l, 'DPR 180/1950, art. 5; Testo unico bancario, art. 125-sexies; legge 108/1996, art. 2.', 'Presidential Decree 180/1950, art. 5; Consolidated Banking Act, art. 125-sexies; Law 108/1996, art. 2.'),
    };
  },
});
