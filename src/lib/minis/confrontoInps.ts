import { rata, mensileDaTaeg, taegInps } from '../engine';
import { T, eur, pct, EX, type L } from './_kit';
import { taegIn } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Prestito INPS o cessione in banca: il costo', 'INPS loan or bank assignment: the cost'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.importo, l)} in ${v.durata} mesi, ${v.eta} anni`, `Example: ${eur(v.importo, l)} over ${v.durata} months, age ${v.eta}`),
  inputs: [
    { id: 'importo', label: T(l, 'Importo', 'Amount'), def: EX.importo, unit: '€', max: 200000 },
    { id: 'durata', label: T(l, 'Durata', 'Term'), def: 120, options: [60, 120].map((m) => ({ value: String(m), label: T(l, `${m / 12} anni`, `${m / 12} years`) })) },
    { id: 'eta', label: T(l, 'La tua età oggi', 'Your age today'), def: EX.eta, max: 99 },
    taegIn(l),
  ],
  run: (v) => {
    const d = v.durata as 60 | 120, ti = taegInps(d, Math.ceil(v.eta + d / 12));
    const rb = rata(v.importo, mensileDaTaeg(v.taeg), d), ri = ti === null ? 0 : rata(v.importo, mensileDaTaeg(ti), d);
    return {
      head: [T(l, 'Risparmio con il prestito INPS', 'Saving with the INPS loan'), ti === null ? '—' : eur((rb - ri) * d, l)],
      alert: ti === null ? T(l, 'Età fuori dalla tabella INPS per questa durata.', 'Age outside the INPS table for this term.') : undefined,
      rows: [
        [T(l, 'TAEG INPS (tabella per età)', 'INPS APR (age table)'), ti === null ? '—' : pct(ti / 100, l, 2)],
        [T(l, 'Rata INPS', 'INPS instalment'), ti === null ? '—' : eur(ri, l, 2)],
        [T(l, 'Rata della banca', 'Bank instalment'), eur(rb, l, 2)],
        [T(l, 'Totale INPS', 'INPS total'), ti === null ? '—' : eur(ri * d, l)],
        [T(l, 'Totale banca', 'Bank total'), eur(rb * d, l)],
      ],
      details: T(l, 'Il prestito INPS è riservato agli iscritti alla Gestione unitaria delle prestazioni creditizie (dipendenti pubblici e pensionati iscritti) e richiede una finalità; la cessione in banca no. Il confronto usa due TAEG, quindi include spese e fondo rischi.', 'The INPS loan is only for members of the Gestione unitaria credit fund (public employees and member pensioners) and requires a purpose; a bank assignment does not. The comparison uses two APRs, so charges and the risk fund are included.'),
      sources: T(l, 'INPS, tabella TAEG in vigore dal 1° maggio 2020; scheda Prestito pluriennale diretto; decreto MEF del trimestre.', 'INPS APR table in force since 1 May 2020; INPS multi-year loan page; Treasury decree for the quarter.'),
    };
  },
});
