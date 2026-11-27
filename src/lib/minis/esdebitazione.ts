import { sogliaIncapiente, scalaIsee, assegnoAnnuo } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, dett, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'La soglia dell’esdebitazione dell’incapiente', 'The threshold for discharge with no assets'),
  cta: '',
  exemple: (v) => T(l, `Esempio: famiglia di ${v.componenti} persone, reddito di ${eur(v.reddito, l)} l’anno`, `Example: household of ${v.componenti}, income of ${eur(v.reddito, l)} a year`),
  inputs: [
    { id: 'componenti', label: T(l, 'Persone in famiglia (nucleo familiare)', 'People in the household'), def: EX.componenti, max: 12 },
    { id: 'reddito', label: T(l, 'Reddito netto annuo della famiglia', 'Household net income per year'), def: EX.reddito_annuo, unit: '€', max: 1000000 },
    { id: 'mantenimento', label: T(l, 'Spese per vivere della famiglia, all’anno', 'Household living costs, per year'), def: 0, unit: '€', max: 1000000, help: T(l, 'Affitto, bollette, cibo, salute, scuola. Se lasci 0 il confronto è il più severo: decide il giudice quali spese contano', 'Rent, bills, food, health, school. Leave 0 for the strictest comparison: the court decides which costs count') },
    { id: 'spese', label: T(l, 'Spese per produrre il reddito, all’anno', 'Costs of earning the income, per year'), def: 0, unit: '€', max: 1000000, avance: true, help: T(l, 'Solo spese documentate e legate al lavoro; la legge non le elenca', 'Documented, work-related costs only; the law does not list them') },
  ],
  run: (v) => {
    const s = sogliaIncapiente(v.componenti), resta = Math.max(0, v.reddito - v.spese - (v.mantenimento || 0)), disp = resta - s;
    return {
      head: [T(l, 'Soglia per la tua famiglia, all’anno', 'Threshold for your household, per year'), eur(s, l, 2)],
      rows: [
        [T(l, 'Reddito che resta dopo le spese', 'Income left after costs'), eur(resta, l)],
        [T(l, 'Parte sopra la soglia', 'Amount above the threshold'), eur(Math.max(0, disp), l)],
      ],
      // CCII art. 283 c. 3 : domanda tramite l'OCC, avec la liste des créanciers, les déclarations des 3 dernières années, les revenus du ménage.
      ensuite: { texte: T(l, 'La domanda si presenta al giudice tramite un organismo di composizione della crisi (OCC), con l’elenco dei creditori, le dichiarazioni dei redditi degli ultimi tre anni e le entrate della famiglia.', 'The application goes to the court through a crisis settlement body (OCC), with the list of creditors, the last three years’ tax returns and the household’s income.') },
      note: disp > 0
        ? T(l, 'Il reddito che resta supera la soglia: per la legge c’è qualcosa da offrire ai creditori, e questa esdebitazione potrebbe non essere concessa.', 'The income left is above the threshold: by law there is something to offer creditors, and this discharge might not be granted.') + (v.mantenimento ? '' : T(l, ' Non hai indicato le spese per vivere: la legge le toglie dal reddito prima del confronto.', ' You have not entered living costs: the law deducts them from income before comparing.'))
        : T(l, 'Il reddito che resta sta entro la soglia: la condizione di reddito è rispettata. Il giudice valuta anche il comportamento del debitore.', 'The income left is within the threshold: the income condition is met. The court also looks at the debtor’s conduct.'),
      go: [T(l, 'Vedi le altre procedure per i debiti →', 'See the other debt procedures →'), T(l, '/it/sovraindebitamento/', '/en/over-indebtedness-procedures/')],
      details: dett(l, [
        [T(l, 'Parametro della scala di equivalenza', 'Equivalence scale factor'), num(scalaIsee(v.componenti), l, 2)],
        [T(l, 'Assegno sociale annuo usato', 'Annual social allowance used'), eur(assegnoAnnuo(), l, 2)],
      ], T(l, `La legge confronta con la soglia il reddito annuo, tolte le spese per produrlo e quanto serve al mantenimento del debitore e della famiglia. La soglia è l’assegno sociale annuo aumentato della metà e moltiplicato per il parametro della scala ISEE del nucleo (senza maggiorazioni). La legge non dice come si misura il mantenimento: lo ricostruisce l’organismo di composizione della crisi (OCC) e lo valuta il giudice. Il beneficio si ottiene una sola volta. Per ${P.esdebitazione.sopravvenienze_anni} anni dal decreto, se arrivano nuove utilità che permettono di pagare i creditori, il debito torna esigibile su quelle utilità; un prestito non conta come utilità. Il giudice verifica anche l’assenza di frode, dolo o colpa grave.`, `The law compares with the threshold your annual income, less the costs of earning it and what you and your family need to live on. The threshold is the annual social allowance increased by half and multiplied by the household’s ISEE scale factor (without supplements). The law does not say how living needs are measured: the crisis settlement body (OCC) works them out and the court assesses them. Discharge can be granted only once. For ${P.esdebitazione.sopravvenienze_anni} years from the decree, if new means arrive that allow creditors to be paid, the debt becomes enforceable again on those means; a loan does not count as new means. The court also checks there was no fraud, intent or gross negligence.`)),
      sources: T(l, 'Codice della crisi d’impresa e dell’insolvenza, art. 283; DPCM 159/2013, allegato 1; INPS, assegno sociale 2026.', 'Business Crisis Code, art. 283; Prime Ministerial Decree 159/2013, annex 1; INPS, social allowance 2026.'),
    };
  },
});
