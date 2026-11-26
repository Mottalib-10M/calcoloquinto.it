import { confrontoMutuo } from '../engine';
import { T, eur, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Allungare il mutuo: rata e interessi in più', 'Extending your mortgage: payment and extra interest'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.residuo, l)} in ${v.anni} anni, allungati a ${v.anni2}`, `Example: ${eur(v.residuo, l)} over ${v.anni} years, extended to ${v.anni2}`),
  inputs: [
    { id: 'residuo', label: T(l, 'Debito residuo', 'Balance'), def: EX.mutuo_residuo, unit: '€', max: 5000000 },
    { id: 'anni', label: T(l, 'Anni che mancano', 'Years left'), def: EX.mutuo_anni, max: 40 },
    { id: 'tasso', label: T(l, 'Tasso attuale (TAN)', 'Current rate (TAN)'), def: EX.mutuo_tasso, unit: '%', max: 20, decimals: 2 },
    { id: 'anni2', label: T(l, 'Nuova durata residua (anni)', 'New remaining term (years)'), def: 25, max: 40 },
    { id: 'tasso2', label: T(l, 'Nuovo tasso (TAN)', 'New rate (TAN)'), def: EX.mutuo_tasso, unit: '%', max: 20, decimals: 2 },
  ],
  run: (v) => {
    const c = confrontoMutuo(v.residuo, v.anni, v.tasso, v.anni2, v.tasso2);
    return {
      head: [T(l, 'Nuova rata', 'New payment'), eur(c.rataNuova, l, 2)],
      alert: c.interessiNuovi > c.interessiOra ? T(l, `Paghi ${eur(c.interessiNuovi - c.interessiOra, l)} di interessi in più.`, `You pay ${eur(c.interessiNuovi - c.interessiOra, l)} more interest.`) : undefined,
      rows: [
        [T(l, 'Rata attuale', 'Current payment'), eur(c.rataOra, l, 2)],
        [T(l, 'Differenza al mese', 'Difference per month'), eur(c.risparmioMese, l, 2)],
        [T(l, 'Interessi residui oggi', 'Interest left today'), eur(c.interessiOra, l)],
        [T(l, 'Interessi con la rinegoziazione', 'Interest after renegotiating'), eur(c.interessiNuovi, l)],
      ],
      details: T(l, 'La rinegoziazione si fa con la tua banca, che non è obbligata ad accettare. Se la banca rifiuta e chiedi la surroga, la legge le consente di proporre condizioni nuove prima che il mutuo passi a un’altra banca.', 'Renegotiation is agreed with your own lender, which does not have to accept. If it refuses and you ask to switch, the law lets it offer new terms before the mortgage moves to another lender.'),
      sources: T(l, 'Testo unico bancario, art. 120-quater, comma 5.', 'Consolidated Banking Act, art. 120-quater(5).'),
    };
  },
});
