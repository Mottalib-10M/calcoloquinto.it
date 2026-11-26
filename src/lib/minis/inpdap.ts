import { rinnovoInps, type DurataInps } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quando puoi rinnovare il prestito ex INPDAP', 'When you can renew an ex-INPDAP loan'),
  cta: '',
  exemple: (v) => T(l, `Esempio: prestito di ${v.durata} rate, prima rata il ${datum(D(v.prima), l)}`, `Example: ${v.durata}-instalment loan, first instalment on ${datum(D(v.prima), l)}`),
  inputs: [
    { id: 'durata', label: T(l, 'Prestito in corso', 'Current loan'), def: 24, options: [12, 24, 36, 48, 60, 120].map((m) => ({ value: String(m), label: m <= 48 ? T(l, `Piccolo prestito, ${m} rate`, `Small loan, ${m} instalments`) : T(l, `Pluriennale, ${m} rate`, `Multi-year, ${m} instalments`) })) },
    { id: 'prima', label: T(l, 'Prima rata trattenuta il', 'First instalment deducted on'), def: J('2026-01-27'), date: true },
  ],
  run: (v) => {
    const d = v.durata as DurataInps, quando = rinnovoInps(D(v.prima), d);
    return {
      head: [T(l, 'Rinnovo possibile dal', 'Renewal possible from'), datum(quando, l)],
      alert: quando <= BUILD_TODAY ? T(l, 'La data è passata: puoi già chiedere un nuovo prestito che estingue il residuo.', 'The date has passed: you can already apply for a new loan that pays off the balance.') : undefined,
      rows: [[T(l, 'Regola', 'Rule'), d <= 48 ? T(l, `dopo ${d / 12 * 5} rate pagate (5 per ogni anno di durata)`, `after ${d / 12 * 5} instalments paid (5 per year of term)`) : T(l, `dopo ${d === 60 ? 2 : 4} anni`, `after ${d === 60 ? 2 : 4} years`)]],
      details: T(l, 'Il nuovo prestito estingue quello in corso: il residuo viene trattenuto dall’importo erogato. Dopo un’estinzione anticipata del pluriennale il rinnovo si chiede un anno dopo. La data è calcolata sulle rate regolarmente trattenute: sospensioni e ritardi la spostano.', 'The new loan pays off the current one: the balance is deducted from the amount paid out. After paying off a multi-year loan early, renewal can be requested a year later. The date assumes every instalment was deducted on time: suspensions and delays move it.'),
      sources: T(l, 'INPS, schede Piccolo prestito e Prestito pluriennale diretto; DPR 180/1950, art. 39.', 'INPS small loan and multi-year loan pages; Presidential Decree 180/1950, art. 39.'),
    };
  },
});
