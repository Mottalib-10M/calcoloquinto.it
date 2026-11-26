import { quinto, capitaleDaRata, mensileDaTaeg } from '../engine';
import { T, eur, type L } from './_kit';
import { netto, taegIn } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Cessione quinquennale o decennale: il confronto', 'Five-year or ten-year assignment compared'),
  cta: '',
  exemple: (v) => T(l, `Esempio: dipendente pubblico con ${eur(v.netto, l)} netti`, `Example: public employee on ${eur(v.netto, l)} net`),
  inputs: [netto(l), taegIn(l)],
  run: (v) => {
    const r = quinto(v.netto), t5 = v.taeg;
    const c5 = capitaleDaRata(r, mensileDaTaeg(t5), 60), c10 = capitaleDaRata(r, mensileDaTaeg(v.taeg), 120);
    return {
      head: [T(l, 'Capitale in più con 10 anni', 'Extra amount over 10 years'), eur(c10 - c5, l)],
      rows: [
        [T(l, 'Rata (uguale nei due casi)', 'Instalment (same in both)'), eur(r, l, 2)],
        [T(l, 'Capitale in 5 anni (60 rate)', 'Amount over 5 years (60 instalments)'), eur(c5, l)],
        [T(l, 'Capitale in 10 anni (120 rate)', 'Amount over 10 years (120 instalments)'), eur(c10, l)],
        [T(l, 'Costo in 5 anni', 'Cost over 5 years'), eur(r * 60 - c5, l)],
        [T(l, 'Costo in 10 anni', 'Cost over 10 years'), eur(r * 120 - c10, l)],
      ],
      note: T(l, 'Con dieci anni ottieni di più, ma paghi il doppio delle rate: il costo cresce più del capitale.', 'Ten years raise more, but you pay twice as many instalments: the cost grows faster than the amount.'),
      details: T(l, 'Per i dipendenti dello Stato e degli enti pubblici la legge ammette solo durate di cinque o dieci anni. Il rinnovo della decennale è possibile dopo quattro anni, quello della quinquennale dopo due.', 'For state and public-body employees the law allows only five- or ten-year terms. A ten-year assignment can be renewed after four years, a five-year one after two.'),
      sources: T(l, 'DPR 180/1950, artt. 5, 6, 39.', 'Presidential Decree 180/1950, arts 5, 6, 39.'),
    };
  },
});
