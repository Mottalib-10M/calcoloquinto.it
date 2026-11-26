import { dataRinnovo, residuo, mensileDaTaeg, capitaleDaRata, moisPleins, indennizzo } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, eur, EX, J, D, datum, type L } from './_kit';
import { taegIn } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Da quando puoi rinnovare e quanto incassi', 'When you can renew and how much you get'),
  cta: '',
  exemple: (v) => T(l, `Esempio: cessione di ${v.durata} mesi iniziata il ${datum(D(v.inizio), l)}, rata di ${eur(v.rata, l)}`, `Example: ${v.durata}-month assignment started on ${datum(D(v.inizio), l)}, instalment of ${eur(v.rata, l)}`),
  inputs: [
    { id: 'inizio', label: T(l, 'Prima rata trattenuta il', 'First instalment deducted on'), def: J(EX.inizio_cessione), date: true },
    { id: 'durata', label: T(l, 'Durata della cessione in corso', 'Length of the current assignment'), def: EX.durata, options: [{ value: '60', label: T(l, '5 anni (60 rate)', '5 years (60 instalments)') }, { value: '120', label: T(l, '10 anni (120 rate)', '10 years (120 instalments)') }] },
    { id: 'rata', label: T(l, 'Rata attuale', 'Current instalment'), def: EX.rata_cessione, unit: '€', max: 50000 },
    taegIn(l),
    { id: 'netto', label: T(l, 'Stipendio netto di oggi', 'Net pay today'), def: EX.netto, unit: '€', max: 50000, avance: true, help: T(l, 'Il nuovo prestito si calcola sul quinto di oggi', 'The new loan is based on today’s fifth') },
  ],
  run: (v) => {
    const inizio = D(v.inizio), quando = dataRinnovo(inizio, v.durata), oggi = BUILD_TODAY;
    const pagate = Math.min(v.durata, moisPleins(inizio, oggi) + (inizio <= oggi ? 1 : 0));
    const i = mensileDaTaeg(v.taeg), cap0 = capitaleDaRata(v.rata, i, v.durata);
    const res = residuo(cap0, i, v.durata, pagate);
    const nuovo = capitaleDaRata(v.netto * 0.2, i, 120);
    return {
      head: [T(l, 'Rinnovo possibile dal', 'Renewal possible from'), datum(quando, l)],
      alert: quando > oggi ? T(l, 'Prima di questa data il rinnovo non è ammesso, salvo passare per la prima volta a una decennale.', 'Before this date renewal is not allowed, unless you move to a ten-year term for the first time.') : undefined,
      rows: [
        [T(l, 'Rate già pagate (stima a oggi)', 'Instalments paid (estimate to date)'), String(pagate)],
        [T(l, 'Debito residuo da estinguere', 'Remaining debt to pay off'), eur(res, l)],
        [T(l, 'Nuova cessione decennale (quinto di oggi)', 'New ten-year assignment (today’s fifth)'), eur(nuovo, l)],
        [T(l, 'Liquidità che ti resta in mano', 'Cash left to you'), eur(Math.max(0, nuovo - res - indennizzo(res, v.durata - pagate)), l)],
      ],
      details: T(l, 'Il nuovo prestito deve servire prima di tutto a estinguere quello in corso. Se hai estinto in anticipo, il rinnovo è possibile solo un anno dopo. Il residuo è stimato con lo stesso TAEG; la banca lo conferma nel conteggio estintivo.', 'The new loan must first pay off the current one. If you paid off early, renewal is possible only a year later. The remaining debt is estimated at the same APR; the lender confirms it in the payoff statement.'),
      sources: T(l, 'DPR 180/1950, art. 39; Testo unico bancario, art. 125-sexies.', 'Presidential Decree 180/1950, art. 39; Consolidated Banking Act, art. 125-sexies.'),
    };
  },
});
