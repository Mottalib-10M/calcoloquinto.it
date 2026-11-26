import { T, type L } from './_kit';
import type { MiniSpec, MiniInput } from '../mini-types';
const sn = (l: L, id: string, label: string): MiniInput => ({ id, label, def: 0, choisir: label, options: [{ value: '1', label: T(l, 'Sì', 'Yes') }, { value: '2', label: 'No' }] });
export default (l: L): MiniSpec => ({
  title: T(l, 'Quale procedura del Codice della crisi', 'Which Crisis Code procedure fits'),
  cta: '',
  inputs: [
    { id: 'chi', label: T(l, 'Sei', 'You are'), def: 0, choisir: T(l, 'Consumatore o professionista?', 'Consumer or self-employed?'), options: [{ value: '1', label: T(l, 'Consumatore', 'Consumer') }, { value: '2', label: T(l, 'Professionista o piccola impresa', 'Self-employed or small business') }] },
    sn(l, 'gia', T(l, 'Hai già avuto un’esdebitazione negli ultimi 5 anni (o due in tutto)?', 'Have you had a discharge in the last 5 years (or two in all)?')),
    sn(l, 'reddito', T(l, 'Puoi pagare ai creditori almeno una parte ogni mese?', 'Can you pay creditors at least something each month?')),
    sn(l, 'beni', T(l, 'Hai beni (casa, auto, risparmi) da poter vendere?', 'Do you own assets (home, car, savings) that could be sold?')),
  ],
  run: (v) => {
    if (v.gia === 1) return { verdict: true, head: [T(l, 'Procedura', 'Procedure'), T(l, 'Ristrutturazione e incapiente esclusi', 'Restructuring and no-assets discharge barred')], rows: [[T(l, 'Possibile', 'Possible'), T(l, 'liquidazione controllata', 'supervised liquidation')]], note: T(l, 'Chi è stato esdebitato negli ultimi cinque anni, o due volte, non accede alla ristrutturazione del consumatore; l’esdebitazione dell’incapiente si ottiene una volta sola.', 'Anyone discharged in the last five years, or twice, cannot use consumer restructuring; the no-assets discharge is granted once only.'), sources: T(l, 'Codice della crisi, artt. 69, 268, 283.', 'Business Crisis Code, arts 69, 268, 283.') };
    const rows: Array<[string, string]> = [];
    let head: string;
    if (v.reddito === 1) { head = v.chi === 1 ? T(l, 'Ristrutturazione dei debiti del consumatore', 'Consumer debt restructuring') : T(l, 'Concordato minore', 'Minor composition with creditors'); rows.push([T(l, 'Alternativa', 'Alternative'), T(l, 'liquidazione controllata', 'supervised liquidation')]); }
    else if (v.beni === 1) { head = T(l, 'Liquidazione controllata', 'Supervised liquidation'); rows.push([T(l, 'Esdebitazione', 'Discharge'), T(l, 'dopo 3 anni dall’apertura', '3 years after opening')]); }
    else { head = v.chi === 1 ? T(l, 'Esdebitazione dell’incapiente', 'Discharge with no assets') : T(l, 'Liquidazione controllata', 'Supervised liquidation'); rows.push([T(l, 'Soglia di reddito', 'Income threshold'), T(l, 'vedi il calcolo dell’esdebitazione', 'see the discharge calculator')]); }
    rows.push([T(l, 'Chi aiuta', 'Who helps'), T(l, 'un OCC (organismo di composizione della crisi)', 'an OCC (crisis settlement body)')]);
    return {
      verdict: true, head: [T(l, 'Procedura che fa per te', 'Procedure that fits'), head], rows,
      details: T(l, 'Nella ristrutturazione il consumatore propone un piano, anche con la falcidia della cessione del quinto, e può chiedere una moratoria fino a due anni per i crediti privilegiati. Il concordato minore è per professionisti e piccole imprese. La liquidazione controllata vende i beni e porta all’esdebitazione dopo tre anni. La scelta finale spetta al giudice, su relazione dell’OCC.', 'In restructuring the consumer proposes a plan, which can cut the salary assignment, and may ask for a moratorium of up to two years on preferential claims. The minor composition is for the self-employed and small businesses. Supervised liquidation sells the assets and leads to discharge after three years. The court decides, on the OCC’s report.'),
      sources: T(l, 'Codice della crisi, artt. 67, 69, 74, 268, 282, 283.', 'Business Crisis Code, arts 67, 69, 74, 268, 282, 283.'),
    };
  },
});
