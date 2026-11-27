import { T, type L } from './_kit';
import type { MiniSpec, MiniInput } from '../mini-types';
import { P } from '../engine/params';
const E = P.esdebitazione, S = P.sovraindebitamento;
const sn = (l: L, id: string, label: string): MiniInput => ({ id, label, def: 0, choisir: label, options: [{ value: '1', label: T(l, 'Sì', 'Yes') }, { value: '2', label: 'No' }] });
export default (l: L): MiniSpec => ({
  title: T(l, 'Quale procedura del Codice della crisi', 'Which Crisis Code procedure fits'),
  cta: '',
  inputs: [
    { id: 'chi', label: T(l, 'I debiti nascono da', 'Your debts come from'), def: 0, choisir: T(l, 'Vita privata o attività?', 'Private life or a business?'), options: [{ value: '1', label: T(l, 'Vita privata (consumatore)', 'Private life (consumer)') }, { value: '2', label: T(l, 'Lavoro autonomo o piccola impresa', 'Self-employment or a small business') }] },
    sn(l, 'gia', T(l, `Un giudice ti ha già liberato dai debiti (esdebitazione) negli ultimi ${E.ostativo_anni} anni, o ${E.ostativo_volte} volte in tutto?`, `Has a court already released you from your debts (discharge) in the last ${E.ostativo_anni} years, or ${E.ostativo_volte} times in all?`)),
    sn(l, 'reddito', T(l, 'Puoi pagare ai creditori almeno una parte ogni mese?', 'Can you pay creditors at least something each month?')),
    sn(l, 'beni', T(l, 'Hai beni (casa, auto, risparmi) da poter vendere?', 'Do you own assets (home, car, savings) that could be sold?')),
  ],
  run: (v) => {
    const occ: [string, string] = [T(l, 'Chi ti aiuta', 'Who helps you'), T(l, 'un organismo di composizione della crisi (OCC)', 'a crisis settlement body (OCC)')];
    // Étapes : CCII art. 68 c. 1 (domanda tramite un OCC del circondario), art. 269 (ricorso del debitore con l'assistenza dell'OCC, relazione), art. 283 c. 3 (domanda tramite l'OCC).
    const eOcc = { texte: T(l, 'Rivolgiti a un organismo di composizione della crisi (OCC) del circondario del tuo tribunale: la domanda al giudice passa da lì.', 'Contact a crisis settlement body (OCC) in your court’s district: the application to the court goes through it.') };
    const eLiq = { texte: T(l, 'Puoi presentare tu il ricorso, con l’assistenza di un OCC: l’OCC scrive la relazione da allegare.', 'You can file the application yourself, assisted by an OCC: the OCC writes the report that goes with it.') };
    const eInc = { texte: T(l, 'Calcola la soglia di reddito della tua famiglia; la domanda si presenta al giudice tramite un OCC.', 'Work out your household’s income threshold; the application goes to the court through an OCC.'), lien: [T(l, 'Calcola la soglia →', 'Work out the threshold →'), T(l, '/it/esdebitazione/', '/en/debt-discharge-no-assets/')] as [string, string] };
    // Art. 69 et 77 : esdebitato dans les 5 ans ou 2 fois → ni ristrutturazione ni concordato minore ; art. 280 d), e) : la liquidation reste ouverte, sa libération non.
    if (v.gia === 1) return { verdict: true, reponse: T(l, 'Liquidazione controllata', 'Supervised liquidation'), head: occ, ensuite: eLiq, rows: [[T(l, 'Escluse', 'Barred'), T(l, 'ristrutturazione dei debiti e concordato minore', 'debt restructuring and minor composition')], [T(l, 'Nuova liberazione dai debiti', 'New release from debts'), T(l, `solo se sono passati ${E.ostativo_anni} anni dalla precedente, e mai una terza volta`, `only if ${E.ostativo_anni} years have passed since the last one, and never a third time`)]], note: T(l, `Chi è stato esdebitato nei ${E.ostativo_anni} anni prima della domanda, o già ${E.ostativo_volte} volte, non accede alla ristrutturazione del consumatore né al concordato minore. La liquidazione controllata può essere aperta, ma non libera dai debiti se la precedente esdebitazione è troppo recente. L’esdebitazione dell’incapiente si ottiene una volta sola.`, `Anyone discharged in the ${E.ostativo_anni} years before applying, or already ${E.ostativo_volte} times, cannot use consumer restructuring or the minor composition. Supervised liquidation can be opened, but it does not release the debts if the previous discharge is too recent. The no-assets discharge is granted once only.`), sources: T(l, 'Codice della crisi, artt. 69, 77, 268, 280, 282, 283.', 'Business Crisis Code, arts 69, 77, 268, 280, 282, 283.') };
    const rows: Array<[string, string]> = [];
    let reponse: string, ensuite = eOcc;
    if (v.reddito === 1) {
      reponse = v.chi === 1 ? T(l, 'Ristrutturazione dei debiti del consumatore', 'Consumer debt restructuring') : T(l, 'Concordato minore', 'Minor composition with creditors');
      if (v.chi !== 1) rows.push([T(l, 'Condizione', 'Condition'), T(l, 'l’attività prosegue, oppure arrivano risorse esterne', 'the business carries on, or outside funds are brought in')]);
      rows.push([T(l, 'Alternativa', 'Alternative'), T(l, 'liquidazione controllata', 'supervised liquidation')]);
    } else if (v.beni === 1) { reponse = T(l, 'Liquidazione controllata', 'Supervised liquidation'); ensuite = eLiq; rows.push([T(l, 'Liberazione dai debiti', 'Release from debts'), T(l, `dopo ${E.liquidazione_anni} anni dall’apertura, o alla chiusura se arriva prima`, `${E.liquidazione_anni} years after opening, or at closure if earlier`)]); }
    else {
      // Art. 283 c. 1 : « debitore persona fisica », consommateur ou non.
      reponse = T(l, 'Esdebitazione dell’incapiente', 'Discharge with no assets'); ensuite = eInc;
      if (v.chi !== 1) rows.push([T(l, 'Per chi', 'For whom'), T(l, 'solo persone fisiche, non società', 'individuals only, not companies')]);
    }
    return {
      verdict: true, reponse, head: occ, rows, ensuite,
      details: T(l, `Nella ristrutturazione il consumatore propone un piano, che può ridurre anche i debiti nati da una cessione del quinto e rinviare fino a ${S.moratoria_anni} anni dall’omologazione, con gli interessi legali, il pagamento dei crediti con privilegio, pegno o ipoteca. Il concordato minore è per chi non è consumatore, quando permette di proseguire l’attività o con risorse esterne. La liquidazione controllata vende i beni; la liberazione dai debiti è dichiarata dal tribunale dopo ${E.liquidazione_anni} anni dall’apertura, o alla chiusura se arriva prima, se non c’è stata colpa grave, malafede o frode. Per una persona fisica la liquidazione si apre solo se l’OCC attesta che c’è un attivo da distribuire. Il risultato è un orientamento: decide il giudice, sulla relazione dell’OCC.`, `In restructuring the consumer proposes a plan, which may also cut debts arising from a salary assignment and defer for up to ${S.moratoria_anni} years from court approval, with statutory interest, payment of claims secured by a lien, pledge or mortgage. The minor composition is for non-consumers, when it lets the business carry on or with outside funds. Supervised liquidation sells the assets; the court declares the release from debts ${E.liquidazione_anni} years after opening, or at closure if earlier, provided there was no gross negligence, bad faith or fraud. For an individual, liquidation opens only if the OCC certifies there are assets to distribute. The result is a pointer: the court decides, on the OCC’s report.`),
      sources: T(l, 'Codice della crisi, artt. 67, 69, 74, 77, 268, 279, 280, 282, 283.', 'Business Crisis Code, arts 67, 69, 74, 77, 268, 279, 280, 282, 283.'),
    };
  },
});
