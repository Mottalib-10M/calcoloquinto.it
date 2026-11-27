/** Rinegoziazione del mutuo : allungare la durata o cambiare tasso con la propria banca (TUB art. 120-quater c. 5). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const V = (H: Helpers) => H.P.exemple.valeurs;
const C = (H: Helpers, anni: number) => H.M.confrontoMutuo(V(H).mutuo_residuo, V(H).mutuo_anni, V(H).mutuo_tasso, anni, V(H).mutuo_tasso);
const AN = (H: Helpers) => V(H).mutuo_anni_nuovi;
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Anni residui' : 'Years left', it ? 'Rata' : 'Payment', it ? 'Interessi da pagare' : 'Interest to pay', it ? 'Interessi in più' : 'Extra interest'],
  [0, 4, 7, 12].map((d) => V(H).mutuo_anni + d).map((a) => { const c = C(H, a); return [H.num(a), H.eur(c.rataNuova, 2), H.eur(c.interessiNuovi), H.eur(c.interessiNuovi - c.interessiOra)]; }),
  it ? `Marco: ${H.eur(V(H).mutuo_residuo)} di debito residuo, stesso tasso del ${H.pct(V(H).mutuo_tasso / 100, 1)}` : `Marco: ${H.eur(V(H).mutuo_residuo)} balance, same rate of ${H.pct(V(H).mutuo_tasso / 100, 1)}`, ['l', 'r', 'r', 'r']);
export default defineGuide({
  id: 'rinegoziazione-mutuo', group: 'mutuo', order: 21, tool: 'mini', mini: 'rinegoziazione',
  related: ['surroga-mutuo', 'consolidamento-debiti', 'sovraindebitamento'],
  sources: ['tub120q'],
  it: {
    slug: 'rinegoziazione-mutuo', nav: 'Rinegoziazione', card: 'Quanto scende la rata allungando il mutuo e quanti interessi paghi in più.',
    title: 'Rinegoziazione mutuo 2026: rata più bassa, quanto costa',
    description: 'Rinegoziazione del mutuo: inserisci residuo, anni, tasso, nuova durata e nuovo tasso e vedi di quanto scende la rata e quanti interessi in più paghi in tutto.',
    h1: 'Rinegoziazione del mutuo: la rata scende, gli interessi salgono?',
    intro: 'La rinegoziazione del mutuo si fa con la tua banca: allunghi la durata, cambi il tasso o entrambi. Il calcolo mostra la nuova rata e la differenza di interessi fino alla fine.',
    resume: (H) => `Rinegoziare il mutuo significa cambiare con la propria banca le condizioni del contratto in corso, senza passare a un altro istituto: si può allungare la durata residua, passare da tasso variabile a fisso o ottenere uno sconto sul tasso. È un accordo: serve il consenso della banca. Quando il cliente intende chiedere la surroga, la legge prevede che la variazione si possa concordare senza spese, con una scrittura privata anche non autenticata. Allungare la durata abbassa la rata, ma fa pagare interessi per più anni. <!--ex-->Per Marco, che deve ancora ${H.eur(V(H).mutuo_residuo)} in ${V(H).mutuo_anni} anni al ${H.pct(V(H).mutuo_tasso / 100, 1)}, passare a ${H.num(AN(H))} anni allo stesso tasso porta la rata da ${H.eur(C(H, AN(H)).rataOra, 2)} a ${H.eur(C(H, AN(H)).rataNuova, 2)}, ma aggiunge circa ${H.eur(C(H, AN(H)).interessiNuovi - C(H, AN(H)).interessiOra)} di interessi.<!--/ex--> Il calcolatore mette i due effetti uno accanto all’altro, così i due effetti si leggono insieme.`,
    faqs: (H) => [
      { q: 'La banca può rifiutare la rinegoziazione del mutuo?', a: 'La rinegoziazione è un accordo: la legge non obbliga la banca ad accettarla, e la banca può proporre condizioni diverse da quelle che chiedi. L’articolo sulla surroga lascia espressamente a te e alla banca la possibilità di concordare una variazione del contratto in corso quando intendi spostare il mutuo. Se l’accordo non arriva, resta la surroga verso un’altra banca.' },
      { q: 'Rinegoziare costa qualcosa?', a: 'Se rinegozi quando intendi chiedere la surroga, la legge prevede una variazione senza spese, con una scrittura privata anche non autenticata. Fuori da questo caso l’articolo non dice nulla sui costi: dipendono dal contratto e dall’accordo con la banca. Per saperlo con certezza, guarda il prospetto scritto con il nuovo piano dei pagamenti e il costo annuo complessivo (TAEG).' },
      { q: 'Allungare il mutuo è utile se ho anche altri debiti?', a: 'Una rata più bassa libera spazio nel bilancio mensile e può evitare ritardi su altri pagamenti. Il prezzo sono più anni di interessi. Il calcolatore mostra entrambi i numeri. Chi ha più creditori trova il conto di una rata unica nella pagina sul consolidamento dei debiti e, quando non si riesce più a pagare, le procedure nella pagina sul sovraindebitamento.' },
      { q: 'Posso passare da tasso variabile a tasso fisso rinegoziando?', a: 'Sì, se la banca è d’accordo. Nel calcolatore metti come nuovo tasso il fisso proposto dalla banca e lascia la durata invariata: vedrai subito la rata fissa e la differenza di interessi rispetto al tasso attuale. Ricorda che con il variabile il confronto è una stima, perché il tasso futuro non è noto.' },
    ],
    body: (H) => `
<h2>Come si calcola la rinegoziazione del mutuo</h2>
<p>Il calcolatore ricostruisce la rata attuale dal residuo, dagli anni che mancano e dal tasso, a rate costanti. Poi calcola la rata con la nuova durata e il nuovo tasso. Gli interessi sono la somma delle rate meno il debito residuo, prima e dopo: la differenza è ciò che costa in più una rata più leggera. La tabella mostra l’effetto della sola durata, a tasso invariato.</p>
${tab(H, true)}
<h2>Rinegoziazione o surroga</h2>
<p>La rinegoziazione resta nella tua banca e non sposta l’ipoteca; la surroga porta il mutuo in un’altra banca, senza penali né spese di surroga. ${H.src('tub120q')} lega le due strade: quando intendi chiedere la surroga, tu e la tua banca potete concordare senza spese una variazione del contratto. Per confrontare una proposta della tua banca con quella di un’altra, usa il calcolo della ${H.a('surroga-mutuo', 'surroga del mutuo')} con la stessa durata.</p>
<h2>Prima di firmare</h2>
<p>Tre dati permettono di leggere una proposta: il nuovo piano dei pagamenti, il costo annuo complessivo (TAEG) e la data da cui parte la nuova rata. Se la rata resta comunque troppo alta rispetto al reddito, la pagina sul ${H.a('sovraindebitamento', 'sovraindebitamento')} spiega quali procedure esistono.</p>`,
  },
  en: {
    slug: 'mortgage-renegotiation', nav: 'Renegotiation', card: 'How far the payment falls if you extend your mortgage, and how much more interest you pay.',
    title: 'Mortgage renegotiation Italy 2026: lower payment, real cost',
    description: 'Mortgage renegotiation in Italy: enter balance, years left, rate, new term and new rate to see how far the payment falls and how much more interest you pay.',
    h1: 'Mortgage renegotiation: the payment falls, does the interest rise?',
    intro: 'Mortgage renegotiation is agreed with your own lender: you extend the term, change the rate, or both. The calculator shows the new payment and the change in interest to the end.',
    resume: (H) => `Renegotiating a mortgage means changing the terms of your current contract with your own lender rather than moving to another one: you can extend the remaining term, switch from a variable to a fixed rate, or get a lower rate. It is an agreement: the lender has to consent. When the borrower intends to switch lender, the law provides that the change can be agreed at no cost, by a private written agreement that need not be notarised. Extending the term lowers the payment but means paying interest for more years. <!--ex-->For Marco, who still owes ${H.eur(V(H).mutuo_residuo)} over ${V(H).mutuo_anni} years at ${H.pct(V(H).mutuo_tasso / 100, 1)}, moving to ${H.num(AN(H))} years at the same rate takes the payment from ${H.eur(C(H, AN(H)).rataOra, 2)} to ${H.eur(C(H, AN(H)).rataNuova, 2)}, but adds about ${H.eur(C(H, AN(H)).interessiNuovi - C(H, AN(H)).interessiOra)} of interest.<!--/ex--> The calculator puts both effects side by side, so both effects can be read together.`,
    faqs: (H) => [
      { q: 'Can the lender refuse to renegotiate my mortgage?', a: 'Renegotiation is an agreement: the law does not oblige the lender to accept, and it may offer terms different from those you ask for. The article on portability expressly leaves you and the lender free to agree a change to the current contract when you intend to move the mortgage. If no agreement is reached, portability to another lender remains open.' },
      { q: 'Does renegotiating cost anything?', a: 'If you renegotiate when you intend to switch lender, the law provides for a change at no cost, by a private written agreement that need not be notarised. Outside that case the article says nothing about costs: they depend on the contract and on the agreement with the lender. To know for sure, look at the written statement with the new payment schedule and the overall yearly cost (APR).' },
      { q: 'Does extending the mortgage help if I have other debts too?', a: 'A lower payment frees room in the monthly budget and can prevent arrears on other bills. The price is more years of interest. The calculator shows both figures. People with several creditors will find the sums for a single payment on the debt consolidation page and, when paying is no longer possible, the procedures on the over-indebtedness page.' },
      { q: 'Can I switch from a variable to a fixed rate by renegotiating?', a: 'Yes, if the lender agrees. In the calculator, enter the fixed rate offered as the new rate and leave the term unchanged: you will see the fixed payment and the change in interest against the current rate. With a variable rate the comparison is an estimate, because the future rate is unknown.' },
    ],
    body: (H) => `
<h2>How mortgage renegotiation is calculated</h2>
<p>The calculator rebuilds today’s payment from the balance, the years left and the rate, with constant payments. It then works out the payment with the new term and new rate. Interest is the sum of the payments minus the balance, before and after: the difference is what a lighter payment costs in addition. The table shows the effect of the term alone, at an unchanged rate.</p>
${tab(H, false)}
<h2>Renegotiation or portability</h2>
<p>Renegotiation stays with your lender and does not move the mortgage charge; portability (surroga) moves the mortgage to another lender, with no penalty or switching fee. ${H.src('tub120q')} links the two: when you intend to switch, you and your lender can agree a change to the contract at no cost. To compare your lender’s proposal with another one, use the ${H.a('surroga-mutuo', 'mortgage portability')} calculator with the same term.</p>
<h2>Before you sign</h2>
<p>Three items let you read a proposal: the new payment schedule, the overall yearly cost (APR) and the date the new payment starts. If the payment is still too high for your income, the page on ${H.a('sovraindebitamento', 'over-indebtedness')} explains which procedures exist.</p>`,
  },
});
