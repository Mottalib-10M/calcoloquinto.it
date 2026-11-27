import { quinto, cedibileConPignoramento, pignorabileDopoCessione } from '../engine';
import { P } from '../engine/params';
import { T, eur, dett, type L } from './_kit';
import { netto, eContratto } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Cessione e pignoramento sullo stesso stipendio', 'Assignment and garnishment on the same pay'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.netto, l)} netti, pignoramento di ${eur(v.pign, l)} al mese già in corso`, `Example: ${eur(v.netto, l)} net, garnishment of ${eur(v.pign, l)} a month already running`),
  inputs: [
    netto(l),
    { id: 'pign', label: T(l, 'Pignoramento già trattenuto ogni mese', 'Garnishment already deducted each month'), def: 250, unit: '€', max: 50000, help: T(l, 'Scrivi 0 se non hai pignoramenti', 'Enter 0 if there is none') },
    { id: 'ceduta', label: T(l, 'Rata di cessione già in corso', 'Assignment instalment already running'), def: 0, unit: '€', max: 50000, avance: true, help: T(l, 'Per vedere il tetto di un pignoramento che arriva dopo la cessione', 'To see the cap on a garnishment that comes after the assignment') },
  ],
  run: (v) => {
    const spazio = v.ceduta > 0 ? 0 : cedibileConPignoramento(v.netto, v.pign);
    return {
      head: [T(l, 'Rata di cessione ancora possibile', 'Assignment instalment still possible'), eur(spazio, l, 2)],
      alert: v.ceduta > 0 ? T(l, 'Hai già una cessione: una nuova è ammessa solo come rinnovo, che estingue la prima.', 'You already have an assignment: a new one is allowed only as a renewal, which pays off the first.') : spazio < quinto(v.netto) ? T(l, 'Il pignoramento riduce la rata: insieme non possono superare i due quinti.', 'The garnishment cuts the instalment: together they cannot exceed two fifths.') : undefined,
      rows: [
        [T(l, 'Ti resta in busta paga', 'Left in your pay'), eur(v.netto - v.pign - (v.ceduta || spazio), l, 2)],
        [T(l, 'Un quinto del netto', 'One fifth of net pay'), eur(quinto(v.netto), l, 2)],
      ],
      // DPR 180/1950 art. 39 : nouvelle cession après 2 ou 4 ans, le produit éteint d'abord celle en cours.
      ensuite: v.ceduta > 0 ? { texte: T(l, 'Una nuova cessione è possibile solo dopo 2 o 4 anni dall’inizio di quella in corso, e deve prima estinguerla: calcola la data.', 'A new assignment is possible only 2 or 4 years after the current one started, and it must pay that one off first: work out the date.') } : eContratto(l),
      go: v.ceduta > 0
        ? [T(l, 'Vedi da quale data è ammesso il rinnovo →', 'See from what date renewal is allowed →'), T(l, '/it/rinnovo-cessione-quinto/', '/en/renewing-an-assignment/')]
        : [T(l, 'Calcola rata e costo per una somma precisa →', 'Work out instalment and cost for a precise sum →'), T(l, '/it/simulazione-cessione-quinto/', '/en/assignment-loan-simulator/')],
      details: dett(l, [
        [T(l, 'Tetto cessione + pignoramento (due quinti)', 'Cap for assignment + garnishment (two fifths)'), eur(v.netto * P.quinto.pign_prima_tetto, l, 2)],
        [T(l, 'Tetto dei pignoramenti per crediti ordinari dopo la cessione', 'Cap on garnishments for ordinary debts after the assignment'), eur(pignorabileDopoCessione(v.netto, v.ceduta || spazio), l, 2)],
      ], T(l, 'Se il pignoramento c’era prima, la cessione può arrivare solo fino a due quinti del netto meno la quota pignorata, e mai oltre un quinto. Se il pignoramento arriva dopo una cessione già notificata al datore di lavoro, si può pignorare solo la differenza tra metà dello stipendio e la quota ceduta; per un credito ordinario non più di un quinto. Il tetto mostrato comprende un pignoramento ordinario già in corso. I debiti per alimenti e più pignoramenti per cause diverse seguono altri limiti.', 'If the garnishment came first, the assignment can only reach two fifths of net pay minus the garnished part, and never more than one fifth. If the garnishment comes after an assignment already notified to the employer, only the difference between half the pay and the assigned share can be garnished; for an ordinary debt no more than one fifth. The cap shown includes an ordinary garnishment already running. Maintenance debts and several garnishments for different reasons follow other limits.')),
      sources: T(l, 'DPR 180/1950, artt. 2, 39, 68; codice di procedura civile, art. 545, commi 4 e 5.', 'Presidential Decree 180/1950, arts 2, 39, 68; Code of Civil Procedure, art. 545(4) and (5).'),
    };
  },
});
