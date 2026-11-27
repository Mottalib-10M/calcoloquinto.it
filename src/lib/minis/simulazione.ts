import { rata, mensileDaTaeg, quinto } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, dett, EX, type L } from './_kit';
import { durataSel, taegIn, sogliaRiga, eContratto } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Rata e costo per un importo', 'Instalment and cost for an amount'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.importo, l)} in ${v.durata} mesi, netto di ${eur(v.netto, l)}`, `Example: ${eur(v.importo, l)} over ${v.durata} months, net pay of ${eur(v.netto, l)}`),
  inputs: [
    { id: 'importo', label: T(l, 'Importo del prestito', 'Loan amount'), def: EX.importo, unit: '€', max: 200000 },
    durataSel(l), taegIn(l),
    { id: 'netto', label: T(l, 'Stipendio o pensione netta', 'Net pay or pension'), def: EX.netto, unit: '€', max: 50000 },
  ],
  run: (v) => {
    const r = rata(v.importo, mensileDaTaeg(v.taeg), v.durata), q = quinto(v.netto);
    return {
      head: [T(l, 'Rata mensile', 'Monthly instalment'), eur(r, l, 2)],
      alert: r > q + 0.005 ? T(l, `La rata supera il quinto (${eur(q, l, 2)}): importo non ottenibile con la cessione su questa durata.`, `The instalment exceeds one fifth (${eur(q, l, 2)}): this amount cannot be raised by assignment over this term.`) : undefined,
      rows: [
        [T(l, 'Quanto ti costa (interessi e spese)', 'What it costs you (interest and charges)'), eur(r * v.durata - v.importo, l)],
        [T(l, 'Totale che restituisci', 'Total you repay'), eur(r * v.durata, l)],
        [T(l, 'Quinto disponibile', 'Fifth available'), eur(q, l, 2)],
      ],
      ensuite: eContratto(l),
      go: [T(l, 'Vedi i tassi soglia di tutte le categorie →', 'See the usury caps for every category →'), T(l, '/it/tassi-di-usura/', '/en/usury-rate-thresholds/')],
      details: dett(l, [sogliaRiga(v.importo, v.taeg, l)], T(l, `Se rimborsi prima, hai diritto a una riduzione del costo totale del credito proporzionata alla durata che resta: riguarda gli interessi e tutti i costi a tuo carico, anche quelli pagati all’inizio; restano fuori le imposte. La banca può chiedere un indennizzo, se giustificato da costi legati al rimborso: al massimo ${pct(P.rimborso.indennizzo_oltre_anno, l, 0)} dell’importo rimborsato se manca più di un anno, ${pct(P.rimborso.indennizzo_entro_anno, l, 1)} se manca un anno o meno, e mai più degli interessi che restavano da pagare. Nessun indennizzo se rimborsi l’intero debito residuo e questo non supera ${eur(P.rimborso.esente_fino, l)}.`, `If you repay early, you are entitled to a reduction in the total cost of credit in proportion to the remaining term: it covers interest and every cost charged to you, including upfront ones; taxes are left out. The lender may ask for compensation, if justified by costs linked to the repayment: at most ${pct(P.rimborso.indennizzo_oltre_anno, l, 0)} of the amount repaid if more than a year remains, ${pct(P.rimborso.indennizzo_entro_anno, l, 1)} if a year or less, and never more than the interest still to be paid. None if you repay the whole remaining debt and it is ${eur(P.rimborso.esente_fino, l)} or less.`)),
      sources: T(l, 'DPR 180/1950, art. 5; Testo unico bancario, art. 125-sexies; legge 108/1996, art. 2.', 'Presidential Decree 180/1950, art. 5; Consolidated Banking Act, art. 125-sexies; Law 108/1996, art. 2.'),
    };
  },
});
