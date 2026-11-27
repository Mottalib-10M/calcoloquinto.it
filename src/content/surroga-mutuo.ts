/** Surroga del mutuo : rata e risparmio portando il mutuo in un'altra banca (TUB art. 120-quater). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const V = (H: Helpers) => H.P.exemple.valeurs;
const C = (H: Helpers, nuovo: number) => H.M.confrontoMutuo(V(H).mutuo_residuo, V(H).mutuo_anni, V(H).mutuo_tasso, V(H).mutuo_anni, nuovo);
const NV = (H: Helpers) => V(H).mutuo_tasso_nuovo;
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Nuovo tasso' : 'New rate', it ? 'Nuova rata' : 'New payment', it ? 'Differenza al mese' : 'Difference per month', it ? 'Differenza totale' : 'Total difference'],
  [0.6, 0.3, 0, -0.3].map((d) => Math.round((V(H).mutuo_tasso_nuovo + d) * 10) / 10).map((t) => { const c = C(H, t); return [H.pct(t / 100, 2), H.eur(c.rataNuova, 2), H.eur(c.risparmioMese, 2), H.eur(c.risparmioTotale)]; }),
  it ? `Marco: ${H.eur(V(H).mutuo_residuo)} da restituire in ${V(H).mutuo_anni} anni, oggi al ${H.pct(V(H).mutuo_tasso / 100, 1)}` : `Marco: ${H.eur(V(H).mutuo_residuo)} left over ${V(H).mutuo_anni} years, now at ${H.pct(V(H).mutuo_tasso / 100, 1)}`, ['l', 'r', 'r', 'r']);
export default defineGuide({
  id: 'surroga-mutuo', group: 'mutuo', order: 20, tool: 'mini', mini: 'surroga',
  related: ['rinegoziazione-mutuo', 'tassi-di-usura', 'consolidamento-debiti'],
  sources: ['tub120q', 'mefCorrente'],
  it: {
    slug: 'surroga-mutuo', nav: 'Surroga del mutuo', card: 'Come cambiano la rata e gli interessi spostando il mutuo in un’altra banca.',
    title: 'Surroga mutuo 2026: come cambia la rata cambiando banca',
    description: 'Surroga del mutuo: inserisci debito residuo, anni che mancano, tasso attuale e tasso della nuova banca e vedi la nuova rata e la differenza al mese e in tutto.',
    h1: 'Surroga del mutuo: come cambia la rata portandolo in un’altra banca',
    intro: 'Con la surroga del mutuo sposti il debito residuo in un’altra banca, senza penali né spese di surroga. Il calcolo mostra la nuova rata e la differenza sugli interessi.',
    resume: (H) => `La surroga, detta anche portabilità del mutuo, permette di trasferire il mutuo a una nuova banca, che subentra nell’ipoteca e nelle altre garanzie. La regola sta nell’articolo 120-quater del Testo unico bancario: il cliente non paga penali né altri oneri, né spese per il nuovo finanziamento, l’istruttoria, gli accertamenti catastali e le formalità della surroga, e la vecchia banca non può impedirla. Le condizioni, tasso e durata compresi, sono quelle che concordi con la nuova banca; il calcolatore tiene la stessa durata per mostrare l’effetto del solo tasso. <!--ex-->Per Marco, che deve ancora ${H.eur(V(H).mutuo_residuo)} in ${V(H).mutuo_anni} anni al ${H.pct(V(H).mutuo_tasso / 100, 1)}, passare a un tasso del ${H.pct(NV(H) / 100, 1)} porta la rata a ${H.eur(C(H, NV(H)).rataNuova, 2)}: ${H.eur(C(H, NV(H)).risparmioMese, 2)} in meno al mese e circa ${H.eur(C(H, NV(H)).risparmioTotale)} di interessi in meno fino alla fine.<!--/ex--> Il calcolo usa il tasso d’interesse annuo (TAN, senza spese) e rate costanti.`,
    faqs: (H) => [
      { q: 'Quanto tempo ci vuole per completare la surroga del mutuo?', a: `La legge fissa ${H.num(H.P.surroga.giorni_lavorativi)} giorni lavorativi dal giorno in cui chiedi alla nuova banca di farsi comunicare dalla vecchia l’importo esatto del tuo debito residuo. Se il passaggio non si chiude in tempo per cause dovute alla banca di partenza, questa deve risarcirti ${H.pct(H.P.surroga.penale_mese, 0)} del valore del finanziamento per ogni mese o frazione di mese di ritardo.` },
      { q: 'Con la surroga posso cambiare anche la durata o l’importo?', a: 'La legge dice che il contratto passa alla nuova banca alle condizioni che concordi con lei: tasso e durata possono quindi cambiare. La nuova banca chiede alla vecchia l’importo esatto del debito residuo, che è la somma trasferita. Il calcolatore tiene la stessa durata per isolare l’effetto del tasso; per vedere una durata diversa usa il calcolo della rinegoziazione.' },
      { q: 'La vecchia banca può farmi una controfferta?', a: 'Sì. Quando intendi chiedere la surroga, la legge lascia a te e alla tua banca la possibilità di concordare una variazione delle condizioni del contratto in corso, senza spese e con una semplice scrittura privata. Sei libero di accettare o di proseguire con la nuova banca. Per leggere le due proposte allo stesso modo, guarda rata e interessi sullo stesso numero di anni.' },
      { q: 'Che cosa cambia con la surroga a pochi anni dalla fine?', a: 'La differenza dipende dagli interessi che restano da pagare, e negli ultimi anni di un mutuo a rate costanti la rata è fatta soprattutto di capitale. Con pochi anni e un residuo basso, anche un tasso molto più basso sposta poco il totale. Il calcolatore lo mostra subito: prova con il tuo residuo e gli anni che mancano.' },
    ],
    body: (H) => `
<h2>Come si calcola la differenza con la surroga del mutuo</h2>
<p>Il calcolatore ricostruisce la rata di oggi dal debito residuo, dagli anni che mancano e dal tasso attuale, poi calcola la rata con il tasso della nuova banca sulla stessa durata. La differenza fra le due rate, moltiplicata per il numero di rate, dà la differenza sugli interessi. La riga dei costi addebitati dalle banche è zero, perché ${H.src('tub120q')} esclude penali, oneri e spese per le formalità della surroga. La regola vale per i finanziamenti di banche e intermediari a persone fisiche e micro-imprese, non per il leasing.</p>
${tab(H, true)}
<h2>I passaggi previsti dalla legge</h2>
<p>Chiedi alla nuova banca di acquisire dalla tua banca l’importo esatto del debito residuo: da quel giorno corrono i ${H.num(H.P.surroga.giorni_lavorativi)} giorni lavorativi. La nuova banca subentra nelle garanzie del mutuo, ipoteca compresa. L’annotazione della surroga nei registri immobiliari può essere chiesta senza formalità, con una copia autentica dell’atto. La legge non obbliga la nuova banca ad accettare la tua richiesta: decide lei se farti un’offerta. Surroga e rinegoziazione non fanno perdere i benefici fiscali.</p>
<h2>Tasso fisso o variabile</h2>
<p>Il calcolo usa il tasso che inserisci per tutta la durata. Con un tasso variabile la rata seguirà l’indice di riferimento, quindi il risultato è una stima. Le soglie di usura dei mutui ipotecari per ogni trimestre sono nella pagina dei ${H.a('tassi-di-usura', 'tassi di usura')}. L’effetto di una durata più lunga è nel calcolo della ${H.a('rinegoziazione-mutuo', 'rinegoziazione del mutuo')}.</p>`,
  },
  en: {
    slug: 'mortgage-portability', nav: 'Mortgage switch', card: 'How your payment and interest change if you move your mortgage to another lender.',
    title: 'Mortgage portability Italy 2026: how your payment changes',
    description: 'Mortgage portability (surroga) in Italy: enter balance, years left, your rate and the new lender’s rate to see the new payment and the monthly and total change.',
    h1: 'Mortgage portability: how your payment changes with another lender',
    intro: 'With mortgage portability (surroga) you move the balance to another lender, with no penalty or switching fee. The calculator shows the new payment and the difference in interest.',
    resume: (H) => `Mortgage portability, called surroga in Italian, lets you transfer your mortgage to a new lender, which takes over the mortgage charge and the other guarantees. The rule is article 120-quater of the Consolidated Banking Act: the borrower pays no penalty or other charge, and no fee for the new loan, its assessment, the land-registry checks or the formalities of the switch, and the old lender cannot block it. The terms, rate and term included, are those you agree with the new lender; the calculator keeps the same term to show the effect of the rate alone. <!--ex-->For Marco, who still owes ${H.eur(V(H).mutuo_residuo)} over ${V(H).mutuo_anni} years at ${H.pct(V(H).mutuo_tasso / 100, 1)}, moving to a rate of ${H.pct(NV(H) / 100, 1)} brings the payment to ${H.eur(C(H, NV(H)).rataNuova, 2)}: ${H.eur(C(H, NV(H)).risparmioMese, 2)} less a month and about ${H.eur(C(H, NV(H)).risparmioTotale)} less interest to the end.<!--/ex--> The calculation uses the yearly interest rate (TAN, without charges) and constant payments.`,
    faqs: (H) => [
      { q: 'How long does a mortgage switch take in Italy?', a: `The law sets ${H.num(H.P.surroga.giorni_lavorativi)} working days from the day you ask the new lender to obtain the exact outstanding balance from the old one. If the switch is not completed in time for reasons due to the old lender, it must pay you ${H.pct(H.P.surroga.penale_mese, 0)} of the value of the loan for each month or part month of delay.` },
      { q: 'Can I change the term or borrow more when I switch?', a: 'The law says the contract moves to the new lender on the terms you agree with it, so the rate and the term can change. The new lender asks the old one for the exact outstanding balance, which is the sum transferred. The calculator keeps the same term to isolate the effect of the rate; to see a different term, use the renegotiation calculator.' },
      { q: 'Can my current lender make a counter-offer?', a: 'Yes. When you intend to switch, the law leaves you and your lender free to agree a change to the terms of the current contract, at no cost and by a simple private written agreement. You are free to accept or to go ahead with the new lender. To read both proposals the same way, look at payment and interest over the same number of years.' },
      { q: 'What does a switch change with only a few years left?', a: 'The difference depends on the interest still to pay, and in the last years of a constant-payment mortgage each payment is mostly capital. With a few years and a small balance, even a much lower rate moves the total only a little. The calculator shows it at once: try your own balance and the years you have left.' },
    ],
    body: (H) => `
<h2>How the mortgage portability difference is worked out</h2>
<p>The calculator rebuilds today’s payment from the balance, the years left and your current rate, then works out the payment at the new lender’s rate over the same term. The difference between the two, multiplied by the number of payments, gives the difference in interest. The line for costs charged by the lenders is nil, because ${H.src('tub120q')} rules out penalties, charges and fees for the formalities of a switch. The rule covers loans from banks and financial intermediaries to individuals and micro-enterprises, not leasing.</p>
${tab(H, false)}
<h2>The steps set out in the law</h2>
<p>Ask the new lender to obtain the exact outstanding balance from your current lender: the ${H.num(H.P.surroga.giorni_lavorativi)} working days run from that day. The new lender takes over the guarantees for the mortgage, including the charge on the property. The switch can be noted in the land registers without formalities, on a certified copy of the deed. The law does not oblige the new lender to accept your request: it decides whether to make you an offer. Neither switching nor renegotiating loses you any tax benefits.</p>
<h2>Fixed or variable rate</h2>
<p>The calculation applies the rate you enter for the whole term. With a variable rate the payment will follow the reference index, so the result is an estimate. The usury caps for mortgage loans in each quarter are on the page on ${H.a('tassi-di-usura', 'usury rate caps')}. The effect of a longer term is in the calculator for ${H.a('rinegoziazione-mutuo', 'mortgage renegotiation')}.</p>`,
  },
});
