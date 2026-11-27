import { delegaMassima, quinto } from '../engine';
import { P } from '../engine/params';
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
      // Codice civile art. 1269 : le tiers délégué n'est pas tenu d'accepter.
      ensuite: { texte: T(l, 'Chiedi all’ufficio del personale se accetta la delega: senza la sua accettazione la trattenuta non parte.', 'Ask your payroll office whether it accepts the delegation: without its acceptance the deduction does not start.') },
      rows: [
        [T(l, 'Tetto della delega (un quinto)', 'Delegation cap (one fifth)'), eur(quinto(v.netto), l, 2)],
        [T(l, 'Tetto di cessione e delega insieme (metà)', 'Cap on assignment and delegation together (half)'), eur(v.netto * P.quinto.tetto_complessivo, l, 2)],
        [T(l, 'Netto che resta con cessione e delega', 'Net left with assignment and delegation'), eur(v.netto - v.cessione - v.pign - d, l, 2)],
      ],
      go: [T(l, 'Vedi cessione e pignoramento sullo stesso stipendio →', 'See assignment and garnishment on the same pay →'), T(l, '/it/cessione-quinto-stipendio/', '/en/salary-assignment-garnishment/')],
      details: T(l, 'La legge pone il tetto della metà per cessione e delega insieme; si può superare solo se l’amministrazione ne riconosce la necessità e dà il suo assenso. Per prudenza il calcolo conta nella metà anche i pignoramenti, che quella regola non nomina. Per il codice civile il terzo delegato non è tenuto ad accettare l’incarico, salvi gli usi diversi.', 'The law sets a one-half cap for assignment and delegation together; it can be exceeded only if the administration acknowledges the need and consents. To stay cautious the tool also counts garnishments within that half, although that rule does not mention them. Under the Civil Code the delegated third party does not have to accept the instruction, unless usage says otherwise.'),
      sources: T(l, 'DPR 180/1950, artt. 66 e 70; codice civile, art. 1269.', 'Presidential Decree 180/1950, arts 66 and 70; Civil Code, art. 1269.'),
    };
  },
});
