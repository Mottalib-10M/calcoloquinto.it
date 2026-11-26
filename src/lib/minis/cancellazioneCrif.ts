import { preavvisoRegolare, addDays } from '../engine';
import { P } from '../engine/params';
const C = P.crif;
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Il preavviso prima della segnalazione è stato rispettato?', 'Was the notice before the record given in time?'),
  cta: '',
  exemple: (v) => T(l, `Esempio: preavviso spedito il ${datum(D(v.preavviso), l)}, segnalazione visibile dal ${datum(D(v.iscrizione), l)}`, `Example: notice sent on ${datum(D(v.preavviso), l)}, record visible from ${datum(D(v.iscrizione), l)}`),
  inputs: [
    { id: 'preavviso', label: T(l, 'Preavviso spedito il', 'Notice sent on'), def: J('2026-03-02'), date: true, help: T(l, 'La data di spedizione dell’avviso del finanziatore: timbro postale, o data di invio della posta elettronica certificata (PEC)', 'The date the lender’s notice was sent: postmark, or sending date of the certified email') },
    { id: 'iscrizione', label: T(l, 'Segnalazione visibile dal', 'Record visible from'), def: J('2026-03-12'), date: true, help: T(l, 'La data da cui il ritardo risulta nel documento con i tuoi dati, che puoi chiedere alla centrale rischi', 'The date from which the late payment appears in your credit report, which you can request from the bureau') },
  ],
  run: (v) => {
    const ok = preavvisoRegolare(D(v.preavviso), D(v.iscrizione));
    return {
      verdict: true,
      head: [T(l, `Preavviso di ${C.preavviso_giorni} giorni`, `${C.preavviso_giorni}-day notice`), ok ? T(l, 'rispettato', 'given in time') : T(l, 'non rispettato', 'not given in time')],
      alert: ok ? undefined : T(l, `Il ritardo è diventato visibile prima che fossero passati ${C.preavviso_giorni} giorni dalla spedizione: puoi contestarlo per iscritto al finanziatore e alla società che gestisce la centrale rischi.`, `The late payment became visible before ${C.preavviso_giorni} days had passed since the notice was sent: you can challenge it in writing with the lender and the company that runs the bureau.`),
      rows: [[T(l, 'Prima data utile per la segnalazione', 'Earliest date for the record'), datum(addDays(D(v.preavviso), C.preavviso_giorni), l)]],
      go: [T(l, 'Calcola fino a quando resta la segnalazione →', 'Work out how long the record stays →'), T(l, '/it/prestiti-segnalati-crif/', '/en/credit-bureau-records/')],
      details: T(l, `Quando c’è un ritardo, il finanziatore ti manda un preavviso della segnalazione, anche insieme al sollecito. Il primo ritardo può essere reso visibile agli altri finanziatori solo dopo almeno ${C.preavviso_giorni} giorni dalla spedizione del preavviso. Per far valere i tuoi diritti scrivi al finanziatore e alla società che gestisce la centrale rischi: devono rispondere entro ${C.risposta_mesi} mese, prorogabile di ${C.risposta_proroga_mesi} mesi. Se la risposta manca o non ti soddisfa, puoi presentare reclamo al Garante per la protezione dei dati personali o rivolgerti al giudice. Contro il finanziatore, dopo un reclamo scritto, c’è anche l’Arbitro bancario finanziario. Il codice non dice che un preavviso tardivo cancella da solo la segnalazione: decide chi esamina il caso.`, `When a payment is late, the lender sends you notice of the record, which may come with the reminder itself. The first late payment may be made visible to other lenders only once at least ${C.preavviso_giorni} days have passed since the notice was sent. To assert your rights, write to the lender and to the company that runs the bureau: they must reply within ${C.risposta_mesi} month, extendable by ${C.risposta_proroga_mesi} months. If there is no reply or it does not satisfy you, you can complain to the Italian Data Protection Authority or go to court. Against the lender, after a written complaint, there is also the Banking and Financial Ombudsman. The code does not say that late notice deletes the record by itself: whoever examines the case decides.`),
      sources: T(l, 'Codice di condotta per i sistemi di informazioni creditizie, art. 5, comma 6, e art. 9; Testo unico bancario, art. 128-bis.', 'Code of conduct for credit reference systems, arts 5(6) and 9; Consolidated Banking Act, art. 128-bis.'),
    };
  },
});
