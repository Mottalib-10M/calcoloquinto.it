/** Sovraindebitamento : scelta della procedura del Codice della crisi (CCII artt. 67, 69, 268, 282, 283). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Procedura' : 'Procedure', it ? 'Per chi' : 'For whom', it ? 'Cosa succede' : 'What happens'],
  it ? [
    ['Ristrutturazione dei debiti del consumatore', 'Consumatore con un reddito che lascia un margine', 'Piano proposto tramite OCC, anche con taglio della cessione del quinto'],
    ['Concordato minore', 'Professionista o piccola impresa', 'Proposta di accordo ai creditori'],
    ['Liquidazione controllata', 'Chi ha beni da vendere', 'Vendita dei beni, esdebitazione dopo tre anni'],
    ['Esdebitazione dell’incapiente', 'Persona fisica senza nulla da offrire', `Cancellazione dei debiti, sotto una soglia di reddito (${H.eur(H.M.sogliaIncapiente(H.P.exemple.valeurs.componenti))} per tre persone)`],
  ] : [
    ['Consumer debt restructuring', 'Consumer whose income leaves a margin', 'Plan proposed through an OCC, which can cut a salary assignment'],
    ['Minor composition with creditors', 'Self-employed or small business', 'Proposal for an agreement with creditors'],
    ['Supervised liquidation', 'Anyone with assets to sell', 'Assets sold, discharge after three years'],
    ['Discharge with no assets', 'Individual with nothing to offer', `Debts cancelled, below an income threshold (${H.eur(H.M.sogliaIncapiente(H.P.exemple.valeurs.componenti))} for three people)`],
  ],
  it ? 'Le quattro strade del Codice della crisi per chi non riesce a pagare' : 'The four routes in the Crisis Code for people who cannot pay', ['l', 'l', 'l']);
export default defineGuide({
  id: 'sovraindebitamento', group: 'debiti', order: 10, tool: 'mini', mini: 'sovraindebitamento',
  related: ['esdebitazione', 'consolidamento-debiti', 'cessione-quinto-stipendio'],
  sources: ['ccii67', 'ccii69', 'ccii268', 'ccii282', 'ccii283'],
  it: {
    slug: 'sovraindebitamento', nav: 'Sovraindebitamento', card: 'Quattro domande per capire quale procedura del Codice della crisi fa per te.',
    title: 'Sovraindebitamento 2026: quale procedura fa per te',
    description: 'Sovraindebitamento: rispondi a quattro domande e scopri quale procedura del Codice della crisi fa per te, dalla ristrutturazione alla liquidazione controllata.',
    h1: 'Sovraindebitamento: trova la procedura adatta ai tuoi debiti',
    intro: 'Il sovraindebitamento è la situazione di chi non riesce più a pagare i debiti con ciò che guadagna e possiede. Quattro risposte bastano al calcolatore per indicarti la procedura del Codice della crisi più vicina al tuo caso.',
    resume: (H) => `Chi è in sovraindebitamento ha quattro strade nel Codice della crisi d’impresa e dell’insolvenza, il decreto legislativo 14 del 2019. Il consumatore che ha ancora un reddito può proporre ai creditori un piano di ristrutturazione dei debiti, preparato con un organismo di composizione della crisi (OCC); il piano può tagliare anche i debiti nati da una cessione del quinto e prevedere una moratoria fino a due anni per i creditori privilegiati. Professionisti e piccole imprese usano invece il concordato minore. Chi ha beni da vendere passa per la liquidazione controllata, che dopo tre anni porta all’esdebitazione di diritto. Chi non ha nulla da offrire può chiedere, una sola volta, l’esdebitazione dell’incapiente: per una famiglia di tre persone la soglia è ${H.eur(H.M.sogliaIncapiente(H.P.exemple.valeurs.componenti), 2)} l’anno. Chi è già stato esdebitato negli ultimi cinque anni, o due volte, non accede alla ristrutturazione. La scelta finale spetta al giudice, sulla relazione dell’OCC.`,
    faqs: () => [
      { q: 'Il piano del consumatore può ridurre la trattenuta della cessione del quinto?', a: 'Sì. Il Codice della crisi permette che il piano di ristrutturazione del consumatore preveda la falcidia e la ristrutturazione dei debiti nati da una cessione del quinto dello stipendio o della pensione. In pratica la quota trattenuta in busta paga può essere rivista nel piano. Il giudice valuta la proposta sulla base della relazione dell’OCC e dei documenti.' },
      { q: 'Un creditore può aprire contro di me la liquidazione controllata?', a: 'Sì, ma solo oltre una certa soglia: il creditore può chiederla quando i debiti scaduti e non pagati superano cinquantamila euro. Il debitore, invece, può chiederla per sé senza una soglia minima di debito. Il calcolatore non tratta la domanda del creditore: indica la procedura che potresti chiedere tu, in base alle tue risposte.' },
      { q: 'Se i debiti sono nati da spese avventate posso accedere alla ristrutturazione?', a: 'Dipende dal grado. La ristrutturazione dei debiti del consumatore è esclusa per chi ha causato il sovraindebitamento con colpa grave, malafede o frode. È esclusa anche per chi è già stato esdebitato negli ultimi cinque anni o ha già ottenuto l’esdebitazione due volte. Il giudice valuta questi punti leggendo la relazione dell’OCC.' },
      { q: 'I creditori privilegiati vanno pagati subito nel piano?', a: 'No, non per forza. Il piano di ristrutturazione del consumatore può prevedere una moratoria fino a due anni per il pagamento dei creditori privilegiati. È un tempo che serve a rimettere in ordine il bilancio familiare prima di riprendere i pagamenti più protetti. La durata concreta va proposta nel piano e il giudice la valuta con il resto.' },
      { q: 'Quanto dura la liquidazione controllata prima della liberazione dai debiti?', a: 'L’esdebitazione arriva di diritto dopo tre anni dall’apertura della liquidazione controllata. Nel frattempo i beni vengono venduti e il ricavato va ai creditori secondo le regole di legge. Il calcolatore indica la liquidazione quando dichiari di avere beni e nessun reddito da offrire ogni mese, oppure quando le altre strade sono escluse.' },
    ],
    body: (H) => `
<h2>Le procedure di sovraindebitamento nel Codice della crisi</h2>
<p>Il calcolatore pone quattro domande: se sei consumatore o professionista, se hai già avuto un’esdebitazione, se puoi pagare qualcosa ogni mese e se hai beni da vendere. Le risposte seguono l’ordine delle condizioni di legge. Un’esdebitazione recente esclude la ristrutturazione e l’incapienza, e lascia la liquidazione. Un reddito con margine porta al piano o al concordato minore. Beni senza reddito portano alla liquidazione. Nessun bene e nessun margine portano all’esdebitazione dell’incapiente, che puoi verificare con ${H.a('esdebitazione', 'il calcolo della soglia')}.</p>
${tab(H, true)}
<h2>Gli articoli da leggere</h2>
<p>La ristrutturazione del consumatore è in ${H.src('ccii67')}, che ammette il taglio della cessione del quinto e la moratoria per i privilegiati; le esclusioni sono in ${H.src('ccii69')}. La liquidazione controllata è in ${H.src('ccii268')} e l’esdebitazione dopo tre anni in ${H.src('ccii282')}. L’esdebitazione dell’incapiente è in ${H.src('ccii283')}.</p>
<h2>Quando basta un nuovo prestito e quando no</h2>
<p>Se le rate sono pesanti ma il reddito regge, riunirle può bastare: il conto, con il costo totale, è in ${H.a('consolidamento-debiti', 'consolidamento debiti')}. Se invece anche una rata unica non è sostenibile, un nuovo prestito sposta il problema in avanti. In quel caso il primo passo è un colloquio con un OCC, che verifica i documenti e prepara la relazione per il giudice.</p>`,
  },
  en: {
    slug: 'over-indebtedness-procedures', nav: 'Over-indebtedness', card: 'Four questions to find which Italian Crisis Code procedure fits your case.',
    title: 'Over-indebtedness procedures 2026: which fits your case',
    description: 'Over-indebtedness procedures: answer four questions and find which Crisis Code route fits your case, from consumer restructuring to supervised liquidation.',
    h1: 'Over-indebtedness procedures: find the one that fits your debts',
    intro: 'Over-indebtedness (sovraindebitamento) means you can no longer pay your debts from what you earn and own. Four answers are enough for the calculator to point you to the Italian Crisis Code procedures closest to your case.',
    resume: (H) => `Anyone over-indebted in Italy has four routes in the Business Crisis and Insolvency Code, Legislative Decree 14 of 2019. A consumer who still has an income can offer creditors a debt restructuring plan, prepared with a crisis settlement body (OCC); the plan may also cut debts arising from a salary assignment (cessione del quinto) and provide a moratorium of up to two years for preferential creditors. The self-employed and small businesses use the minor composition with creditors (concordato minore) instead. Anyone with assets to sell goes through supervised liquidation, which leads to discharge by law after three years. Anyone with nothing to offer can apply, once only, for discharge with no assets: for a family of three the threshold is ${H.eur(H.M.sogliaIncapiente(H.P.exemple.valeurs.componenti), 2)} a year. Anyone discharged in the last five years, or twice, cannot use restructuring. The final choice lies with the court, on the OCC’s report.`,
    faqs: () => [
      { q: 'Can a consumer plan reduce the deduction for my salary assignment?', a: 'Yes. The Crisis Code allows a consumer restructuring plan to cut and reschedule debts arising from an assignment of one fifth of salary or pension. In practice the amount deducted from your pay can be revised in the plan. The court assesses the proposal on the basis of the OCC’s report and the documents you provide.' },
      { q: 'Can a creditor open supervised liquidation against me?', a: 'Yes, but only above a threshold: a creditor can ask for it when debts that are due and unpaid exceed fifty thousand euros. The debtor, on the other hand, can ask for it without a minimum level of debt. The calculator does not cover a creditor’s application: it shows the procedure you could ask for yourself, based on your answers.' },
      { q: 'If my debts came from reckless spending, can I use restructuring?', a: 'It depends on how serious it was. Consumer debt restructuring is barred for anyone who caused their over-indebtedness through gross negligence, bad faith or fraud. It is also barred for anyone discharged in the last five years or who has already been discharged twice. The court weighs these points when reading the OCC’s report.' },
      { q: 'Must preferential creditors be paid straight away under the plan?', a: 'Not necessarily. A consumer restructuring plan may provide a moratorium of up to two years on payments to preferential creditors. That time helps put the household budget back in order before the most protected payments resume. The actual length has to be proposed in the plan, and the court assesses it with everything else.' },
      { q: 'How long does supervised liquidation last before I am released?', a: 'Discharge comes by law three years after supervised liquidation is opened. Meanwhile the assets are sold and the proceeds go to creditors under the statutory rules. The calculator points to liquidation when you say you have assets and nothing to pay each month, or when the other routes are barred.' },
    ],
    body: (H) => `
<h2>Over-indebtedness procedures in the Crisis Code</h2>
<p>The calculator asks four questions: whether you are a consumer or self-employed, whether you have already had a discharge, whether you can pay something each month and whether you own assets to sell. The answers follow the order of the legal conditions. A recent discharge rules out restructuring and the no-assets discharge, leaving liquidation. An income with a margin leads to a plan or the minor composition. Assets without income lead to liquidation. No assets and no margin lead to the no-assets discharge, which you can test with ${H.a('esdebitazione', 'the threshold calculator')}.</p>
${tab(H, false)}
<h2>The articles to read</h2>
<p>Consumer restructuring is in ${H.src('ccii67')}, which allows a salary assignment to be cut and preferential creditors to wait; the exclusions are in ${H.src('ccii69')}. Supervised liquidation is in ${H.src('ccii268')} and discharge after three years in ${H.src('ccii282')}. Discharge with no assets is in ${H.src('ccii283')}.</p>
<h2>When a new loan is enough and when it is not</h2>
<p>If the payments are heavy but your income holds, merging them may be enough: the sums, with the total cost, are in ${H.a('consolidamento-debiti', 'debt consolidation')}. If even a single payment is not sustainable, a new loan only pushes the problem forward. Then the first step is a meeting with an OCC, which checks the documents and prepares the report for the court.</p>`,
  },
});
