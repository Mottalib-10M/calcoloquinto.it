import { sogliaIncapiente, scalaIsee, assegnoAnnuo } from '../engine';
import { P } from '../engine/params';
import { T, eur, num, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'La soglia dell’esdebitazione dell’incapiente', 'The threshold for discharge with no assets'),
  cta: '',
  exemple: (v) => T(l, `Esempio: famiglia di ${v.componenti} persone, reddito di ${eur(v.reddito, l)} l’anno`, `Example: household of ${v.componenti}, income of ${eur(v.reddito, l)} a year`),
  inputs: [
    { id: 'componenti', label: T(l, 'Persone nel nucleo familiare', 'People in the household'), def: EX.componenti, max: 12 },
    { id: 'reddito', label: T(l, 'Reddito netto annuo del nucleo', 'Household net income per year'), def: 24000, unit: '€', max: 1000000 },
    { id: 'spese', label: T(l, 'Spese per produrre il reddito, all’anno', 'Costs of earning the income, per year'), def: 0, unit: '€', max: 1000000, avance: true, help: T(l, 'Ad esempio i trasporti per andare al lavoro, se documentati', 'For example travel to work, if documented') },
  ],
  run: (v) => {
    const s = sogliaIncapiente(v.componenti), disp = v.reddito - v.spese - s;
    return {
      head: [T(l, 'Soglia per il tuo nucleo, all’anno', 'Threshold for your household, per year'), eur(s, l, 2)],
      rows: [
        [T(l, 'Reddito meno spese di produzione', 'Income minus costs of earning it'), eur(v.reddito - v.spese, l)],
        [T(l, 'Eccedenza sopra la soglia', 'Surplus above the threshold'), eur(Math.max(0, disp), l)],
        [T(l, 'Parametro della scala di equivalenza', 'Equivalence scale factor'), num(scalaIsee(v.componenti), l, 2)],
        [T(l, 'Assegno sociale annuo usato', 'Annual social allowance used'), eur(assegnoAnnuo(), l, 2)],
      ],
      note: disp > 0 ? T(l, 'Oltre la soglia c’è un’utilità che il giudice può considerare offerta ai creditori: l’esdebitazione senza utilità potrebbe non essere concessa.', 'Above the threshold there is a surplus the court may regard as available to creditors: discharge with nothing offered might not be granted.') : T(l, 'Il reddito sta sotto la soglia: è il caso tipico del debitore che non può offrire nulla.', 'Income is under the threshold: the typical case of a debtor who can offer nothing.'),
      details: T(l, `La soglia è l’assegno sociale annuo moltiplicato per 1,5 e per il parametro della scala ISEE. Il beneficio si ottiene una sola volta; per ${P.esdebitazione.sopravvenienze_anni} anni, se arrivano utilità rilevanti, i creditori possono essere pagati in parte. Il giudice valuta anche meritevolezza e assenza di frode: la soglia da sola non basta. Lettura della soglia come quota per il mantenimento: prassi degli OCC, da confermare caso per caso.`, `The threshold is the annual social allowance times 1.5 times the ISEE scale factor. Discharge can be granted only once; for ${P.esdebitazione.sopravvenienze_anni} years, if significant new means arrive, creditors can be paid in part. The court also weighs good faith and the absence of fraud: the threshold alone is not enough. Reading the threshold as the maintenance allowance follows OCC practice; check it case by case.`),
      sources: T(l, 'Codice della crisi d’impresa e dell’insolvenza, art. 283; DPCM 159/2013, allegato 1; INPS, assegno sociale 2026.', 'Business Crisis Code, art. 283; Prime Ministerial Decree 159/2013, annex 1; INPS, social allowance 2026.'),
    };
  },
});
