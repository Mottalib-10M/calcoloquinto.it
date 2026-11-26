/** Surroga del mutuo : rata e risparmio portando il mutuo in un'altra banca (TUB art. 120-quater). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const V = (H: Helpers) => H.P.exemple.valeurs;
const C = (H: Helpers, nuovo: number) => H.M.confrontoMutuo(V(H).mutuo_residuo, V(H).mutuo_anni, V(H).mutuo_tasso, V(H).mutuo_anni, nuovo);
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Nuovo tasso' : 'New rate', it ? 'Nuova rata' : 'New payment', it ? 'Risparmio al mese' : 'Saving per month', it ? 'Risparmio totale' : 'Total saving'],
  [3.8, 3.5, 3.2, 2.9].map((t) => { const c = C(H, t); return [H.pct(t / 100, 2), H.eur(c.rataNuova, 2), H.eur(c.risparmioMese, 2), H.eur(c.risparmioTotale)]; }),
  it ? `Marco: ${H.eur(V(H).mutuo_residuo)} da restituire in ${V(H).mutuo_anni} anni, oggi al ${H.pct(V(H).mutuo_tasso / 100, 1)}` : `Marco: ${H.eur(V(H).mutuo_residuo)} left over ${V(H).mutuo_anni} years, now at ${H.pct(V(H).mutuo_tasso / 100, 1)}`, ['l', 'r', 'r', 'r']);
export default defineGuide({
  id: 'surroga-mutuo', group: 'mutuo', order: 20, tool: 'mini', mini: 'surroga',
  related: ['rinegoziazione-mutuo', 'tassi-di-usura', 'consolidamento-debiti'],
  sources: ['tub120q', 'mef2026q4'],
  it: {
    slug: 'surroga-mutuo', nav: 'Surroga del mutuo', card: 'Quanto scende la rata e quanto risparmi spostando il mutuo in un’altra banca.',
    title: 'Surroga mutuo 2026: quanto risparmi cambiando banca',
    description: 'Surroga del mutuo: inserisci debito residuo, anni che mancano, tasso attuale e tasso della nuova banca e vedi la nuova rata e il risparmio al mese e in tutto.',
    h1: 'Surroga del mutuo: quanto risparmi portandolo in un’altra banca',
    intro: 'Con la surroga del mutuo sposti il debito residuo in un’altra banca che ti fa un tasso migliore, senza pagare nulla. Il calcolo mostra la nuova rata e il risparmio.',
    resume: (H) => `La surroga, detta anche portabilità del mutuo, permette di trasferire il debito residuo a una nuova banca che offre condizioni migliori, mantenendo l’ipoteca già iscritta. La regola sta nell’articolo 120-quater del Testo unico bancario: il cliente non paga penali, spese di istruttoria, notaio o imposte, e la vecchia banca non può opporsi. La durata resta quella che manca; cambia il tasso. Per Marco, che deve ancora ${H.eur(V(H).mutuo_residuo)} in ${V(H).mutuo_anni} anni al ${H.pct(V(H).mutuo_tasso / 100, 1)}, passare a un tasso del tre virgola due per cento fa scendere la rata a ${H.eur(C(H, 3.2).rataNuova, 2)}, con un risparmio di ${H.eur(C(H, 3.2).risparmioMese, 2)} al mese e di circa ${H.eur(C(H, 3.2).risparmioTotale)} di interessi fino alla fine. Il calcolo usa il tasso nominale annuo e un piano di ammortamento alla francese, quello dei mutui italiani più comuni.`,
    faqs: (H) => [
      { q: 'Quanto tempo ci vuole per completare la surroga del mutuo?', a: `La legge fissa ${H.num(H.P.surroga.giorni_lavorativi)} giorni lavorativi dalla richiesta della nuova banca alla vecchia. Se il passaggio non si chiude in tempo per colpa della banca di partenza, questa deve risarcirti l’uno per cento del valore del finanziamento per ogni mese o frazione di mese di ritardo. Il risarcimento è dovuto senza che tu debba provare un danno.` },
      { q: 'Con la surroga posso cambiare anche la durata o l’importo?', a: 'La surroga trasferisce il debito residuo così com’è: non serve a farsi dare altro denaro. Molte banche accettano di cambiare anche la durata nello stesso atto, ma l’importo resta il residuo. Se ti serve liquidità in più, non è più una surroga ma un nuovo mutuo, con costi e imposte a tuo carico.' },
      { q: 'La vecchia banca può farmi una controfferta?', a: 'Sì. Quando riceve la richiesta di surroga, la tua banca può proporti di rinegoziare il mutuo alle stesse condizioni o a condizioni vicine. Sei libero di accettare o di proseguire con la nuova banca. Confronta le due offerte sul TAEG e sulla rata, con lo stesso numero di anni residui, prima di decidere.' },
      { q: 'La surroga conviene anche a pochi anni dalla fine?', a: 'Il risparmio dipende dagli interessi che restano da pagare, e negli ultimi anni di un mutuo alla francese la rata è fatta soprattutto di capitale. Con pochi anni e un residuo basso, anche un tasso molto più basso porta un risparmio modesto. Il calcolatore lo mostra subito: prova con il tuo residuo e gli anni che mancano.' },
    ],
    body: (H) => `
<h2>Come si calcola il risparmio della surroga del mutuo</h2>
<p>Il calcolatore ricostruisce la rata di oggi dal debito residuo, dagli anni che mancano e dal tasso attuale, poi calcola la rata con il tasso della nuova banca sulla stessa durata. La differenza fra le due rate è il risparmio al mese; moltiplicata per il numero di rate dà il risparmio sugli interessi. Il costo per te è zero, perché ${H.src('tub120q')} vieta di addebitare al cliente penali e spese della surroga.</p>
${tab(H, true)}
<h2>I passaggi, in pratica</h2>
<p>Chiedi alla nuova banca un’offerta di surroga e il prospetto informativo; servono l’ultimo piano di ammortamento e il conteggio del debito residuo, che la tua banca rilascia su richiesta. La nuova banca valuta l’immobile e il tuo reddito come per un mutuo nuovo: può rifiutare. Accettata la pratica, è lei a chiedere alla vecchia banca il conteggio e a pagarlo; il notaio annota il passaggio dell’ipoteca, senza costi per te.</p>
<h2>Tasso fisso o variabile</h2>
<p>Il calcolo usa il tasso che inserisci per tutta la durata. Con un tasso variabile la rata seguirà l’indice di riferimento, quindi il risparmio è una stima. Se la nuova offerta è a tasso fisso, controlla che il TAEG resti sotto la soglia di usura dei mutui del trimestre: i valori sono nella pagina dei ${H.a('tassi-di-usura', 'tassi di usura')}. Se invece vuoi allungare il mutuo con la tua banca, vedi la ${H.a('rinegoziazione-mutuo', 'rinegoziazione del mutuo')}.</p>`,
  },
  en: {
    slug: 'mortgage-portability', nav: 'Mortgage switch', card: 'How far your payment falls and what you save by moving your mortgage to another lender.',
    title: 'Mortgage portability Italy 2026: what you save by switching',
    description: 'Mortgage portability (surroga) in Italy: enter balance, years left, your rate and the new lender’s rate to see the new payment and the monthly and total saving.',
    h1: 'Mortgage portability: what you save by moving to another lender',
    intro: 'With mortgage portability (surroga) you move the balance to another lender offering a better rate, at no cost to you. The calculator shows the new payment and the saving.',
    resume: (H) => `Mortgage portability, called surroga in Italian, lets you transfer the outstanding balance to a new lender offering better terms while keeping the mortgage charge already registered on the property. The rule is article 120-quater of the Consolidated Banking Act: the borrower pays no penalty, arrangement fee, notary fee or tax, and the old lender cannot refuse. The remaining term stays the same; only the rate changes. For Marco, who still owes ${H.eur(V(H).mutuo_residuo)} over ${V(H).mutuo_anni} years at ${H.pct(V(H).mutuo_tasso / 100, 1)}, moving to a rate of three point two per cent cuts the payment to ${H.eur(C(H, 3.2).rataNuova, 2)}, a saving of ${H.eur(C(H, 3.2).risparmioMese, 2)} a month and about ${H.eur(C(H, 3.2).risparmioTotale)} in interest to the end. The calculation uses the nominal annual rate and a French-style repayment schedule, the most common for Italian mortgages.`,
    faqs: (H) => [
      { q: 'How long does a mortgage switch take in Italy?', a: `The law sets ${H.num(H.P.surroga.giorni_lavorativi)} working days from the new lender’s request to the old one. If the switch is not completed in time through the old lender’s fault, it must pay you one per cent of the loan for each month or part month of delay. That compensation is due without you having to prove any loss.` },
      { q: 'Can I change the term or borrow more when I switch?', a: 'Portability moves the outstanding balance as it is: it is not a way to raise extra money. Many lenders agree to change the term in the same deed, but the amount stays the balance. If you need extra cash, it is no longer a switch but a new mortgage, with costs and taxes paid by you.' },
      { q: 'Can my current lender make a counter-offer?', a: 'Yes. When it receives the switch request, your lender may offer to renegotiate on the same or similar terms. You are free to accept or to go ahead with the new lender. Compare the two offers on APR and monthly payment over the same number of remaining years before deciding.' },
      { q: 'Is switching worth it with only a few years left?', a: 'The saving depends on the interest still to pay, and in the last years of a French-style mortgage the payment is mostly capital. With a few years and a small balance, even a much lower rate saves little. The calculator shows it at once: try your own balance and years left.' },
    ],
    body: (H) => `
<h2>How the mortgage portability saving is worked out</h2>
<p>The calculator rebuilds today’s payment from the balance, the years left and your current rate, then works out the payment at the new lender’s rate over the same term. The difference between the two is the monthly saving; multiplied by the number of payments it gives the interest saved. The cost to you is nil, because ${H.src('tub120q')} bars lenders from charging the borrower penalties or fees for a switch.</p>
${tab(H, false)}
<h2>The steps in practice</h2>
<p>Ask the new lender for a portability offer and the information sheet; you will need the latest repayment schedule and a statement of the outstanding balance, which your lender issues on request. The new lender assesses the property and your income as for any new mortgage and may say no. Once approved, it asks the old lender for the payoff figure and pays it; the notary records the transfer of the mortgage charge at no cost to you.</p>
<h2>Fixed or variable rate</h2>
<p>The calculation applies the rate you enter for the whole term. With a variable rate the payment will follow the reference index, so the saving is an estimate. If the new offer is fixed, check that its APR stays under this quarter’s usury cap for mortgages: the figures are on the page on ${H.a('tassi-di-usura', 'usury rate caps')}. If you would rather extend the term with your own lender, see ${H.a('rinegoziazione-mutuo', 'mortgage renegotiation')}.</p>`,
  },
});
