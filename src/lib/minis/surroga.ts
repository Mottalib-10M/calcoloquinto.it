import { confrontoMutuo } from '../engine';
import { T, eur, pct, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto risparmi spostando il mutuo', 'What you save by moving your mortgage'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.residuo, l)} da restituire in ${v.anni} anni al ${pct(v.tasso / 100, l, 1)}`, `Example: ${eur(v.residuo, l)} left over ${v.anni} years at ${pct(v.tasso / 100, l, 1)}`),
  inputs: [
    { id: 'residuo', label: T(l, 'Debito residuo del mutuo', 'Mortgage balance'), def: EX.mutuo_residuo, unit: '€', max: 5000000 },
    { id: 'anni', label: T(l, 'Anni che mancano', 'Years left'), def: EX.mutuo_anni, max: 40 },
    { id: 'tasso', label: T(l, 'Tasso attuale (TAN)', 'Current rate (TAN)'), def: EX.mutuo_tasso, unit: '%', max: 20, decimals: 2 },
    { id: 'nuovo', label: T(l, 'Tasso della nuova banca (TAN)', 'New lender’s rate (TAN)'), def: 3.2, unit: '%', max: 20, decimals: 2 },
  ],
  run: (v) => {
    const c = confrontoMutuo(v.residuo, v.anni, v.tasso, v.anni, v.nuovo);
    return {
      head: [T(l, 'Risparmio totale sugli interessi', 'Total interest saved'), eur(c.risparmioTotale, l)],
      rows: [
        [T(l, 'Rata attuale', 'Current payment'), eur(c.rataOra, l, 2)],
        [T(l, 'Rata dopo la surroga', 'Payment after the switch'), eur(c.rataNuova, l, 2)],
        [T(l, 'Risparmio al mese', 'Saving per month'), eur(c.risparmioMese, l, 2)],
        [T(l, 'Costi per te', 'Cost to you'), eur(0, l)],
      ],
      details: T(l, 'La surroga è gratuita: niente penali, spese notarili o imposte a carico tuo. La banca vecchia deve collaborare; se la procedura supera 30 giorni lavorativi dalla richiesta, deve risarcirti l’1% del finanziamento per ogni mese o frazione di ritardo. La durata resta la stessa; per allungarla serve una rinegoziazione.', 'Switching is free: no penalties, notary fees or taxes for you. The old lender must cooperate; if the process takes more than 30 working days from the request, it owes you 1% of the loan for each month or part month of delay. The term stays the same; to extend it you need a renegotiation.'),
      sources: T(l, 'Testo unico bancario, art. 120-quater.', 'Consolidated Banking Act, art. 120-quater.'),
    };
  },
});
