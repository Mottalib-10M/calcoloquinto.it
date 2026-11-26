import { quinto, cedibileConPignoramento, pignorabileDopoCessione } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { netto } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Cessione e pignoramento sullo stesso stipendio', 'Assignment and garnishment on the same pay'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.netto, l)} netti, pignoramento di ${eur(v.pign, l)} al mese già in corso`, `Example: ${eur(v.netto, l)} net, garnishment of ${eur(v.pign, l)} a month already running`),
  inputs: [
    netto(l),
    { id: 'pign', label: T(l, 'Pignoramento già trattenuto ogni mese', 'Garnishment already deducted each month'), def: 250, unit: '€', max: 50000, help: T(l, 'Scrivi 0 se non hai pignoramenti', 'Enter 0 if there is none') },
    { id: 'ceduta', label: T(l, 'Rata di cessione già in corso', 'Assignment instalment already running'), def: 0, unit: '€', max: 50000, avance: true, help: T(l, 'Per vedere quanto potrebbe pignorare dopo un creditore', 'To see how much a creditor could garnish later') },
  ],
  run: (v) => {
    const spazio = v.ceduta > 0 ? 0 : cedibileConPignoramento(v.netto, v.pign);
    return {
      head: [T(l, 'Rata di cessione ancora possibile', 'Assignment instalment still possible'), eur(spazio, l, 2)],
      alert: v.ceduta > 0 ? T(l, 'Hai già una cessione: una seconda non è possibile, salvo rinnovo che estingue la prima.', 'You already have an assignment: a second one is not possible, except a renewal that pays off the first.') : spazio < quinto(v.netto) ? T(l, 'Il pignoramento riduce la rata: insieme non possono superare i due quinti.', 'The garnishment cuts the instalment: together they cannot exceed two fifths.') : undefined,
      rows: [
        [T(l, 'Un quinto del netto', 'One fifth of net pay'), eur(quinto(v.netto), l, 2)],
        [T(l, 'Tetto cessione + pignoramento (due quinti)', 'Cap for assignment + garnishment (two fifths)'), eur(v.netto * 0.4, l, 2)],
        [T(l, 'Pignoramento possibile dopo la cessione', 'Garnishment possible after the assignment'), eur(pignorabileDopoCessione(v.netto, v.ceduta || spazio), l, 2)],
        [T(l, 'Ti resta in busta paga', 'Left in your pay'), eur(v.netto - v.pign - (v.ceduta || spazio), l, 2)],
      ],
      details: T(l, 'Se il pignoramento c’era prima, la cessione può arrivare solo fino a due quinti meno la quota pignorata. Se arriva dopo, il creditore può pignorare fino a metà dello stipendio meno la rata ceduta, e mai più di un quinto. Debiti per alimenti seguono altre regole.', 'If the garnishment came first, the assignment can only reach two fifths minus the garnished part. If it comes later, the creditor can garnish up to half the pay minus the assigned instalment, and never more than one fifth. Maintenance debts follow other rules.'),
      sources: T(l, 'DPR 180/1950, art. 68; codice di procedura civile, art. 545, commi 4 e 5.', 'Presidential Decree 180/1950, art. 68; Code of Civil Procedure, art. 545(4) and (5).'),
    };
  },
});
