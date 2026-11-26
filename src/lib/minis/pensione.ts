import { cedibilePensione, quinto, capitaleDaRata, mensileDaTaeg } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { durataSel, taegIn } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto ti resta della pensione dopo la rata', 'What is left of your pension after the instalment'),
  cta: '',
  exemple: (v) => T(l, `Esempio: pensione netta di ${eur(v.netto, l)}, ${v.durata} mesi`, `Example: net pension of ${eur(v.netto, l)}, ${v.durata} months`),
  inputs: [
    { id: 'netto', label: T(l, 'Pensione netta mensile', 'Net monthly pension'), def: EX.pensione, unit: '€', max: 50000, help: T(l, 'Il netto del cedolino, dopo le ritenute fiscali', 'Net of tax, as on the pension slip') },
    durataSel(l),
    taegIn(l),
    { id: 'minimo', label: T(l, 'Trattamento minimo dell’anno', 'Minimum pension of the year'), def: 0, unit: '€', max: 5000, decimals: 2, avance: true, help: T(l, 'Importo indicato dall’INPS per l’anno: la pensione non può scendere sotto. Lascia 0 se non lo conosci', 'Amount set by INPS for the year: the pension cannot fall below it. Leave 0 if you do not know it') },
  ],
  run: (v) => {
    const r = cedibilePensione(v.netto, v.minimo), cap = capitaleDaRata(r, mensileDaTaeg(v.taeg), v.durata);
    return {
      head: [T(l, 'Pensione che ti resta ogni mese', 'Pension left each month'), eur(v.netto - r, l, 2)],
      alert: v.minimo > 0 && r < quinto(v.netto) ? T(l, 'Il trattamento minimo limita la rata sotto il quinto.', 'The minimum pension limits the instalment below one fifth.') : v.minimo === 0 ? T(l, 'Senza il trattamento minimo il calcolo usa il quinto pieno: con una pensione bassa la rata può essere minore.', 'Without the minimum pension the tool uses the full fifth: on a low pension the instalment may be smaller.') : undefined,
      rows: [
        [T(l, 'Rata massima', 'Maximum instalment'), eur(r, l, 2)],
        [T(l, 'Capitale ottenibile', 'Amount you can borrow'), eur(cap, l)],
        [T(l, 'Totale restituito', 'Total repaid'), eur(r * v.durata, l)],
      ],
      details: T(l, 'Non si cedono l’assegno sociale, le prestazioni di invalidità civile e le pensioni integrate al minimo. La polizza vita è obbligatoria: il suo costo entra nel TAEG. L’età a fine prestito conta per la banca e per l’assicurazione.', 'The social allowance, civil disability benefits and pensions topped up to the minimum cannot be assigned. Life cover is compulsory: its cost is part of the APR. Your age at the end of the loan matters to the lender and the insurer.'),
      sources: T(l, 'DPR 180/1950, art. 1; INPS, scheda «La cessione del quinto della pensione».', 'Presidential Decree 180/1950, art. 1; INPS page on pension assignment.'),
    };
  },
});
