import { cedibilePensione, soglia, categoriaCessione, taegDaFlussi } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, EX, type L } from './_kit';
import { qOggi, trimLabel, esclusioni, minimoHelp, ANNI_MAX } from './_comuni';
import type { MiniSpec } from '../mini-types';
const ok = (b: boolean, l: L) => (b ? T(l, 'superato', 'passed') : T(l, 'non superato', 'failed'));
export default (l: L): MiniSpec => ({
  title: T(l, 'I controlli dell’INPS sul tuo contratto', 'The INPS checks on your contract'),
  cta: '',
  exemple: (v) => T(l, `Esempio: pensione netta di ${eur(v.netto, l)}, ${eur(v.ricevuto, l)} ricevuti, rata di ${eur(v.rata, l)} per ${v.mesi} mesi`, `Example: net pension of ${eur(v.netto, l)}, ${eur(v.ricevuto, l)} received, instalment of ${eur(v.rata, l)} for ${v.mesi} months`),
  inputs: [
    { id: 'netto', label: T(l, 'Pensione netta mensile', 'Net monthly pension'), def: EX.pensione, unit: '€', max: 50000 },
    { id: 'ricevuto', label: T(l, 'Somma che ricevi sul conto', 'Amount paid into your account'), def: 22000, unit: '€', max: 500000, help: T(l, 'Il netto erogato, dopo spese e commissioni', 'What you actually receive, after charges and fees') },
    { id: 'rata', label: T(l, 'Rata mensile del contratto', 'Monthly instalment in the contract'), def: 300, unit: '€', max: 50000 },
    { id: 'mesi', label: T(l, 'Numero di rate', 'Number of instalments'), def: P.quinto.durata_max_mesi, max: 240 },
    { id: 'minimo', label: T(l, 'Trattamento minimo dell’anno', 'Minimum pension of the year'), def: 0, unit: '€', max: 5000, decimals: 2, avance: true, help: minimoHelp(l) },
  ],
  run: (v) => {
    const taeg = taegDaFlussi(v.ricevuto, v.rata, v.mesi), s = soglia(categoriaCessione(v.ricevuto), qOggi);
    const c1 = v.rata <= cedibilePensione(v.netto, v.minimo) + 0.005, c2 = v.mesi <= P.quinto.durata_max_mesi, c3 = taeg <= s.soglia;
    const n = [c1, c2, c3].filter(Boolean).length;
    return {
      head: [T(l, 'Controlli superati', 'Checks passed'), `${n} / 3`],
      verdict: true,
      alert: n < 3 ? T(l, 'Almeno un controllo non è superato: l’INPS verifica queste condizioni prima di stabilire il piano di trattenute sulla pensione.', 'At least one check fails: INPS verifies these conditions before it sets up the deduction plan on the pension.') : undefined,
      rows: [
        [T(l, 'Rata entro il quinto cedibile', 'Instalment within the assignable fifth'), `${ok(c1, l)} (${eur(cedibilePensione(v.netto, v.minimo), l, 2)})`],
        [T(l, `Durata entro ${ANNI_MAX} anni`, `Length within ${ANNI_MAX} years`), ok(c2, l)],
        [T(l, `TAEG calcolato entro la soglia antiusura (${trimLabel(qOggi, l)})`, `Computed APR within the usury cap (${trimLabel(qOggi, l)})`), `${ok(c3, l)} (${pct(taeg / 100, l, 2)} / ${pct(s.soglia / 100, l, 4)})`],
        [T(l, 'Tutte le spese indicate nel contratto', 'Every charge stated in the contract'), T(l, 'da verificare tu sul contratto e sul modulo europeo con le condizioni del prestito (SECCI)', 'check it yourself on the contract and on the European form setting out the loan terms (SECCI)')],
      ],
      note: T(l, 'Il calcolo non conosce due verifiche dell’INPS: i requisiti di legge della banca e, se la banca è convenzionata con l’INPS, il tasso convenzionale della tua fascia di età.', 'The tool cannot run two of the INPS checks: the lender’s legal requirements and, if the lender has signed the INPS agreement, the agreed rate for your age band.'),
      go: c1
        ? [T(l, 'Vedi i tassi soglia di tutte le categorie →', 'See the usury caps for every category →'), T(l, '/it/tassi-di-usura/', '/en/usury-rate-thresholds/')]
        : [T(l, 'Ricalcola la rata massima sulla pensione →', 'Recalculate the maximum instalment on the pension →'), T(l, '/it/cessione-quinto-pensionati/', '/en/pension-assignment/')],
      details: T(l, `Il TAEG è ricavato da ciò che ricevi e da ciò che restituisci: comprende le spese, le commissioni e le polizze che paghi tu. È un’indicazione: la legge confronta con la soglia un tasso simile al TAEG, calcolato senza imposte e tasse. L’INPS verifica anche che la pensione sia cedibile. Sono esclusi: ${esclusioni(l)}.`, `The APR is worked out from what you receive and what you repay: it includes the charges, fees and insurance you pay. It is an indication: the law compares with the cap a rate similar to the APR, worked out without taxes. INPS also checks that the pension can be assigned. Excluded: ${esclusioni(l)}.`),
      sources: T(l, 'INPS, scheda «La cessione del quinto della pensione»; DPR 180/1950, art. 1; legge 108/1996, art. 2; codice penale, art. 644; decreto MEF del trimestre.', 'INPS page on pension assignment; Presidential Decree 180/1950, art. 1; Law 108/1996, art. 2; Criminal Code, art. 644; Treasury decree for the quarter.'),
    };
  },
});
