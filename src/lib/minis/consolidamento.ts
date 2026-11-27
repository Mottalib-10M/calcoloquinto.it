import { rata, mensileDaTaeg, indennizzo } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { taegIn, qOggi } from './_comuni';
import { soglia } from '../engine';
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
import { pct, dett } from './_kit';
const R = P.rimborso;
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
    { id: 'durata', label: T(l, 'Durata del nuovo prestito (mesi)', 'Term of the new loan (months)'), def: EX.durata_consolidamento, max: 120 }, taegIn(l, soglia('personale', qOggi).tegm, T(l, 'Lo trovi nel preventivo del nuovo prestito. Valore iniziale: tasso medio dei prestiti personali pubblicato per il trimestre', 'It is on the quote for the new loan. Starting value: average personal loan rate published for the quarter'))],
  run: (v) => {
    const res = v.res1 + v.res2 + v.res3, prima = v.rata1 + v.rata2 + v.rata3;
    // Une dette saisie sans nombre de rate (carte revolving) compte au moins pour son residuo.
    const tot = (r: number, m: number, d: number) => Math.max(r * m, d), totPrima = tot(v.rata1, v.mesi1, v.res1) + tot(v.rata2, v.mesi2, v.res2) + tot(v.rata3, v.mesi3, v.res3);
    const ind = (d: number, r: number, m: number) => indennizzo(d, m, Math.max(0, r * m - d));
    const pen = ind(v.res1, v.rata1, v.mesi1) + ind(v.res2, v.rata2, v.mesi2) + ind(v.res3, v.rata3, v.mesi3);
    const cap = res + pen, r = rata(cap, mensileDaTaeg(v.taeg), v.durata), totDopo = r * v.durata;
    return {
      head: [T(l, 'Differenza sul totale da pagare', 'Difference in the total to pay'), (totDopo > totPrima ? '+' : '−') + eur(Math.abs(totDopo - totPrima), l)],
      alert: totDopo > totPrima ? T(l, 'Unire le rate abbassa la rata ma fa pagare di più in tutto.', 'Merging lowers the monthly payment but costs more overall.') : undefined,
      rows: [
        [T(l, 'Nuova rata unica', 'New single payment'), eur(r, l, 2)],
        [T(l, 'Rate di oggi, al mese', 'Today’s payments, per month'), eur(prima, l, 2)],
        [T(l, 'Indennizzi massimi di estinzione anticipata', 'Maximum early repayment charges'), eur(pen, l)],
      ],
      ensuite: { texte: T(l, 'Prima di decidere, chiedi a ogni finanziatore il conteggio del debito residuo: fa fede quello, non questa stima.', 'Before deciding, ask each lender for the payoff statement of what you still owe: that figure counts, not this estimate.') },
      go: [T(l, 'Controlla il costo di un’offerta →', 'Check the cost of an offer →'), T(l, '/it/prestiti-cattivi-pagatori/', '/en/loan-offer-usury-check/')],
      details: dett(l, [
        [T(l, 'Totale ancora da pagare oggi', 'Total still to pay today'), eur(totPrima, l)],
        [T(l, 'Totale con il nuovo prestito', 'Total with the new loan'), eur(totDopo, l)],
      ], T(l, `Il nuovo prestito finanzia il residuo dei debiti e gli eventuali indennizzi di estinzione anticipata. Il calcolo usa il massimo di legge: ${pct(R.indennizzo_oltre_anno, l, 0)} dell’importo rimborsato se manca più di un anno, ${pct(R.indennizzo_entro_anno, l, 1)} se manca un anno o meno, e mai più degli interessi che restavano da pagare. Nulla è dovuto se estingui l’intero debito residuo e questo non supera ${eur(R.esente_fino, l)}, se il contratto è un’apertura di credito o se in quel periodo il tasso non è fisso. Chi estingue ha anche diritto a una riduzione del costo totale del credito proporzionata alla durata che resta, che qui non è calcolata. Per i contratti firmati prima valgono le regole in vigore alla firma: fa fede il conteggio della banca.`, `The new loan finances the debts still owed and any early repayment charges. The calculation uses the legal maximum: ${pct(R.indennizzo_oltre_anno, l, 0)} of the amount repaid if more than a year remains, ${pct(R.indennizzo_entro_anno, l, 1)} if a year or less, and never more than the interest still to be paid. Nothing is due if you repay the whole outstanding balance and it is ${eur(R.esente_fino, l)} or less, if the contract is an overdraft-type credit line, or if the rate is not fixed in that period. Repaying early also entitles you to a reduction in the total cost of credit in proportion to the remaining term, which is not worked out here. For contracts signed earlier, the rules in force at signing apply: the lender’s payoff statement is what counts.`)),
      sources: T(l, 'Testo unico bancario, art. 125-sexies; legge 108/1996, art. 2.', 'Consolidated Banking Act, art. 125-sexies; Law 108/1996, art. 2.'),
    };
  },
});
