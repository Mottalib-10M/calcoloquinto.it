import { rinnovoInps, type DurataInps } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, J, D, datum, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
import { P } from '../engine/params';
const I = P.inps, RP = I.rinnovo_pluriennale_anni as Record<string, number>, PICCOLO_MAX = Math.max(...I.durate_piccolo);
export default (l: L): MiniSpec => ({
  title: T(l, 'Quando puoi rinnovare il prestito ex INPDAP', 'When you can renew an ex-INPDAP loan'),
  cta: '',
  exemple: (v) => T(l, `Esempio: prestito di ${v.durata} rate, prima rata il ${datum(D(v.prima), l)}`, `Example: ${v.durata}-instalment loan, first instalment on ${datum(D(v.prima), l)}`),
  inputs: [
    { id: 'durata', label: T(l, 'Prestito in corso', 'Current loan'), def: EX.durata_piccolo, options: [...I.durate_piccolo, ...I.durate_pluriennale].map((m) => ({ value: String(m), label: m <= PICCOLO_MAX ? T(l, `Piccolo prestito, ${m} rate`, `Small loan, ${m} instalments`) : T(l, `Pluriennale, ${m} rate`, `Multi-year, ${m} instalments`) })) },
    { id: 'prima', label: T(l, 'Prima rata trattenuta il', 'First instalment deducted on'), def: J(P.exemple.valeurs.prima_rata_inps), date: true, dateExemple: { joursAvant: 304, partie: 'jours' }, help: T(l, 'La data della prima trattenuta in busta paga o sulla pensione', 'The date of the first deduction from your pay or pension') },
  ],
  run: (v) => {
    const d = v.durata as DurataInps, quando = rinnovoInps(D(v.prima), d);
    return {
      head: [d <= PICCOLO_MAX ? T(l, 'Rinnovo possibile dopo la trattenuta del', 'Renewal possible after the deduction of') : T(l, 'Rinnovo possibile dal', 'Renewal possible from'), datum(quando, l)],
      alert: quando <= BUILD_TODAY ? T(l, 'La data è passata: il termine per il rinnovo è trascorso.', 'The date has passed: the waiting period for renewal is over.') : undefined,
      // Fiches INPS : le nouveau prêt éteint l'ancien, le résidu est retenu sur le montant versé ; domanda online.
      ensuite: { texte: T(l, 'Da quella data chiedi il nuovo prestito online sul portale INPS: il residuo di quello in corso viene trattenuto dall’importo.', 'From that date, apply for the new loan online on the INPS portal: what is left on the current one is deducted from the amount paid out.') },
      rows: [[T(l, 'Regola', 'Rule'), d <= PICCOLO_MAX ? T(l, `dopo ${d / 12 * I.rinnovo_rate_per_anno} rate pagate (${I.rinnovo_rate_per_anno} per ogni anno di durata)`, `after ${d / 12 * I.rinnovo_rate_per_anno} instalments paid (${I.rinnovo_rate_per_anno} per year of term)`) : T(l, `dopo ${RP[String(d)]} anni dall’inizio del prestito`, `${RP[String(d)]} years after the loan started`)]],
      go: d <= PICCOLO_MAX ? [T(l, 'Calcola la rata di un piccolo prestito →', 'Work out a small-loan instalment →'), T(l, '/it/piccolo-prestito-inps/', '/en/inps-small-loan/')] : [T(l, 'Calcola la rata di un pluriennale →', 'Work out a multi-year instalment →'), T(l, '/it/prestito-pluriennale-inps/', '/en/inps-multi-year-loan/')],
      details: T(l, `Il nuovo prestito estingue quello in corso: il residuo viene trattenuto dall’importo erogato. Piccolo prestito: il rinnovo si chiede dopo aver pagato almeno ${I.rinnovo_rate_per_anno} rate per ogni anno di durata, con un nuovo piccolo prestito della stessa Gestione; la data vale se ogni rata è stata trattenuta regolarmente. Se lo estingui in anticipo, i tempi si contano comunque dall’inizio del prestito estinto. Pluriennale: l’INPS conta ${RP[String(I.durate_pluriennale[0])]} o ${RP[String(I.durate_pluriennale[1])]} anni dall’inizio della cessione; qui contiamo dalla prima rata. Chi estingue volontariamente il pluriennale prima di quel termine può chiedere una nuova cessione ${P.quinto.rinnovo_dopo_estinzione_anni} anno dopo l’estinzione.`, `The new loan pays off the current one: the balance is deducted from the amount paid out. Small loan: renewal can be requested after at least ${I.rinnovo_rate_per_anno} instalments paid per year of term, with a new small loan from the same fund; the date holds if every instalment was deducted on time. If you repay it early, the waiting time still runs from the start of the loan repaid. Multi-year loan: INPS counts ${RP[String(I.durate_pluriennale[0])]} or ${RP[String(I.durate_pluriennale[1])]} years from the start of the loan; here we count from the first instalment. If you voluntarily repay a multi-year loan before that, you can apply again ${P.quinto.rinnovo_dopo_estinzione_anni} year after repaying.`),
      sources: T(l, 'INPS, schede Piccolo prestito e Prestito pluriennale diretto; DPR 180/1950, art. 39.', 'INPS small loan and multi-year loan pages; Presidential Decree 180/1950, art. 39.'),
    };
  },
});
