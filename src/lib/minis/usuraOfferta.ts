import { taegDaFlussi, soglia, type Categoria } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, pctS, num, dett, type L } from './_kit';
import { qOggi, trimLabel, eContratto, eEsposto } from './_comuni';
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
    { id: 'cat', label: T(l, 'Tipo di prestito', 'Type of loan'), def: 2, decisif: true, help: T(l, 'Cambia la soglia di legge: scegli quello scritto nell’offerta', 'It changes the legal cap: pick the one stated in the offer'), options: CAT.map((c, i) => ({ value: String(i), label: P.usura.categorie[c][l] })) },
  ],
  run: (v) => {
    const taeg = taegDaFlussi(v.ricevuto, v.rata, v.mesi), s = soglia(CAT[v.cat] ?? 'personale', qOggi);
    const oltre = taeg > s.soglia;
    return {
      verdict: true,
      // Tour 01 (testeur 2) : « Margine sotto la soglia — » quand le TAEG dépasse ; la réponse dit l'écart dans les deux cas.
      reponse: T(l, `${pct(taeg / 100, l, 2)}: ${oltre ? 'sopra' : 'sotto'} la soglia di ${num(Math.abs(taeg - s.soglia), l, 2)} punti`, `${pct(taeg / 100, l, 2)}: ${num(Math.abs(taeg - s.soglia), l, 2)} points ${oltre ? 'above' : 'below'} the cap`),
      head: [T(l, `Soglia di usura (${P.usura.categorie[CAT[v.cat] ?? 'personale'].it.toLowerCase()}, ${trimLabel(qOggi, l)})`, `Usury cap (${P.usura.categorie[CAT[v.cat] ?? 'personale'].en.toLowerCase()}, ${trimLabel(qOggi, l)})`), pctS(s.soglia, l)],
      rows: [
        [T(l, 'Quanto ti costa (paghi in più di quanto ricevi)', 'What it costs you (paid on top of what you receive)'), eur(v.rata * v.mesi - v.ricevuto, l)],
        [T(l, 'Totale che restituisci', 'Total you repay'), eur(v.rata * v.mesi, l)],
      ],
      ensuite: oltre ? eEsposto(l) : eContratto(l),
      go: [T(l, 'Vedi le soglie di ogni tipo di prestito →', 'See the cap for each type of loan →'), T(l, '/it/tassi-di-usura/', '/en/usury-rate-thresholds/')],
      details: dett(l, [[T(l, 'Tasso medio ufficiale per questo tipo di prestito (TEGM)', 'Official average rate for this type of loan (TEGM)'), pct(s.tegm / 100, l, 2)]], T(l, 'Il costo è calcolato dai flussi: ciò che ricevi e ciò che paghi, mese per mese. Commissioni, mediazione e polizze legate all’erogazione del prestito entrano nel conto; imposte e tasse no: se sono state trattenute dalla somma, il risultato qui è un po’ più alto del tasso che la legge confronta con la soglia. Conta la soglia in vigore quando il tasso è pattuito. Se gli interessi sono usurari, la clausola è nulla e restituisci solo il capitale. Gli interessi di mora si valutano a parte. Il risultato è un’indicazione, non un accertamento.', 'The cost is worked out from the cash flows: what you receive and what you pay, month by month. Fees, broker charges and insurance tied to the loan being paid out count; taxes do not: if they were withheld from the sum, the result here is slightly higher than the rate the law compares with the cap. The cap that matters is the one in force when the rate is agreed. If the interest is usurious, the clause is void and you repay only the capital. Late-payment interest is assessed separately. The result is an indication, not a finding.')),
      sources: T(l, 'Legge 108/1996, art. 2; codice penale, art. 644; codice civile, art. 1815; DL 394/2000, art. 1; decreto MEF del trimestre.', 'Law 108/1996, art. 2; Criminal Code, art. 644; Civil Code, art. 1815; Decree-Law 394/2000, art. 1; Treasury decree for the quarter.'),
    };
  },
});
