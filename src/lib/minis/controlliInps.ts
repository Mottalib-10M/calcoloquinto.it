import { cedibilePensione, soglia, categoriaCessione, taegDaFlussi } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, pctS, EX, type L } from './_kit';
import { qOggi, trimLabel, esclusioni, ANNI_MAX, eCedibilita, eEsposto } from './_comuni';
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
  ],
  run: (v) => {
    const taeg = taegDaFlussi(v.ricevuto, v.rata, v.mesi), s = soglia(categoriaCessione(v.ricevuto), qOggi);
    const c1 = v.rata <= cedibilePensione(v.netto) + 0.005, c2 = v.mesi <= P.quinto.durata_max_mesi, c3 = taeg <= s.soglia;
    const n = [c1, c2, c3].filter(Boolean).length;
    return {
      verdict: true,
      reponse: n === 3 ? T(l, 'Superati tutti e 3 i controlli', 'All 3 checks passed') : T(l, `${3 - n} controll${3 - n === 1 ? 'o' : 'i'} su 3 non superat${3 - n === 1 ? 'o' : 'i'}`, `${3 - n} of 3 checks failed`),
      head: [T(l, 'Quanto ti costa il prestito (paghi in più di quanto ricevi)', 'What the loan costs you (paid on top of what you receive)'), eur(v.rata * v.mesi - v.ricevuto, l)],
      rows: [
        [T(l, 'Rata entro il quinto della pensione', 'Instalment within one fifth of the pension'), `${ok(c1, l)} (${eur(cedibilePensione(v.netto), l, 2)})`],
        [T(l, `Durata entro ${ANNI_MAX} anni`, `Length within ${ANNI_MAX} years`), ok(c2, l)],
        [T(l, `TAEG entro la soglia di usura (${trimLabel(qOggi, l)})`, `APR within the usury cap (${trimLabel(qOggi, l)})`), `${ok(c3, l)} (${pct(taeg / 100, l, 2)} / ${pctS(s.soglia, l)})`],
      ],
      ensuite: c3 ? eCedibilita(l) : eEsposto(l),
      note: T(l, 'Il calcolo non conosce due verifiche dell’INPS: i requisiti di legge della banca e, se la banca è convenzionata con l’INPS, il tasso convenzionale della tua fascia di età. Le spese indicate nel contratto le controlli tu.', 'The tool cannot run two of the INPS checks: the lender’s legal requirements and, if the lender has signed the INPS agreement, the agreed rate for your age band. Check the charges stated in the contract yourself.'),
      go: c1
        ? [T(l, 'Vedi i tassi soglia di tutte le categorie →', 'See the usury caps for every category →'), T(l, '/it/tassi-di-usura/', '/en/usury-rate-thresholds/')]
        : [T(l, 'Ricalcola la rata massima sulla pensione →', 'Recalculate the maximum instalment on the pension →'), T(l, '/it/cessione-quinto-pensionati/', '/en/pension-assignment/')],
      details: T(l, `Il TAEG è ricavato da ciò che ricevi e da ciò che restituisci: comprende le spese, le commissioni e le polizze che paghi tu. È un’indicazione: la legge confronta con la soglia un tasso simile al TAEG, calcolato senza imposte e tasse. L’INPS verifica anche che la pensione sia cedibile. Sono esclusi: ${esclusioni(l)}.`, `The APR is worked out from what you receive and what you repay: it includes the charges, fees and insurance you pay. It is an indication: the law compares with the cap a rate similar to the APR, worked out without taxes. INPS also checks that the pension can be assigned. Excluded: ${esclusioni(l)}.`),
      sources: T(l, 'INPS, scheda «La cessione del quinto della pensione»; DPR 180/1950, art. 1; legge 108/1996, art. 2; codice penale, art. 644; decreto MEF del trimestre.', 'INPS page on pension assignment; Presidential Decree 180/1950, art. 1; Law 108/1996, art. 2; Criminal Code, art. 644; Treasury decree for the quarter.'),
    };
  },
});
