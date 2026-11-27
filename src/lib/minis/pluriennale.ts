import { pluriennale, taegInps, quinto } from '../engine';
import { P } from '../engine/params';
import { T, eur, pct, dett, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const DP = P.inps.durate_pluriennale, RP = P.inps.rinnovo_pluriennale_anni as Record<string, number>;
export default (l: L): MiniSpec => ({
  title: T(l, 'Prestito pluriennale INPS: rata e tetto del quinto', 'INPS multi-year loan: instalment and one-fifth cap'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${eur(v.importo, l)} in ${v.durata} rate, ${eur(v.netto, l)} netti, ${v.eta} anni`, `Example: ${eur(v.importo, l)} over ${v.durata} instalments, ${eur(v.netto, l)} net, age ${v.eta}`),
  inputs: [
    { id: 'importo', label: T(l, 'Importo richiesto', 'Amount requested'), def: EX.importo, unit: '€', max: 200000 },
    { id: 'durata', label: T(l, 'Durata', 'Term'), def: 120, options: P.inps.durate_pluriennale.map((m) => ({ value: String(m), label: T(l, `${m / 12} anni (${m} rate)`, `${m / 12} years (${m} instalments)`) })) },
    { id: 'netto', label: T(l, 'Stipendio o pensione netta', 'Net pay or pension'), def: EX.netto, unit: '€', max: 50000 },
    { id: 'eta', label: T(l, 'La tua età oggi', 'Your age today'), def: EX.eta, max: 99 },
  ],
  run: (v) => {
    const d = v.durata as 60 | 120, p = pluriennale(v.importo, d), q = quinto(v.netto), taeg = taegInps(d, Math.ceil(v.eta + d / 12));
    return {
      head: [T(l, 'Rata mensile', 'Monthly instalment'), eur(p.rata, l, 2)],
      alert: p.rata > q + 0.005 ? T(l, `La rata supera un quinto del netto (${eur(q, l, 2)}): l’importo chiesto è oltre il limite.`, `The instalment is above one fifth of net (${eur(q, l, 2)}): the amount requested is over the limit.`) : taeg === null ? T(l, 'Età fuori dalla tabella INPS per questa durata.', 'Age outside the INPS table for this term.') : undefined,
      rows: [
        [T(l, 'Quanto ti costa (interessi e spese di amministrazione)', 'What it costs you (interest and administration fee)'), eur(p.totale - v.importo + p.spese, l)],
        [T(l, 'Totale delle rate', 'Total of instalments'), eur(p.totale, l)],
        [T(l, 'Quinto del netto (tetto della rata)', 'One fifth of net pay (instalment cap)'), eur(q, l, 2)],
      ],
      ensuite: { texte: T(l, 'La domanda si presenta online sul portale INPS, con i documenti della finalità del prestito.', 'Apply online on the INPS portal, with the documents for the loan’s purpose.') },
      go: [T(l, 'Confronta il costo con una cessione in banca →', 'Compare the cost with a bank assignment →'), T(l, '/it/prestito-dipendenti-pubblici/', '/en/public-employee-loan-compare/')],
      details: dett(l, [
        [T(l, `Spese di amministrazione (${pct(P.inps.spese_amministrazione, l, 1)}), trattenute all’erogazione`, `Administration fee (${pct(P.inps.spese_amministrazione, l, 1)}), withheld on payout`), eur(p.spese, l, 2)],
        [T(l, 'Tasso d’interesse annuo (TAN, senza spese)', 'Yearly interest rate (TAN, without charges)'), pct(P.inps.tan_pluriennale / 100, l, 2)],
        [T(l, 'TAEG INPS indicativo (costo annuo, spese comprese) per la tua età a fine prestito', 'Indicative INPS APR (yearly cost, charges included) for your age at the end'), taeg === null ? '—' : pct(taeg / 100, l, 2)],
      ], T(l, `Il pluriennale diretto si chiede per una delle finalità previste dal regolamento INPS, da documentare. Dura ${DP.map((m) => m / 12).join(' o ')} anni e la rata non può superare un quinto dello stipendio o della pensione. All’erogazione l’INPS trattiene le spese di amministrazione e un premio per il Fondo rischi, che varia secondo l’età alla scadenza e la durata. L’INPS precisa che i TAEG della tabella sono orientativi e possono variare secondo le condizioni di chi chiede il prestito. Il rinnovo è possibile dopo ${RP[String(DP[0])]} o ${RP[String(DP[1])]} anni dall’inizio; chi estingue volontariamente prima può chiedere un nuovo prestito ${P.quinto.rinnovo_dopo_estinzione_anni} anno dopo l’estinzione. Il calcolo vale per la Gestione unitaria.`, `The multi-year direct loan is granted for one of the purposes in the INPS rules, which must be documented. It runs ${DP.map((m) => m / 12).join(' or ')} years and the instalment cannot exceed one fifth of pay or pension. When the loan is paid out INPS withholds the administration fee and a risk fund premium, which varies with age at the end and with the term. INPS states that the table APRs are for guidance and may vary with the applicant’s circumstances. Renewal is possible ${RP[String(DP[0])]} or ${RP[String(DP[1])]} years after the start; if you repay voluntarily before that, you can apply again ${P.quinto.rinnovo_dopo_estinzione_anni} year after repaying. The calculation covers the Gestione unitaria.`)),
      sources: T(l, 'INPS, scheda Prestito pluriennale diretto; tabelle TAN e TAEG INPS in vigore dal 1° maggio 2020.', 'INPS multi-year direct loan page; INPS nominal rate and APR tables in force since 1 May 2020.'),
    };
  },
});
