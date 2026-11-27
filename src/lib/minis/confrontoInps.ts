import { rata, mensileDaTaeg, taegInps } from '../engine';
import { T, eur, pct, dett, EX, type L } from './_kit';
import { taegIn } from './_comuni';
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
export default (l: L): MiniSpec => ({
  title: T(l, 'Prestito INPS e cessione in banca: i due costi', 'INPS loan and bank assignment: the two costs'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.importo, l)} in ${v.durata} mesi, ${v.eta} anni`, `Example: ${eur(v.importo, l)} over ${v.durata} months, age ${v.eta}`),
  inputs: [
    { id: 'importo', label: T(l, 'Importo', 'Amount'), def: EX.importo, unit: '€', max: 200000 },
    { id: 'durata', label: T(l, 'Durata', 'Term'), def: 120, options: P.inps.durate_pluriennale.map((m) => ({ value: String(m), label: T(l, `${m / 12} anni`, `${m / 12} years`) })) },
    { id: 'eta', label: T(l, 'La tua età oggi', 'Your age today'), def: EX.eta, max: 99 },
    taegIn(l),
  ],
  run: (v) => {
    const d = v.durata as 60 | 120, ti = taegInps(d, Math.ceil(v.eta + d / 12));
    const rb = rata(v.importo, mensileDaTaeg(v.taeg), d), ri = ti === null ? 0 : rata(v.importo, mensileDaTaeg(ti), d);
    return {
      head: [T(l, 'Differenza di costo (banca − INPS)', 'Cost difference (bank − INPS)'), ti === null ? '—' : eur((rb - ri) * d, l)],
      alert: ti === null ? T(l, 'Età fuori dalla tabella INPS per questa durata.', 'Age outside the INPS table for this term.') : undefined,
      rows: [
        [T(l, 'Totale con la banca', 'Total with the bank'), eur(rb * d, l)],
        [T(l, 'Totale equivalente INPS', 'Equivalent INPS total'), ti === null ? '—' : eur(ri * d, l)],
        [T(l, 'Rata della banca', 'Bank instalment'), eur(rb, l, 2)],
      ],
      ensuite: { texte: T(l, 'Il prestito INPS è solo per gli iscritti alla Gestione unitaria e richiede una finalità documentata: se lo sei, la domanda si presenta online sul portale INPS.', 'The INPS loan is only for members of the Gestione unitaria and needs a documented purpose: if you are one, apply online on the INPS portal.') },
      go: [T(l, 'Vedi la rata reale del prestito INPS →', 'See the actual INPS loan instalment →'), T(l, '/it/prestito-pluriennale-inps/', '/en/inps-multi-year-loan/')],
      details: dett(l, [
        [T(l, 'TAEG INPS indicativo (tabella per età)', 'Indicative INPS APR (age table)'), ti === null ? '—' : pct(ti / 100, l, 2)],
        [T(l, 'Rata equivalente INPS (al TAEG della tabella)', 'Equivalent INPS instalment (at the table APR)'), ti === null ? '—' : eur(ri, l, 2)],
      ], T(l, 'Per confrontare due costi annui, il calcolo applica i due TAEG allo stesso importo: la «rata equivalente» INPS è quella che darebbe lo stesso costo, non la rata che l’INPS trattiene. La rata reale INPS si calcola al tasso nominale sull’importo lordo: la trovi nel calcolo del pluriennale. L’INPS precisa che i TAEG della tabella sono orientativi e possono variare secondo le condizioni di chi chiede il prestito. Il prestito INPS è riservato agli iscritti alla Gestione unitaria delle prestazioni creditizie e sociali e richiede una finalità documentata. Il calcolo mostra una differenza di costo, non indica quale prestito scegliere.', 'To compare two yearly costs, the calculation applies both APRs to the same amount: the “equivalent” INPS instalment is the one that would give the same cost, not the instalment INPS deducts. The actual INPS instalment is worked out at the nominal rate on the gross amount: see the multi-year loan calculator. INPS states that the table APRs are for guidance and may vary with the applicant’s circumstances. The INPS loan is only for members of the Gestione unitaria credit and welfare fund and requires a documented purpose. The calculation shows a cost difference; it does not say which loan to choose.')),
      sources: T(l, 'INPS, tabella TAEG in vigore dal 1° maggio 2020; scheda Prestito pluriennale diretto; decreto MEF del trimestre.', 'INPS APR table in force since 1 May 2020; INPS multi-year loan page; Treasury decree for the quarter.'),
    };
  },
});
