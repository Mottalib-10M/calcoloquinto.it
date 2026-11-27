import { confrontoMutuo } from '../engine';
import { T, eur, pct, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
const S = P.surroga;
export default (l: L): MiniSpec => ({
  title: T(l, 'Spostare il mutuo: quanto cambiano rata e interessi', 'Moving your mortgage: how payment and interest change'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.residuo, l)} da restituire in ${v.anni} anni al ${pct(v.tasso / 100, l, 1)}`, `Example: ${eur(v.residuo, l)} left over ${v.anni} years at ${pct(v.tasso / 100, l, 1)}`),
  inputs: [
    { id: 'residuo', label: T(l, 'Debito residuo del mutuo', 'Mortgage balance'), def: EX.mutuo_residuo, unit: '€', max: 5000000 },
    { id: 'anni', label: T(l, 'Anni che mancano', 'Years left'), def: EX.mutuo_anni, max: 40 },
    { id: 'tasso', label: T(l, 'Tasso d’interesse attuale (TAN, senza spese)', 'Current interest rate (TAN, without charges)'), def: EX.mutuo_tasso, unit: '%', max: 20, decimals: 2 },
    { id: 'nuovo', label: T(l, 'Tasso d’interesse della nuova banca (TAN)', 'New lender’s interest rate (TAN)'), def: EX.mutuo_tasso_nuovo, unit: '%', max: 20, decimals: 2 },
  ],
  run: (v) => {
    const c = confrontoMutuo(v.residuo, v.anni, v.tasso, v.anni, v.nuovo);
    return {
      head: [T(l, 'Differenza totale sugli interessi', 'Total difference in interest'), eur(c.risparmioTotale, l)],
      rows: [
        [T(l, 'Rata attuale', 'Current payment'), eur(c.rataOra, l, 2)],
        [T(l, 'Rata dopo la surroga', 'Payment after the switch'), eur(c.rataNuova, l, 2)],
        [T(l, 'Differenza al mese', 'Difference per month'), eur(c.risparmioMese, l, 2)],
      ],
      // TUB art. 120-quater c. 3, 4, 7 : sans frais, clôture sous 30 jours ouvrés depuis la demande à la nouvelle banque.
      ensuite: { texte: T(l, `Chiedi alla nuova banca di avviare la surroga: deve chiudersi entro ${S.giorni_lavorativi} giorni lavorativi dalla tua richiesta, senza spese per te.`, `Ask the new lender to start the switch: it must be completed within ${S.giorni_lavorativi} working days of your request, at no cost to you.`) },
      go: [T(l, 'Vedi cosa cambia allungando la durata →', 'See what changes with a longer term →'), T(l, '/it/rinegoziazione-mutuo/', '/en/mortgage-renegotiation/')],
      details: T(l, `Con la surroga il contratto passa alla nuova banca alle condizioni che concordi con lei, tasso e durata compresi: il calcolo tiene la stessa durata per mostrare l’effetto del solo tasso. La legge esclude penali e altri oneri, e spese o commissioni per il nuovo finanziamento, l’istruttoria, gli accertamenti catastali e le formalità della surroga. Deve chiudersi entro ${S.giorni_lavorativi} giorni lavorativi da quando chiedi alla nuova banca di farsi comunicare dalla vecchia l’importo esatto del debito residuo; se il termine salta per cause dovute alla vecchia banca, questa deve risarcirti ${pct(S.penale_mese, l, 0)} del valore del finanziamento per ogni mese o frazione di mese di ritardo. La regola vale per i finanziamenti di banche e intermediari a persone fisiche e micro-imprese, non per il leasing.`, `With a switch the contract moves to the new lender on the terms you agree with it, rate and term included: the calculation keeps the same term to show the effect of the rate alone. The law rules out penalties and other charges, and fees or commissions for the new loan, its assessment, the land-registry checks and the formalities of the switch. It must be completed within ${S.giorni_lavorativi} working days of your asking the new lender to obtain the exact outstanding balance from the old one; if the deadline is missed for reasons due to the old lender, it owes you ${pct(S.penale_mese, l, 0)} of the value of the loan for each month or part month of delay. The rule covers loans from banks and financial intermediaries to individuals and micro-enterprises, not leasing.`),
      sources: T(l, 'Testo unico bancario, art. 120-quater.', 'Consolidated Banking Act, art. 120-quater.'),
    };
  },
});
