import { protesto } from '../engine';
import { P } from '../engine/params';
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quando esce il protesto dal registro', 'When a protest leaves the register'),
  cta: '',
  exemple: (v) => T(l, `Esempio: protesto del ${datum(D(v.levata), l)}, pagato il ${datum(D(v.pagamento), l)}`, `Example: protest on ${datum(D(v.levata), l)}, paid on ${datum(D(v.pagamento), l)}`),
  inputs: [
    { id: 'levata', label: T(l, 'Data del protesto', 'Date of the protest'), def: J('2025-09-10'), date: true },
    { id: 'pagato', label: T(l, 'Hai pagato il debito?', 'Have you paid the debt?'), def: 1, options: [{ value: '1', label: T(l, 'Sì', 'Yes') }, { value: '0', label: 'No' }] },
    { id: 'pagamento', label: T(l, 'Data del pagamento', 'Date of payment'), def: J('2026-02-20'), date: true, showIf: (v) => v.pagato === 1 },
  ],
  run: (v) => {
    const p = protesto(D(v.levata), v.pagato === 1 ? D(v.pagamento) : undefined);
    const head: [string, string] = p.pagatoInTempo
      ? [T(l, 'Cancellazione: chiedila alla Camera di commercio', 'Removal: apply to the Chamber of Commerce'), T(l, 'subito', 'now')]
      : p.riabilitazioneDal ? [T(l, 'Riabilitazione chiedibile dal', 'Rehabilitation available from'), datum(p.riabilitazioneDal, l)]
      : [T(l, 'Resta nel registro fino al', 'Stays in the register until'), datum(p.finoRegistro, l)];
    return {
      verdict: true, head,
      rows: [
        [T(l, 'Pagamento utile per la cancellazione entro', 'Pay by this date for removal'), datum(p.limite, l)],
        [T(l, 'Cancellazione d’ufficio dal registro', 'Automatic removal from the register'), datum(p.finoRegistro, l)],
      ],
      details: T(l, `Pagato entro 12 mesi (cambiale o vaglia): la Camera di commercio cancella entro 20 giorni dalla domanda. Pagato dopo: serve la riabilitazione, chiesta al presidente del tribunale almeno un anno dopo il protesto e dopo il pagamento; dal ${datum(P.protesto.giudice_pace_dal, l)} la competenza passa al giudice di pace. Gli assegni seguono regole proprie.`, `Paid within 12 months (bill of exchange or promissory note): the Chamber of Commerce removes it within 20 days of the application. Paid later: you need rehabilitation, from the president of the court at least a year after the protest and after payment; from ${datum(P.protesto.giudice_pace_dal, l)} the justice of the peace takes over. Cheques follow their own rules.`),
      sources: T(l, 'Legge 77/1955, art. 4; legge 108/1996, art. 17; DL 381/1995, art. 3-bis.', 'Law 77/1955, art. 4; Law 108/1996, art. 17; Decree-Law 381/1995, art. 3-bis.'),
    };
  },
});
