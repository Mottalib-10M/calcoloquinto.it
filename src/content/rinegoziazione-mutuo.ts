/** Rinegoziazione del mutuo : allungare la durata o cambiare tasso con la propria banca (TUB art. 120-quater c. 5). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const V = (H: Helpers) => H.P.exemple.valeurs;
const C = (H: Helpers, anni: number) => H.M.confrontoMutuo(V(H).mutuo_residuo, V(H).mutuo_anni, V(H).mutuo_tasso, anni, V(H).mutuo_tasso);
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Anni residui' : 'Years left', it ? 'Rata' : 'Payment', it ? 'Interessi da pagare' : 'Interest to pay', it ? 'Interessi in più' : 'Extra interest'],
  [V(H).mutuo_anni, 22, 25, 30].map((a) => { const c = C(H, a); return [H.num(a), H.eur(c.rataNuova, 2), H.eur(c.interessiNuovi), H.eur(c.interessiNuovi - c.interessiOra)]; }),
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
    resume: (H) => `Rinegoziare il mutuo significa cambiare con la propria banca le condizioni del contratto in corso, senza passare a un altro istituto: si può allungare la durata residua, passare da tasso variabile a fisso o ottenere uno sconto sul tasso. A differenza della surroga, la banca non è obbligata ad accettare e la modifica si fa con una semplice scrittura, di solito senza notaio. Allungare la durata abbassa la rata, ma fa pagare interessi per più anni. Per Marco, che deve ancora ${H.eur(V(H).mutuo_residuo)} in ${V(H).mutuo_anni} anni al ${H.pct(V(H).mutuo_tasso / 100, 1)}, passare a venticinque anni allo stesso tasso porta la rata da ${H.eur(C(H, 25).rataOra, 2)} a ${H.eur(C(H, 25).rataNuova, 2)}, ma aggiunge circa ${H.eur(C(H, 25).interessiNuovi - C(H, 25).interessiOra)} di interessi. Il calcolatore mette i due effetti uno accanto all’altro, così la scelta si fa sui numeri.`,
    faqs: (H) => [
      { q: 'La banca può rifiutare la rinegoziazione del mutuo?', a: 'Sì. La rinegoziazione è un accordo: la banca valuta la tua situazione e può dire di no o proporre condizioni diverse. Ha però un interesse a trattenerti, perché se chiedi la surroga a un’altra banca perde il cliente. La legge le permette di fare una controproposta proprio quando riceve una richiesta di surroga.' },
      { q: 'Rinegoziare costa qualcosa?', a: 'La legge esclude penali e spese per la surroga, non per la rinegoziazione: qui dipende dal contratto e dall’accordo: molte banche la fanno senza costi, altre chiedono spese di istruttoria. Chiedi un prospetto scritto con il nuovo piano di ammortamento e il TAEG prima di firmare.' },
      { q: 'Allungare il mutuo è utile se ho anche altri debiti?', a: 'Una rata più bassa libera spazio nel bilancio mensile e può evitare ritardi su altri pagamenti. Il prezzo sono più anni di interessi. Se le difficoltà sono serie e coinvolgono più creditori, guarda anche il consolidamento dei debiti o, quando non si riesce più a pagare, le procedure di sovraindebitamento.' },
      { q: 'Posso passare da tasso variabile a tasso fisso rinegoziando?', a: 'Sì, è uno dei motivi più frequenti. Nel calcolatore metti come nuovo tasso il fisso proposto dalla banca e lascia la durata invariata: vedrai subito la rata fissa e la differenza di interessi rispetto al tasso attuale. Ricorda che con il variabile il confronto è una stima, perché il tasso futuro non è noto.' },
    ],
    body: (H) => `
<h2>Come si calcola la rinegoziazione del mutuo</h2>
<p>Il calcolatore ricostruisce la rata attuale dal residuo, dagli anni che mancano e dal tasso, con un piano alla francese. Poi calcola la rata con la nuova durata e il nuovo tasso. Gli interessi sono la somma delle rate meno il debito residuo, prima e dopo: la differenza è il prezzo di una rata più leggera. La tabella mostra l’effetto della sola durata, a tasso invariato.</p>
${tab(H, true)}
<h2>Rinegoziazione o surroga</h2>
<p>La rinegoziazione resta nella tua banca e non sposta l’ipoteca; la surroga porta il mutuo in un’altra banca senza costi per te. ${H.src('tub120q')} lega le due strade: quando chiedi la surroga, la tua banca può proporti condizioni nuove prima di perderti. Per confrontare una proposta della tua banca con quella di un’altra, usa il calcolo della ${H.a('surroga-mutuo', 'surroga del mutuo')} con la stessa durata.</p>
<h2>Prima di firmare</h2>
<p>Chiedi il nuovo piano di ammortamento, il TAEG e la data da cui parte la nuova rata. Controlla che la polizza sull’immobile e quelle eventualmente collegate al mutuo restino valide per la nuova durata. Se la rata resta comunque troppo alta rispetto al reddito, la pagina sul ${H.a('sovraindebitamento', 'sovraindebitamento')} spiega quali procedure esistono.</p>`,
  },
  en: {
    slug: 'mortgage-renegotiation', nav: 'Renegotiation', card: 'How far the payment falls if you extend your mortgage, and how much more interest you pay.',
    title: 'Mortgage renegotiation Italy 2026: lower payment, real cost',
    description: 'Mortgage renegotiation in Italy: enter balance, years left, rate, new term and new rate to see how far the payment falls and how much more interest you pay.',
    h1: 'Mortgage renegotiation: the payment falls, does the interest rise?',
    intro: 'Mortgage renegotiation is agreed with your own lender: you extend the term, change the rate, or both. The calculator shows the new payment and the change in interest to the end.',
    resume: (H) => `Renegotiating a mortgage means changing the terms of your current contract with your own lender rather than moving to another one: you can extend the remaining term, switch from a variable to a fixed rate, or get a lower rate. Unlike portability, the lender does not have to agree, and the change is usually made by a simple written agreement, often without a notary. Extending the term lowers the payment but means paying interest for more years. For Marco, who still owes ${H.eur(V(H).mutuo_residuo)} over ${V(H).mutuo_anni} years at ${H.pct(V(H).mutuo_tasso / 100, 1)}, moving to twenty-five years at the same rate takes the payment from ${H.eur(C(H, 25).rataOra, 2)} to ${H.eur(C(H, 25).rataNuova, 2)}, but adds about ${H.eur(C(H, 25).interessiNuovi - C(H, 25).interessiOra)} of interest. The calculator puts both effects side by side, so the choice rests on the figures.`,
    faqs: (H) => [
      { q: 'Can the lender refuse to renegotiate my mortgage?', a: 'Yes. Renegotiation is an agreement: the lender assesses your situation and may refuse or offer different terms. It does have a reason to keep you, because if you ask another lender for portability it loses the customer. The law lets it make a counter-offer precisely when it receives a portability request.' },
      { q: 'Does renegotiating cost anything?', a: 'Italian law rules out penalties and fees for portability, not for renegotiation: here it depends on the contract and the agreement: many lenders charge nothing, others ask for an arrangement fee. Ask for a written statement with the new repayment schedule and the APR before signing.' },
      { q: 'Does extending the mortgage help if I have other debts too?', a: 'A lower payment frees room in the monthly budget and can prevent arrears on other bills. The price is more years of interest. If the difficulties are serious and involve several creditors, also look at debt consolidation or, when you can no longer pay, the over-indebtedness procedures.' },
      { q: 'Can I switch from a variable to a fixed rate by renegotiating?', a: 'Yes, it is one of the most common reasons. In the calculator, enter the fixed rate offered as the new rate and leave the term unchanged: you will see the fixed payment and the change in interest against the current rate. With a variable rate the comparison is an estimate, because the future rate is unknown.' },
    ],
    body: (H) => `
<h2>How mortgage renegotiation is calculated</h2>
<p>The calculator rebuilds today’s payment from the balance, the years left and the rate, using a French-style schedule. It then works out the payment with the new term and new rate. Interest is the sum of the payments minus the balance, before and after: the difference is the price of a lighter payment. The table shows the effect of the term alone, at an unchanged rate.</p>
${tab(H, false)}
<h2>Renegotiation or portability</h2>
<p>Renegotiation stays with your lender and does not move the mortgage charge; portability (surroga) moves the mortgage to another lender at no cost to you. ${H.src('tub120q')} links the two: when you ask to switch, your lender may offer new terms before losing you. To compare your lender’s proposal with another one, use the ${H.a('surroga-mutuo', 'mortgage portability')} calculator with the same term.</p>
<h2>Before you sign</h2>
<p>Ask for the new repayment schedule, the APR and the date the new payment starts. Check that the buildings insurance and any policy linked to the mortgage stay valid for the new term. If the payment is still too high for your income, the page on ${H.a('sovraindebitamento', 'over-indebtedness')} explains which procedures exist.</p>`,
  },
});
