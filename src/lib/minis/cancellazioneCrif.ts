import { preavvisoRegolare, addDays } from '../engine';
import { P } from '../engine/params';
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Il preavviso prima della segnalazione è stato rispettato?', 'Was the notice before the record given in time?'),
  cta: '',
  exemple: (v) => T(l, `Esempio: preavviso ricevuto il ${datum(D(v.preavviso), l)}, segnalazione dal ${datum(D(v.iscrizione), l)}`, `Example: notice received on ${datum(D(v.preavviso), l)}, record from ${datum(D(v.iscrizione), l)}`),
  inputs: [
    { id: 'preavviso', label: T(l, 'Preavviso ricevuto il', 'Notice received on'), def: J('2026-03-02'), date: true, help: T(l, 'Lettera, PEC o comunicazione del finanziatore che annuncia la segnalazione', 'Letter, certified email or lender notice announcing the record') },
    { id: 'iscrizione', label: T(l, 'Segnalazione visibile dal', 'Record visible from'), def: J('2026-03-12'), date: true, help: T(l, 'La data che trovi nella visura della centrale rischi privata', 'The date shown in your credit report') },
  ],
  run: (v) => {
    const ok = preavvisoRegolare(D(v.preavviso), D(v.iscrizione));
    return {
      verdict: true,
      head: [T(l, 'Preavviso', 'Notice'), ok ? T(l, 'rispettato', 'given in time') : T(l, 'non rispettato', 'not given in time')],
      alert: ok ? undefined : T(l, 'La segnalazione è arrivata prima dei 15 giorni: puoi contestarla al finanziatore e al gestore, poi al Garante.', 'The record appeared before the 15 days: you can challenge it with the lender and the bureau, then the Data Protection Authority.'),
      rows: [[T(l, 'Prima data utile per la segnalazione', 'Earliest date for the record'), datum(addDays(D(v.preavviso), P.crif.preavviso_giorni), l)]],
      details: T(l, 'Il finanziatore deve avvisarti almeno 15 giorni prima che il primo ritardo diventi visibile, anche insieme al sollecito. Chi chiede la cancellazione scrive prima al finanziatore e al gestore; se la risposta non arriva o non è adeguata, si rivolge al Garante o all’Arbitro bancario finanziario.', 'The lender must warn you at least 15 days before the first arrears become visible, which may be in the reminder itself. To ask for deletion, write first to the lender and the bureau; if there is no adequate answer, go to the Data Protection Authority or the Banking and Financial Ombudsman.'),
      sources: T(l, 'Codice di condotta per i sistemi di informazioni creditizie, art. 4, comma 6.', 'Code of conduct for credit reference systems, art. 4(6).'),
    };
  },
});
