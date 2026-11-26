import { cedibilePensione, quinto, capitaleDaRata, mensileDaTaeg } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { durataSel, taegIn, esclusioni, minimoHelp } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto ti resta della pensione dopo la rata', 'What is left of your pension after the instalment'),
  cta: '',
  exemple: (v) => T(l, `Esempio: pensione netta di ${eur(v.netto, l)}, ${v.durata} mesi`, `Example: net pension of ${eur(v.netto, l)}, ${v.durata} months`),
  inputs: [
    { id: 'netto', label: T(l, 'Pensione netta mensile', 'Net monthly pension'), def: EX.pensione, unit: '€', max: 50000, help: T(l, 'Il netto del cedolino, dopo le ritenute fiscali', 'Net of tax, as on the pension slip') },
    durataSel(l),
    taegIn(l),
    { id: 'minimo', label: T(l, 'Trattamento minimo dell’anno', 'Minimum pension of the year'), def: 0, unit: '€', max: 5000, decimals: 2, avance: true, help: minimoHelp(l) },
  ],
  run: (v) => {
    const r = cedibilePensione(v.netto, v.minimo), cap = capitaleDaRata(r, mensileDaTaeg(v.taeg), v.durata);
    return {
      head: [T(l, 'Pensione che ti resta ogni mese', 'Pension left each month'), eur(v.netto - r, l, 2)],
      alert: v.minimo > 0 && r < quinto(v.netto) ? T(l, 'Il trattamento minimo limita la rata sotto il quinto.', 'The minimum pension limits the instalment below one fifth.') : v.minimo === 0 ? T(l, 'Senza il trattamento minimo il calcolo usa il quinto pieno: con una pensione bassa la rata può essere minore.', 'Without the minimum pension the tool uses the full fifth: on a low pension the instalment may be smaller.') : undefined,
      rows: [
        [T(l, 'Rata massima', 'Maximum instalment'), eur(r, l, 2)],
        [T(l, 'Capitale che questa rata ripaga', 'Amount this instalment repays'), eur(cap, l)],
        [T(l, 'Totale restituito', 'Total repaid'), eur(r * v.durata, l)],
      ],
      go: [T(l, 'Rifai i controlli dell’INPS sul contratto →', 'Repeat the INPS checks on the contract →'), T(l, '/it/cessione-quinto-inps/', '/en/inps-assignment-checks/')],
      details: T(l, `Non tutte le prestazioni si possono cedere. Per l’INPS sono esclusi: ${esclusioni(l)}. L’assicurazione sulla vita è obbligatoria: quando la paghi tu, il suo costo entra nel TAEG. Per le banche convenzionate con l’INPS il tasso massimo dipende dalla fascia di età.`, `Not every benefit can be assigned. INPS excludes: ${esclusioni(l)}. Life cover is compulsory: when you pay for it, its cost is part of the APR. For lenders that signed the INPS agreement the maximum rate depends on your age band.`),
      sources: T(l, 'DPR 180/1950, art. 1; INPS, scheda «La cessione del quinto della pensione».', 'Presidential Decree 180/1950, art. 1; INPS page on pension assignment.'),
    };
  },
});
