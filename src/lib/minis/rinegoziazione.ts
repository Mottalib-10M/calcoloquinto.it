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
    { id: 'tasso', label: T(l, 'Tasso d’interesse attuale (TAN, senza spese)', 'Current interest rate (TAN, without charges)'), def: EX.mutuo_tasso, unit: '%', max: 20, decimals: 2 },
    { id: 'anni2', label: T(l, 'Nuova durata residua (anni)', 'New remaining term (years)'), def: EX.mutuo_anni_nuovi, max: 40 },
    { id: 'tasso2', label: T(l, 'Nuovo tasso d’interesse (TAN)', 'New interest rate (TAN)'), def: EX.mutuo_tasso, unit: '%', max: 20, decimals: 2 },
  ],
  run: (v) => {
    const c = confrontoMutuo(v.residuo, v.anni, v.tasso, v.anni2, v.tasso2);
    return {
      head: [T(l, 'Nuova rata', 'New payment'), eur(c.rataNuova, l, 2)],
      alert: c.interessiNuovi > c.interessiOra ? T(l, `Paghi ${eur(c.interessiNuovi - c.interessiOra, l)} di interessi in più.`, `You pay ${eur(c.interessiNuovi - c.interessiOra, l)} more interest.`) : undefined,
      rows: [
        [T(l, 'Rata attuale', 'Current payment'), eur(c.rataOra, l, 2)],
        [T(l, 'Interessi residui oggi', 'Interest left today'), eur(c.interessiOra, l)],
        [T(l, 'Interessi con la rinegoziazione', 'Interest after renegotiating'), eur(c.interessiNuovi, l)],
      ],
      // TUB art. 120-quater c. 5 : variation sans frais, scrittura privata, quand on envisage la surroga.
      ensuite: { texte: T(l, 'La rinegoziazione si concorda con la tua banca. Se intendi chiedere la surroga, la modifica si può fare senza spese, con una scrittura privata.', 'Renegotiation is agreed with your own lender. If you intend to switch, the change can be made at no cost, by a private written agreement.') },
      go: [T(l, 'Vedi cosa cambia spostando il mutuo →', 'See what changes if you move the mortgage →'), T(l, '/it/surroga-mutuo/', '/en/mortgage-portability/')],
      details: T(l, 'La rinegoziazione è un accordo con la tua banca per cambiare le condizioni del contratto in corso. Quando intendi chiedere la surroga, la legge lascia a te e alla banca la possibilità di concordare la variazione senza spese, con una scrittura privata anche non autenticata. Fuori da questo caso l’articolo non dice nulla sui costi: dipendono dal contratto e dall’accordo. Surroga e rinegoziazione non fanno perdere i benefici fiscali.', 'Renegotiation is an agreement with your own lender to change the terms of the current contract. When you intend to switch, the law leaves you and the lender free to agree the change at no cost, by a private written agreement that need not be notarised. Outside that case the article says nothing about costs: they depend on the contract and the agreement. Neither switching nor renegotiating loses you any tax benefits.'),
      sources: T(l, 'Testo unico bancario, art. 120-quater, comma 5.', 'Consolidated Banking Act, art. 120-quater(5).'),
    };
  },
});
