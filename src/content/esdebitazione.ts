/** Esdebitazione dell'incapiente : soglia = assegno sociale annuo × 1,5 × scala ISEE (CCII art. 283 ; DPCM 159/2013 all. 1). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const N = (H: Helpers) => H.P.exemple.valeurs.componenti;
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Persone nel nucleo' : 'People in the household', it ? 'Parametro ISEE' : 'ISEE scale factor', it ? 'Soglia annua' : 'Annual threshold'],
  [1, 2, 3, 4, 5, 6].map((n) => [String(n), H.num(H.M.scalaIsee(n), 2), H.eur(H.M.sogliaIncapiente(n), 2)]),
  it ? `Assegno sociale annuo ${H.P.year}: ${H.eur(H.M.assegnoAnnuo(), 2)}, moltiplicato per ${H.num(H.P.esdebitazione.moltiplicatore, 1)}` : `Annual social allowance ${H.P.year}: ${H.eur(H.M.assegnoAnnuo(), 2)}, multiplied by ${H.num(H.P.esdebitazione.moltiplicatore, 1)}`,
  ['l', 'r', 'r']);
export default defineGuide({
  id: 'esdebitazione', group: 'debiti', order: 9, tool: 'mini', mini: 'esdebitazione',
  related: ['sovraindebitamento', 'consolidamento-debiti', 'prestiti-segnalati-crif'],
  sources: ['ccii283', 'dpcm159', 'inpsAssegno'],
  it: {
    slug: 'esdebitazione', nav: 'Esdebitazione', card: 'La soglia di reddito sotto la quale non hai nulla da offrire ai creditori.',
    title: 'Esdebitazione incapiente 2026: la soglia del tuo nucleo',
    description: 'Esdebitazione dell’incapiente: calcola la soglia di reddito del tuo nucleo dall’assegno sociale e dalla scala ISEE, e vedi se resta qualcosa ai creditori.',
    h1: 'Esdebitazione dell’incapiente: la soglia di reddito della tua famiglia',
    intro: 'L’esdebitazione dell’incapiente cancella i debiti di chi non ha nulla da offrire ai creditori. Il calcolatore ricava la soglia di reddito del tuo nucleo e mostra se la superi.',
    resume: (H) => `L’esdebitazione dell’incapiente è prevista dall’articolo 283 del Codice della crisi d’impresa e dell’insolvenza. Riguarda la persona fisica meritevole che non può offrire ai creditori alcuna utilità, né subito né in futuro. Per stabilire se c’è un’utilità, la legge parte da una soglia: l’assegno sociale annuo, ${H.eur(H.M.assegnoAnnuo(), 2)} nel ${H.P.year}, moltiplicato per ${H.num(H.P.esdebitazione.moltiplicatore, 1)} e per il parametro della scala di equivalenza ISEE del nucleo. Per la famiglia di Marco, tre persone, la soglia è ${H.eur(H.M.sogliaIncapiente(N(H)), 2)} l’anno. Gli OCC leggono di solito questa cifra come la quota che resta alla famiglia per vivere: è una prassi, non una regola scritta. Il beneficio si ottiene una sola volta. La domanda passa da un organismo di composizione della crisi, i cui compensi sono ridotti della metà. Se nei tre anni successivi arrivano utilità rilevanti, i creditori possono essere pagati in parte.`,
    faqs: (H) => [
      { q: 'Quante volte si può ottenere l’esdebitazione dell’incapiente?', a: 'Una volta sola. Chi l’ha già ottenuta non può chiederla di nuovo, anche se si ritrova senza nulla da offrire. Per questo conviene presentare la domanda con un elenco completo dei debiti e dei creditori, preparato con l’OCC. Le altre procedure del Codice della crisi, come la liquidazione controllata, hanno condizioni e limiti propri, diversi da questo.' },
      { q: 'Se dopo il decreto trovo un lavoro migliore, devo pagare i creditori?', a: `Per ${H.num(H.P.esdebitazione.sopravvenienze_anni)} anni resti sotto controllo: se arrivano utilità rilevanti, come un reddito più alto, i creditori possono essere pagati in parte. Il calcolatore non stima quella quota, perché dipende da cosa arriva e da come lo valuta il giudice.` },
      { q: 'Perché con sei persone la soglia non è il doppio di quella con tre?', a: `La scala di equivalenza ISEE tiene conto delle economie di scala di una famiglia: la casa e molte spese si dividono. Il parametro vale 1 per una persona e sale meno che in proporzione; oltre la quinta persona cresce di ${H.num(H.P.esdebitazione.scala_extra, 2)} per ciascun componente. Per questo una famiglia numerosa ha una soglia più alta ma non moltiplicata.` },
      { q: 'Le spese per andare al lavoro riducono il reddito da confrontare?', a: 'Il calcolatore permette di sottrarre le spese sostenute per produrre il reddito, come i trasporti verso il lavoro, se documentate. Il campo è facoltativo e parte da zero. Se le sottrai, conserva le ricevute: sarà l’OCC a ricostruire il reddito del nucleo e il giudice a decidere quali voci accettare. La soglia da sola non basta.' },
      { q: 'Quanto costa l’organismo di composizione della crisi in questo caso?', a: 'Per l’esdebitazione dell’incapiente i compensi dell’OCC sono ridotti della metà per legge. La cifra precisa dipende dall’organismo e dal lavoro richiesto, per cui il calcolatore non la mostra. Chiedi un preventivo scritto prima di conferire l’incarico: l’OCC prepara la relazione che accompagna la domanda al giudice.' },
    ],
    body: (H) => `
<h2>Come si calcola la soglia dell’esdebitazione dell’incapiente</h2>
<p>La formula è in ${H.src('ccii283')}: assegno sociale annuo per ${H.num(H.P.esdebitazione.moltiplicatore, 1)}, per il parametro della scala di equivalenza. L’assegno sociale ${H.P.year} è ${H.eur(H.M.assegnoMensile(), 2)} al mese per tredici mensilità (${H.src('inpsAssegno')}); i parametri vengono da ${H.src('dpcm159')}. Il calcolatore confronta la soglia con il reddito netto annuo del nucleo, meno le spese per produrlo: se resta un’eccedenza, il giudice può considerarla un’utilità da offrire ai creditori.</p>
${tab(H, true)}
<h2>Chi può chiederla e chi decide</h2>
<p>Serve una persona fisica, meritevole, che non possa offrire ai creditori alcuna utilità. Il giudice valuta anche l’assenza di frode: un reddito sotto la soglia non garantisce l’esito. La domanda si presenta tramite un OCC, che raccoglie i documenti e scrive la relazione. Se hai beni da vendere o un reddito che lascia margine, la strada è un’altra procedura: il confronto è in ${H.a('sovraindebitamento', 'sovraindebitamento')}.</p>
<h2>Dopo il decreto: i tre anni di controllo</h2>
<p>Per ${H.num(H.P.esdebitazione.sopravvenienze_anni)} anni dal decreto, le utilità rilevanti che arrivano servono a pagare in parte i creditori. Le segnalazioni nelle centrali rischi private seguono tempi propri, spiegati in ${H.a('prestiti-segnalati-crif', 'prestiti segnalati CRIF')}.</p>`,
  },
  en: {
    slug: 'debt-discharge-no-assets', nav: 'Debt discharge', card: 'The income threshold below which you have nothing to offer your creditors.',
    title: 'Debt discharge with no assets 2026: income threshold',
    description: 'Debt discharge with no assets: work out your household’s income threshold from the social allowance and the ISEE scale, and see what is left for creditors.',
    h1: 'Debt discharge with no assets: your household’s income threshold',
    intro: 'Debt discharge with no assets (esdebitazione dell’incapiente) wipes the debts of people who have nothing to offer creditors. The calculator works out your household threshold and shows whether you exceed it.',
    resume: (H) => `Debt discharge with no assets, esdebitazione dell’incapiente, is set out in article 283 of the Italian Business Crisis and Insolvency Code. It covers a deserving individual who cannot offer creditors anything of value, either now or in the future. To decide whether there is anything to offer, the law starts from a threshold: the annual social allowance (assegno sociale), ${H.eur(H.M.assegnoAnnuo(), 2)} in ${H.P.year}, multiplied by ${H.num(H.P.esdebitazione.moltiplicatore, 1)} and by the household’s ISEE equivalence scale factor. For Marco’s family of three, the threshold is ${H.eur(H.M.sogliaIncapiente(N(H)), 2)} a year. Crisis settlement bodies (OCC) usually read this figure as the amount the family keeps to live on: that is practice, not a written rule. The discharge can be granted only once. The application goes through an OCC, whose fees are halved. If significant new means arrive in the following three years, creditors can be paid in part.`,
    faqs: (H) => [
      { q: 'How many times can the no-assets discharge be granted?', a: 'Once only. Anyone who has had it cannot apply again, even if they end up with nothing to offer a second time. That is why it pays to file with a complete list of debts and creditors, prepared with the OCC. The other Crisis Code procedures, such as supervised liquidation, have conditions and limits of their own, different from these.' },
      { q: 'If I find a better job after the decree, must I pay creditors?', a: `For ${H.num(H.P.esdebitazione.sopravvenienze_anni)} years you remain under watch: if significant new means arrive, such as a higher income, creditors can be paid in part. The calculator does not estimate that share, as it depends on what arrives and how the court assesses it.` },
      { q: 'Why is the threshold for six people not double that for three?', a: `The ISEE equivalence scale reflects the economies of a shared household: housing and many costs are split. The factor is 1 for one person and rises less than proportionally; beyond the fifth person it grows by ${H.num(H.P.esdebitazione.scala_extra, 2)} for each member. So a large family has a higher threshold, but not a multiplied one.` },
      { q: 'Do my costs of getting to work reduce the income compared?', a: 'The calculator lets you deduct the costs of earning your income, such as travel to work, if documented. The field is optional and starts at zero. If you deduct them, keep the receipts: the OCC will rebuild the household’s income and the court decides which items to accept. The threshold on its own is never enough.' },
      { q: 'What does the crisis settlement body charge in this case?', a: 'For the no-assets discharge, the OCC’s fees are halved by law. The exact figure depends on the body and the work involved, so the calculator does not show it. Ask for a written quote before you appoint one: the OCC prepares the report that goes with your application to the court.' },
    ],
    body: (H) => `
<h2>How the threshold for debt discharge with no assets is worked out</h2>
<p>The formula is in ${H.src('ccii283')}: annual social allowance times ${H.num(H.P.esdebitazione.moltiplicatore, 1)}, times the equivalence scale factor. The ${H.P.year} social allowance is ${H.eur(H.M.assegnoMensile(), 2)} a month over thirteen instalments (${H.src('inpsAssegno')}); the factors come from ${H.src('dpcm159')}. The calculator compares the threshold with the household’s net annual income, less the costs of earning it: if a surplus remains, the court may treat it as something to offer creditors.</p>
${tab(H, false)}
<h2>Who can apply and who decides</h2>
<p>You must be an individual, deserving, with nothing of value to offer creditors. The court also checks there was no fraud: income below the threshold does not guarantee the outcome. The application is filed through an OCC, which gathers the documents and writes the report. If you have assets to sell or income that leaves a margin, another procedure fits: compare them in ${H.a('sovraindebitamento', 'over-indebtedness procedures')}.</p>
<h2>After the decree: three years under watch</h2>
<p>For ${H.num(H.P.esdebitazione.sopravvenienze_anni)} years from the decree, significant new means that come in go partly to creditors. Entries in private credit bureaus follow their own timetable, explained in ${H.a('prestiti-segnalati-crif', 'credit bureau records')}.</p>`,
  },
});
