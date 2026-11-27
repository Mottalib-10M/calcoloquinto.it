import { fineSegnalazione, type TipoSegnalazione } from '../engine';
import { BUILD_TODAY } from '../today';
import { P } from '../engine/params';
const C = P.crif;
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quando sparisce la segnalazione dalla centrale rischi privata', 'When a credit bureau record disappears'),
  cta: '',
  inputs: [
    { id: 'tipo', label: T(l, 'Che cosa è segnalato', 'What is recorded'), def: 0, choisir: T(l, 'Scegli il tipo di segnalazione', 'Choose the kind of record'), options: [{ value: '1', label: T(l, `Ritardo fino a ${C.soglia_rate} rate, poi pagato`, `Late by up to ${C.soglia_rate} payments, then paid`) }, { value: '2', label: T(l, `Ritardo di più di ${C.soglia_rate} rate, poi pagato`, `Late by more than ${C.soglia_rate} payments, then paid`) }, { value: '3', label: T(l, 'Debito non pagato', 'Debt not paid') }] },
    { id: 'data', label: T(l, 'Data in cui il pagamento risulta registrato, o scadenza finale del contratto', 'Date your payment was recorded, or the contract’s final due date'), def: J('2025-06-15'), date: true, dateExemple: { joursAvant: 530, partie: 'jours' }, help: T(l, 'Ritardo pagato: il giorno in cui la centrale rischi ha registrato il pagamento (l’aggiornamento è mensile, quindi fino a un mese dopo il saldo). Debito non pagato: la data dell’ultima rata prevista dal contratto', 'Paid arrears: the day the bureau recorded your payment (updates are monthly, so up to a month after you paid). Unpaid debt: the date of the last instalment in the contract') },
  ],
  run: (v) => {
    const f = fineSegnalazione(v.tipo as TipoSegnalazione, D(v.data));
    const passata = f.fine <= BUILD_TODAY;
    return {
      verdict: true,
      reponse: T(l, `Fino al ${datum(f.fine, l)}`, `Until ${datum(f.fine, l)}`),
      head: f.max ? [T(l, 'Limite massimo, in ogni caso', 'Latest possible date, in any case'), datum(f.max, l)] : [T(l, 'A una condizione', 'On one condition'), T(l, 'nessun altro ritardo registrato nel frattempo', 'no further late payment recorded in the meantime')],
      rows: [],
      // Codice di condotta SIC, art. 9 c. 1-2 : droits exercés auprès du gestore, réponse sous un mois, code fiscal indiqué.
      ensuite: passata
        ? { texte: T(l, 'La data è passata: se la segnalazione è ancora visibile, chiedine la cancellazione per iscritto alla società che gestisce la centrale rischi. Deve risponderti entro un mese.', 'The date has passed: if the record is still visible, ask the company that runs the bureau in writing to delete it. It must reply within a month.') }
        : { texte: T(l, 'Per sapere che cosa risulta oggi, chiedi i tuoi dati alla società che gestisce la centrale rischi, indicando il codice fiscale. Deve risponderti entro un mese.', 'To see what is recorded today, ask the company that runs the bureau for your data, giving your tax code. It must reply within a month.') },
      go: [T(l, 'Controlla se il preavviso è stato rispettato →', 'Check whether notice was given in time →'), T(l, '/it/cancellazione-crif/', '/en/credit-record-removal/')],
      details: T(l, `Ritardi poi pagati: ${C.ritardo_breve_mesi} mesi se non superavano ${C.soglia_rate} rate o mesi, ${C.ritardo_lungo_mesi} mesi se erano di più, contati dalla data in cui il pagamento è registrato nella centrale rischi; alla scadenza i dati sono eliminati se nel frattempo non sono stati registrati altri ritardi. Debiti non pagati: non oltre ${C.insoluto_mesi} mesi dalla scadenza finale del contratto oppure, se ci sono altri eventi che riguardano il pagamento, dall’ultimo aggiornamento, e mai oltre ${C.insoluto_max_mesi} mesi dalla scadenza. Richieste di prestito: al massimo ${C.richiesta_giorni} giorni dalla presentazione; se la richiesta è rifiutata o ritirata, al massimo ${C.richiesta_rifiutata_giorni} giorni da quando l’esito è registrato. Queste regole valgono per le centrali rischi che aderiscono al codice.`, `Arrears later paid: ${C.ritardo_breve_mesi} months if they were no more than ${C.soglia_rate} payments or months, ${C.ritardo_lungo_mesi} months if more, counted from the date the payment is recorded at the bureau; at the end the data are deleted if no further arrears were recorded in the meantime. Unpaid debts: no more than ${C.insoluto_mesi} months from the contract’s final due date or, if other events affecting payment occur, from the last update, and never more than ${C.insoluto_max_mesi} months from that due date. Loan applications: at most ${C.richiesta_giorni} days from the application; if it is refused or withdrawn, at most ${C.richiesta_rifiutata_giorni} days from when the outcome is recorded. These rules apply to bureaus that have signed the code.`),
      sources: T(l, 'Codice di condotta per i sistemi di informazioni creditizie (Garante per la protezione dei dati personali), art. 7 e allegato 2.', 'Code of conduct for credit reference systems (Italian Data Protection Authority), art. 7 and annex 2.'),
    };
  },
});
