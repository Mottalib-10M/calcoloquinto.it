import { soglia, type Categoria } from '../engine';
import { P } from '../engine/params';
import { T, pct, type L } from './_kit';
import { qOggi, trimLabel } from './_comuni';
import type { MiniSpec } from '../mini-types';
const CAT = Object.keys(P.usura.categorie) as Categoria[];
export default (l: L): MiniSpec => ({
  title: T(l, 'Tasso soglia per categoria e trimestre', 'Usury cap by category and quarter'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${P.usura.categorie[CAT[v.cat]][l].toLowerCase()}, ${trimLabel(v.q, l)}`, `Example: ${P.usura.categorie[CAT[v.cat]][l].toLowerCase()}, ${trimLabel(v.q, l)}`),
  inputs: [
    { id: 'cat', label: T(l, 'Tipo di finanziamento', 'Type of credit'), def: 0, options: CAT.map((c, i) => ({ value: String(i), label: P.usura.categorie[c][l] })) },
    { id: 'q', label: T(l, 'Trimestre', 'Quarter'), def: qOggi, options: P.usura.trimestri.map((_, i) => ({ value: String(i), label: trimLabel(i, l) })) },
  ],
  run: (v) => {
    const s = soglia(CAT[v.cat], v.q);
    return {
      head: [T(l, 'Tasso soglia', 'Usury cap'), pct(s.soglia / 100, l, 3)],
      rows: [
        [T(l, 'Tasso medio rilevato (TEGM)', 'Average rate surveyed (TEGM)'), pct(s.tegm / 100, l, 2)],
        [T(l, 'Calcolo', 'Formula'), T(l, `${pct(s.tegm / 100, l, 2)} × 1,25 + 4 punti`, `${pct(s.tegm / 100, l, 2)} × 1.25 + 4 points`)],
        [T(l, 'In vigore', 'In force'), `${s.trimestre.dal.split('-').reverse().join('/')} – ${s.trimestre.al.split('-').reverse().join('/')}`],
      ],
      note: T(l, 'Il tasso che conta è quello del trimestre in cui firmi il contratto: un tasso lecito alla firma resta lecito anche se le soglie scendono dopo.', 'What counts is the quarter in which you sign: a rate that was lawful at signing stays lawful even if caps fall later.'),
      details: T(l, 'La soglia è il tasso medio aumentato di un quarto, più 4 punti; la differenza con il tasso medio non può superare 8 punti. I valori del primo trimestre 2027 escono con il decreto di fine dicembre.', 'The cap is the average rate plus a quarter, plus 4 points; the gap with the average cannot exceed 8 points. The figures for the first quarter of 2027 come with the decree at the end of December.'),
      sources: T(l, 'Legge 108/1996, art. 2, comma 4; decreti MEF del 2026, allegato A.', 'Law 108/1996, art. 2(4); 2026 Treasury decrees, annex A.'),
    };
  },
});
