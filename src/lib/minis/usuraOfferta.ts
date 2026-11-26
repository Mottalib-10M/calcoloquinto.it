import { taegDaFlussi, soglia, type Categoria } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, type L } from './_kit';
import { qOggi, trimLabel } from './_comuni';
import type { MiniSpec } from '../mini-types';
const CAT: Categoria[] = ['cessione_15', 'cessione_oltre', 'personale', 'finalizzato', 'revolving', 'altri'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Questa offerta supera il tasso di usura?', 'Is this offer above the usury cap?'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.ricevuto, l)} ricevuti, ${v.mesi} rate da ${eur(v.rata, l)}`, `Example: ${eur(v.ricevuto, l)} received, ${v.mesi} payments of ${eur(v.rata, l)}`),
  inputs: [
    { id: 'ricevuto', label: T(l, 'Somma che ricevi davvero', 'Amount you actually receive'), def: 8000, unit: '€', max: 500000, help: T(l, 'Il netto sul conto, dopo spese di istruttoria, mediazione e polizze trattenute', 'Net into your account, after arrangement, broker and insurance charges withheld') },
    { id: 'rata', label: T(l, 'Rata mensile', 'Monthly payment'), def: 210, unit: '€', max: 50000 },
    { id: 'mesi', label: T(l, 'Numero di rate', 'Number of payments'), def: 60, max: 360 },
    { id: 'cat', label: T(l, 'Tipo di prestito', 'Type of loan'), def: 2, options: CAT.map((c, i) => ({ value: String(i), label: P.usura.categorie[c][l] })) },
  ],
  run: (v) => {
    const taeg = taegDaFlussi(v.ricevuto, v.rata, v.mesi), s = soglia(CAT[v.cat] ?? 'personale', qOggi);
    const oltre = taeg > s.soglia;
    return {
      verdict: true,
      head: [T(l, 'TAEG effettivo dell’offerta', 'Actual APR of the offer'), pct(taeg / 100, l, 2)],
      alert: oltre ? T(l, 'Sopra la soglia: è un tasso usurario. Non firmare; se hai già firmato, gli interessi non sono dovuti.', 'Above the cap: the rate is usurious. Do not sign; if you have signed, no interest is owed.') : undefined,
      rows: [
        [T(l, `Tasso soglia (${trimLabel(qOggi, l)})`, `Usury cap (${trimLabel(qOggi, l)})`), pct(s.soglia / 100, l, 2)],
        [T(l, 'Tasso medio del mercato (TEGM)', 'Average market rate (TEGM)'), pct(s.tegm / 100, l, 2)],
        [T(l, 'Margine sotto la soglia', 'Margin under the cap'), oltre ? '—' : pct((s.soglia - taeg) / 100, l, 2)],
        [T(l, 'Totale che restituisci', 'Total you repay'), eur(v.rata * v.mesi, l)],
      ],
      details: T(l, 'Il TAEG è calcolato dai flussi: ciò che ricevi e ciò che paghi, mese per mese. Le spese di mediazione e le polizze imposte entrano nel conto. Se la soglia è superata, la clausola sugli interessi è nulla e restituisci solo il capitale. Gli interessi di mora si confrontano con una soglia propria.', 'The APR is worked out from the cash flows: what you receive and what you pay, month by month. Broker fees and compulsory insurance count. If the cap is exceeded, the interest clause is void and you repay only the capital. Late-payment interest is compared with its own threshold.'),
      sources: T(l, 'Legge 108/1996, art. 2; codice civile, art. 1815; decreto MEF del trimestre.', 'Law 108/1996, art. 2; Civil Code, art. 1815; Treasury decree for the quarter.'),
    };
  },
});
