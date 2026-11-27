import { piccoloPrestito, taegInps } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, dett, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const MENS = P.inps.mensilita, DUR = P.inps.durate_piccolo;
export default (l: L): MiniSpec => ({
  title: T(l, 'Piccolo prestito INPS: importo e rata', 'INPS small loan: amount and instalment'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.netto, l)} netti, ${v.mens} mensilità in ${v.durata} rate, ${v.eta} anni`, `Example: ${eur(v.netto, l)} net, ${v.mens} months’ pay over ${v.durata} instalments, age ${v.eta}`),
  inputs: [
    { id: 'netto', label: T(l, 'Stipendio o pensione netta mensile', 'Net monthly pay or pension'), def: EX.netto, unit: '€', max: 50000 },
    { id: 'mens', label: T(l, 'Mensilità richieste', 'Months’ pay requested'), def: 2, options: P.inps.mensilita.map((m) => ({ value: String(m), label: String(m) })) },
    { id: 'durata', label: T(l, 'Durata', 'Term'), def: EX.durata_piccolo, options: P.inps.durate_piccolo.map((m) => ({ value: String(m), label: T(l, `${m} rate`, `${m} instalments`) })) },
    { id: 'eta', label: T(l, 'La tua età oggi', 'Your age today'), def: EX.eta, max: 99 },
  ],
  run: (v) => {
    const d = v.durata as 12 | 24 | 36 | 48, p = piccoloPrestito(v.netto, v.mens, d), taeg = taegInps(d, Math.ceil(v.eta + d / 12));
    return {
      head: [T(l, 'Rata mensile', 'Monthly instalment'), eur(p.rata, l, 2)],
      alert: p.rata > p.quinto + 0.005 ? T(l, `La rata supera un quinto del netto (${eur(p.quinto, l, 2)}): per i pensionati la trattenuta del piccolo prestito non può superare il quinto cedibile.`, `The instalment is above one fifth of net (${eur(p.quinto, l, 2)}): for pensioners the small-loan deduction cannot exceed the assignable fifth.`) : taeg === null ? T(l, 'Età fuori dalla tabella INPS per questa durata: verifica con l’Istituto.', 'Age outside the INPS table for this term: check with INPS.') : undefined,
      rows: [
        [T(l, 'Importo lordo', 'Gross amount'), eur(p.importo, l)],
        [T(l, 'Quanto ti costa (interessi e spese di amministrazione)', 'What it costs you (interest and administration fee)'), eur(p.totale - p.importo + p.spese, l)],
        [T(l, 'Totale delle rate', 'Total of instalments'), eur(p.totale, l)],
      ],
      ensuite: { texte: T(l, 'La domanda si presenta online sul portale INPS, con l’ultimo cedolino; i pensionati possono anche chiamare il Contact center (803 164) o passare da un patronato. L’INPS decide entro 30 giorni.', 'Apply online on the INPS portal, with your latest payslip or pension slip; pensioners can also call the Contact Center (803 164) or go through a patronato. INPS decides within 30 days.') },
      go: [T(l, 'Calcola quando puoi rinnovarlo →', 'Work out when you can renew it →'), T(l, '/it/prestito-inpdap/', '/en/ex-inpdap-loan-renewal/')],
      details: dett(l, [
        [T(l, `Spese di amministrazione (${pct(P.inps.spese_amministrazione, l, 1)}), trattenute all’erogazione`, `Administration fee (${pct(P.inps.spese_amministrazione, l, 1)}), withheld on payout`), eur(p.spese, l, 2)],
        [T(l, 'Tasso d’interesse annuo (TAN, senza spese)', 'Yearly interest rate (TAN, without charges)'), pct(P.inps.tan_piccolo / 100, l, 2)],
        [T(l, 'TAEG INPS indicativo (costo annuo, spese comprese) per la tua età a fine prestito', 'Indicative INPS APR (yearly cost, charges included) for your age at the end'), taeg === null ? '—' : pct(taeg / 100, l, 2)],
      ], T(l, `Il piccolo prestito ordinario va da ${MENS[0]} a ${MENS[MENS.length - 1]} mensilità nette, in ${DUR.join(', ')} rate. Esiste anche il prestito in doppia mensilità: fino a ${P.inps.doppia_per_anno} mensilità per ogni anno di durata, quindi fino a ${P.inps.doppia_max} in ${DUR[DUR.length - 1]} rate, solo se non hai altre trattenute in corso; questo calcolo non lo tratta. All’erogazione l’INPS trattiene le spese di amministrazione e un premio per il Fondo rischi, che varia secondo l’età alla scadenza e la durata. L’INPS precisa che i TAEG della tabella sono indicativi e possono variare secondo le condizioni di chi chiede il prestito. Per i pensionati la trattenuta non supera il quinto cedibile. Il calcolo vale per la Gestione unitaria; per il Fondo credito ex IPOST l’INPS pubblica una tabella diversa.`, `The standard small loan ranges from ${MENS[0]} to ${MENS[MENS.length - 1]} months’ net pay, over ${DUR.join(', ')} instalments. There is also a double loan: up to ${P.inps.doppia_per_anno} months’ pay per year of term, so up to ${P.inps.doppia_max} over ${DUR[DUR.length - 1]} instalments, only if no other deduction is running; this calculation does not cover it. When the loan is paid out INPS withholds the administration fee and a risk fund premium, which varies with age at the end and with the term. INPS states that the table APRs are indicative and may vary with the applicant’s circumstances. For pensioners the deduction cannot exceed the assignable fifth. The calculation covers the Gestione unitaria; for the former IPOST credit fund INPS publishes a different table.`)),
      sources: T(l, 'INPS, scheda Piccolo prestito; tabelle TAN e TAEG INPS in vigore dal 1° maggio 2020.', 'INPS small loan page; INPS nominal rate and APR tables in force since 1 May 2020.'),
    };
  },
});
