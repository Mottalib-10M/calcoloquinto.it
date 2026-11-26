import { delegaMassima, quinto } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { netto } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto può trattenere la busta paga con la delega', 'How much your pay can lose with a delegation'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.netto, l)} netti, cessione di ${eur(v.cessione, l)}`, `Example: ${eur(v.netto, l)} net, assignment of ${eur(v.cessione, l)}`),
  inputs: [
    netto(l),
    { id: 'cessione', label: T(l, 'Rata della cessione del quinto', 'Assignment instalment'), def: EX.rata_cessione, unit: '€', max: 50000 },
    { id: 'pign', label: T(l, 'Pignoramenti in corso', 'Garnishments running'), def: 0, unit: '€', max: 50000, avance: true },
  ],
  run: (v) => {
    const d = delegaMassima(v.netto, v.cessione, v.pign);
    return {
      head: [T(l, 'Rata massima della delega', 'Maximum delegation instalment'), eur(d, l, 2)],
      rows: [
        [T(l, 'Tetto della delega (un quinto)', 'Delegation cap (one fifth)'), eur(quinto(v.netto), l, 2)],
        [T(l, 'Tetto di tutte le trattenute (metà)', 'Cap on all deductions (half)'), eur(v.netto / 2, l, 2)],
        [T(l, 'Netto che resta con cessione e delega', 'Net left with assignment and delegation'), eur(v.netto - v.cessione - v.pign - d, l, 2)],
      ],
      note: T(l, 'Il datore di lavoro non è obbligato ad accettare una delega: serve il suo consenso, o una convenzione con la finanziaria.', 'Your employer does not have to accept a delegation: it needs its consent, or an agreement with the lender.'),
      details: T(l, 'Con il consenso dell’amministrazione le trattenute possono superare la metà; il calcolo mostra il tetto normale. La delega non è una cessione: se cambi lavoro il datore nuovo non è vincolato.', 'With the employer’s consent deductions can exceed half; the tool shows the normal cap. A delegation is not an assignment: a new employer is not bound by it.'),
      sources: T(l, 'DPR 180/1950, artt. 66 e 70; codice civile, art. 1269.', 'Presidential Decree 180/1950, arts 66 and 70; Civil Code, art. 1269.'),
    };
  },
});
