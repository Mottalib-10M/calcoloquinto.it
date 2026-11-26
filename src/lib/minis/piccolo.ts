import { piccoloPrestito, taegInps } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Piccolo prestito INPS: importo e rata', 'INPS small loan: amount and instalment'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.netto, l)} netti, ${v.mens} mensilità in ${v.durata} rate, ${v.eta} anni`, `Example: ${eur(v.netto, l)} net, ${v.mens} months’ pay over ${v.durata} instalments, age ${v.eta}`),
  inputs: [
    { id: 'netto', label: T(l, 'Stipendio o pensione netta mensile', 'Net monthly pay or pension'), def: EX.netto, unit: '€', max: 50000 },
    { id: 'mens', label: T(l, 'Mensilità richieste', 'Months’ pay requested'), def: 2, options: P.inps.mensilita.map((m) => ({ value: String(m), label: String(m) })) },
    { id: 'durata', label: T(l, 'Durata', 'Term'), def: 24, options: P.inps.durate_piccolo.map((m) => ({ value: String(m), label: T(l, `${m} rate`, `${m} instalments`) })) },
    { id: 'eta', label: T(l, 'La tua età oggi', 'Your age today'), def: EX.eta, max: 99 },
  ],
  run: (v) => {
    const d = v.durata as 12 | 24 | 36 | 48, p = piccoloPrestito(v.netto, v.mens, d), taeg = taegInps(d, Math.ceil(v.eta + d / 12));
    return {
      head: [T(l, 'Rata mensile', 'Monthly instalment'), eur(p.rata, l, 2)],
      alert: taeg === null ? T(l, 'Età fuori dalla tabella INPS per questa durata: verifica con l’Istituto.', 'Age outside the INPS table for this term: check with INPS.') : undefined,
      rows: [
        [T(l, 'Importo lordo', 'Gross amount'), eur(p.importo, l)],
        [T(l, 'Spese di amministrazione (0,5%)', 'Administration fee (0.5%)'), eur(p.spese, l, 2)],
        [T(l, `Tasso nominale (TAN)`, 'Nominal rate (TAN)'), pct(P.inps.tan_piccolo / 100, l, 2)],
        [T(l, 'TAEG INPS per la tua età a fine prestito', 'INPS APR for your age at the end'), taeg === null ? '—' : pct(taeg / 100, l, 2)],
        [T(l, 'Totale delle rate', 'Total of instalments'), eur(p.totale, l)],
      ],
      details: T(l, 'Il piccolo prestito va da una a quattro mensilità nette, in 12, 24, 36 o 48 rate. Dal netto erogato si trattengono anche le spese di amministrazione e il premio del Fondo rischi, che cresce con l’età: per questo il TAEG è più alto del TAN. Per i pensionati la rata non supera il quinto.', 'The small loan ranges from one to four months’ net pay, over 12, 24, 36 or 48 instalments. The administration fee and the risk fund premium, which rises with age, are deducted from the amount paid: that is why the APR is above the nominal rate. For pensioners the instalment cannot exceed one fifth.'),
      sources: T(l, 'INPS, scheda Piccolo prestito; tabelle TAN e TAEG INPS in vigore dal 1° maggio 2020.', 'INPS small loan page; INPS nominal rate and APR tables in force since 1 May 2020.'),
    };
  },
});
