import { cedibilePensione, soglia, categoriaCessione, taegDaFlussi } from '../engine';
import { T, eur, pct, EX, type L } from './_kit';
import { qOggi, trimLabel } from './_comuni';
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
    { id: 'mesi', label: T(l, 'Numero di rate', 'Number of instalments'), def: 120, max: 240 },
    { id: 'minimo', label: T(l, 'Trattamento minimo dell’anno', 'Minimum pension of the year'), def: 0, unit: '€', max: 5000, decimals: 2, avance: true },
  ],
  run: (v) => {
    const taeg = taegDaFlussi(v.ricevuto, v.rata, v.mesi), s = soglia(categoriaCessione(v.ricevuto), qOggi);
    const c1 = v.rata <= cedibilePensione(v.netto, v.minimo) + 0.005, c2 = v.mesi <= 120, c3 = taeg <= s.soglia;
    const n = [c1, c2, c3].filter(Boolean).length;
    return {
      head: [T(l, 'Controlli superati', 'Checks passed'), `${n} / 3`],
      verdict: true,
      alert: n < 3 ? T(l, 'Un controllo non superato: l’INPS non dà corso alla trattenuta finché il contratto non è conforme.', 'A failed check: INPS will not start the deduction until the contract complies.') : undefined,
      rows: [
        [T(l, 'Rata entro il quinto cedibile', 'Instalment within the assignable fifth'), `${ok(c1, l)} (${eur(cedibilePensione(v.netto, v.minimo), l, 2)})`],
        [T(l, 'Durata entro 10 anni', 'Length within 10 years'), ok(c2, l)],
        [T(l, `TAEG calcolato entro la soglia (${trimLabel(qOggi, l)})`, `Computed APR within the cap (${trimLabel(qOggi, l)})`), `${ok(c3, l)} (${pct(taeg / 100, l, 2)} / ${pct(s.soglia / 100, l, 2)})`],
        [T(l, 'Costi tutti indicati nel contratto', 'All costs stated in the contract'), T(l, 'da verificare tu sul SECCI', 'check it yourself on the SECCI form')],
      ],
      details: T(l, 'Il TAEG è ricavato da ciò che ricevi e da ciò che restituisci, come fa la legge: comprende spese, commissioni e polizze pagate da te. L’INPS verifica anche che la pensione sia cedibile: assegno sociale, invalidità civile e pensioni integrate al minimo sono escluse.', 'The APR is worked out from what you receive and what you repay, as the law does: it includes the charges, fees and insurance you pay. INPS also checks the pension can be assigned: the social allowance, civil disability benefits and pensions topped up to the minimum are excluded.'),
      sources: T(l, 'INPS, scheda «La cessione del quinto della pensione»; DPR 180/1950, art. 1; legge 108/1996, art. 2; decreto MEF del trimestre.', 'INPS page on pension assignment; Presidential Decree 180/1950, art. 1; Law 108/1996, art. 2; Treasury decree for the quarter.'),
    };
  },
});
