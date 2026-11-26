import { fineSegnalazione, type TipoSegnalazione } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quando sparisce la segnalazione dalla centrale rischi privata', 'When a credit bureau record disappears'),
  cta: '',
  inputs: [
    { id: 'tipo', label: T(l, 'Che cosa è segnalato', 'What is recorded'), def: 0, choisir: T(l, 'Scegli il tipo di segnalazione', 'Choose the kind of record'), options: [{ value: '1', label: T(l, 'Ritardo di 1 o 2 rate, poi pagato', 'Late by 1 or 2 payments, then paid') }, { value: '2', label: T(l, 'Ritardo di più di 2 rate, poi pagato', 'Late by more than 2 payments, then paid') }, { value: '3', label: T(l, 'Debito non pagato', 'Debt not paid') }] },
    { id: 'data', label: T(l, 'Data della regolarizzazione o della scadenza finale del contratto', 'Date the arrears were cleared, or the contract’s final due date'), def: J('2025-06-15'), date: true, help: T(l, 'Ritardo pagato: il giorno in cui hai saldato. Debito non pagato: la data dell’ultima rata prevista dal contratto', 'Paid arrears: the day you cleared them. Unpaid debt: the date of the last instalment in the contract') },
  ],
  run: (v) => {
    const f = fineSegnalazione(v.tipo as TipoSegnalazione, D(v.data));
    return {
      verdict: true,
      head: [T(l, 'Cancellazione automatica il', 'Deleted automatically on'), datum(f.fine, l)],
      alert: f.fine <= BUILD_TODAY ? T(l, 'La data è passata: se la segnalazione è ancora visibile, puoi chiederne la cancellazione al gestore.', 'The date has passed: if the record is still visible, you can ask the bureau to delete it.') : undefined,
      rows: f.max ? [[T(l, 'Limite massimo assoluto', 'Absolute maximum'), datum(f.max, l)]] : [],
      details: T(l, 'Ritardi pagati: 12 mesi se erano una o due rate, 24 mesi se erano di più, dalla regolarizzazione. Debiti non pagati: 36 mesi dalla scadenza finale del contratto o dall’ultimo aggiornamento, e mai oltre 5 anni dalla scadenza. Le richieste di finanziamento restano 180 giorni, 90 se rifiutate o rinunciate.', 'Paid arrears: 12 months if they were one or two payments, 24 months if more, from the date cleared. Unpaid debts: 36 months from the contract’s final due date or last update, and never more than 5 years from that date. Loan applications stay 180 days, or 90 if refused or withdrawn.'),
      sources: T(l, 'Codice di condotta per i sistemi di informazioni creditizie (Garante privacy), art. 4 e allegato 2.', 'Code of conduct for credit reference systems (Data Protection Authority), art. 4 and annex 2.'),
    };
  },
});
