import { simulaQuinto, soglia, categoriaCessione } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { netto, durataSel, taegIn, sogliaRiga, qOggi } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto puoi ottenere con la cessione del quinto', 'How much an assignment of one fifth can raise'),
  cta: '',
  exemple: (v) => T(l, `Esempio: Marco, ${eur(v.netto, l)} netti al mese, ${v.durata} mesi`, `Example: Marco, ${eur(v.netto, l)} net a month, ${v.durata} months`),
  inputs: [netto(l), durataSel(l), taegIn(l)],
  run: (v) => {
    const s = simulaQuinto(v.netto, v.durata, v.taeg);
    const cap = soglia(categoriaCessione(s.capitale), qOggi);
    return {
      head: [T(l, 'Capitale che puoi ottenere', 'Amount you can borrow'), eur(s.capitale, l)],
      alert: v.taeg > cap.soglia ? T(l, 'Questo TAEG supera il tasso soglia: un contratto così sarebbe usurario.', 'This APR is above the usury cap: such a contract would be usurious.') : undefined,
      rows: [
        [T(l, 'Rata massima (un quinto del netto)', 'Maximum instalment (one fifth of net pay)'), eur(s.rata, l, 2)],
        [T(l, 'Totale restituito', 'Total repaid'), eur(s.totale, l)],
        [T(l, 'Costo del prestito (interessi e spese)', 'Cost of the loan (interest and charges)'), eur(s.costo, l)],
        sogliaRiga(s.capitale, v.taeg, l),
      ],
      note: T(l, 'Il capitale è la somma che ripaga questa rata al TAEG indicato: comprende già spese e assicurazioni, perché il TAEG le contiene.', 'The amount is what this instalment repays at the APR entered: charges and insurance are included, because the APR contains them.'),
      details: T(l, 'La rata è un quinto dello stipendio netto, cioè al netto delle ritenute fiscali e previdenziali; la durata non supera dieci anni. Chi ha già un pignoramento in busta paga può cedere meno: c’è uno strumento apposta.', 'The instalment is one fifth of net pay, after tax and contribution deductions; the length cannot exceed ten years. With a garnishment already on your pay you can assign less: there is a separate tool for that.'),
      sources: T(l, 'DPR 180/1950, artt. 1, 5, 52; legge 108/1996, art. 2; decreto MEF sui tassi del trimestre.', 'Presidential Decree 180/1950, arts 1, 5, 52; Law 108/1996, art. 2; Treasury decree on the quarter’s rates.'),
    };
  },
});
