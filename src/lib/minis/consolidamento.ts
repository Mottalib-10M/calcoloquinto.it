import { rata, mensileDaTaeg, indennizzo } from '../engine';
import { T, eur, type L } from './_kit';
import { taegIn, qOggi } from './_comuni';
import { soglia } from '../engine';
import type { MiniSpec } from '../mini-types';
const deb = (l: L, k: number, r: number, m: number, res: number) => [
  { id: `res${k}`, label: T(l, `Debito ${k}: residuo da pagare`, `Debt ${k}: amount still owed`), def: res, unit: '€', max: 500000, ...(k > 1 ? { avance: k > 2 } : {}) },
  { id: `rata${k}`, label: T(l, `Debito ${k}: rata mensile`, `Debt ${k}: monthly payment`), def: r, unit: '€', max: 50000, ...(k > 2 ? { avance: true } : {}) },
  { id: `mesi${k}`, label: T(l, `Debito ${k}: rate che mancano`, `Debt ${k}: payments left`), def: m, max: 360, ...(k > 2 ? { avance: true } : {}) },
];
export default (l: L): MiniSpec => ({
  title: T(l, 'Unire le rate: cosa cambia ogni mese e alla fine', 'Merging your payments: monthly and overall'),
  cta: '',
  exemple: () => T(l, 'Esempio: un prestito auto e una carta revolving', 'Example: a car loan and a revolving card'),
  inputs: [...deb(l, 1, 280, 36, 9000), ...deb(l, 2, 150, 48, 5000), ...deb(l, 3, 0, 0, 0),
    { id: 'durata', label: T(l, 'Durata del nuovo prestito (mesi)', 'Term of the new loan (months)'), def: 84, max: 120 }, taegIn(l, soglia('personale', qOggi).tegm, T(l, 'Valore iniziale: tasso medio dei prestiti personali nel trimestre', 'Starting value: average personal loan rate this quarter'))],
  run: (v) => {
    const res = v.res1 + v.res2 + v.res3, prima = v.rata1 + v.rata2 + v.rata3;
    const totPrima = v.rata1 * v.mesi1 + v.rata2 * v.mesi2 + v.rata3 * v.mesi3;
    const pen = indennizzo(v.res1, v.mesi1) + indennizzo(v.res2, v.mesi2) + indennizzo(v.res3, v.mesi3);
    const cap = res + pen, r = rata(cap, mensileDaTaeg(v.taeg), v.durata), totDopo = r * v.durata;
    return {
      head: [T(l, 'Differenza sul totale da pagare', 'Difference in the total to pay'), (totDopo > totPrima ? '+' : '−') + eur(Math.abs(totDopo - totPrima), l)],
      alert: totDopo > totPrima ? T(l, 'Unire le rate abbassa la rata ma fa pagare di più in tutto.', 'Merging lowers the monthly payment but costs more overall.') : undefined,
      rows: [
        [T(l, 'Rate di oggi, al mese', 'Today’s payments, per month'), eur(prima, l, 2)],
        [T(l, 'Nuova rata unica', 'New single payment'), eur(r, l, 2)],
        [T(l, 'Totale ancora da pagare oggi', 'Total still to pay today'), eur(totPrima, l)],
        [T(l, 'Totale con il nuovo prestito', 'Total with the new loan'), eur(totDopo, l)],
        [T(l, 'Indennizzi di estinzione anticipata', 'Early repayment charges'), eur(pen, l)],
      ],
      details: T(l, 'Il residuo dei debiti è finanziato dal nuovo prestito insieme agli eventuali indennizzi (1% del residuo, 0,5% nell’ultimo anno, nulla fino a 10.000 €). I mutui seguono altre regole.', 'The debts still owed are financed by the new loan with any early repayment charges (1% of the debt, 0.5% in the last year, nothing up to €10,000). Mortgages follow other rules.'),
      sources: T(l, 'Testo unico bancario, art. 125-sexies; legge 108/1996, art. 2.', 'Consolidated Banking Act, art. 125-sexies; Law 108/1996, art. 2.'),
    };
  },
});
