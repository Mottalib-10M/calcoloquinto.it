/** Prestiti cattivi pagatori : TAEG di un'offerta ricavato da somma ricevuta e rata, confrontato con la soglia (legge 108/1996 art. 2 ; c.c. art. 1815). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const Q = (H: Helpers) => H.M.trimestreCorrente(H.today);
const S = (H: Helpers) => H.M.soglia('personale', Q(H));
const N = 60;
const tab = (H: Helpers, it: boolean) => {
  const c = H.P.exemple.valeurs.importo, s = S(H);
  const rMedia = H.M.rata(c, H.M.mensileDaTaeg(s.tegm), N), rSoglia = H.M.rata(c, H.M.mensileDaTaeg(s.soglia), N), rOltre = rSoglia * 1.05;
  const row = (l: string, r: number) => { const t = H.M.taegDaFlussi(c, r, N); return [l, H.eur(r, 2), H.pct(t / 100, 2), t > s.soglia ? (it ? 'usurario' : 'usurious') : (it ? 'sotto la soglia' : 'under the cap')]; };
  return H.table(
    [it ? 'Offerta' : 'Offer', it ? 'Rata mensile' : 'Monthly payment', 'TAEG', it ? 'Esito' : 'Result'],
    [row(it ? 'Al tasso medio' : 'At the average rate', rMedia), row(it ? 'Al tasso soglia' : 'At the usury cap', rSoglia), row(it ? 'Rata più alta del 5 %' : 'Payment 5% higher', rOltre)],
    it ? `${H.eur(c)} ricevuti sul conto, ${N} rate, prestito personale (soglia ${H.pct(s.soglia / 100, 3)})` : `${H.eur(c)} received in your account, ${N} payments, personal loan (cap ${H.pct(s.soglia / 100, 3)})`,
    ['l', 'r', 'r', 'l']);
};
export default defineGuide({
  id: 'prestiti-cattivi-pagatori', group: 'crif', order: 13, tool: 'mini', mini: 'usuraOfferta',
  related: ['tassi-di-usura', 'prestiti-segnalati-crif', 'cancellazione-crif', 'sovraindebitamento'],
  sources: ['l108_2', 'cc1815', 'mef2026q4'],
  it: {
    slug: 'prestiti-cattivi-pagatori', nav: 'Offerte ai segnalati', card: 'Hai un’offerta da segnalato? Ricava il vero TAEG e confrontalo con la soglia.',
    title: 'Prestiti cattivi pagatori 2026: l’offerta è usura?',
    description: 'Prestiti per cattivi pagatori: inserisci la somma che ricevi, la rata e il numero di rate, e verifica se il TAEG dell’offerta supera il tasso soglia di usura.',
    h1: 'Prestiti per cattivi pagatori: controlla l’offerta prima di firmare',
    intro: 'Chi finisce tra i cattivi pagatori riceve a volte offerte di prestiti a condizioni pesanti. Questo sito non offre prestiti: ti aiuta a calcolare il vero costo dell’offerta che hai in mano.',
    resume: (H) => `Essere segnalati in una centrale rischi o avere un protesto non sposta il limite di legge: il tasso soglia di usura vale per tutti, segnalati compresi, e dipende solo dal tipo di prestito e dal trimestre della firma. Per un prestito personale, in questo trimestre, la soglia è ${H.pct(S(H).soglia / 100, 3)}. Le offerte rivolte a chi ha avuto problemi di pagamento spesso indicano un importo, ma sul conto arriva meno, perché spese di istruttoria, mediazione e polizze vengono trattenute. Per questo il calcolatore non parte dall’importo del contratto: parte dalla somma che ricevi davvero, dalla rata e dal numero di rate, e ricava il TAEG dai flussi di denaro. Poi lo confronta con la soglia della categoria che scegli. Se il TAEG supera la soglia, il tasso è usurario: per il codice civile la clausola sugli interessi è nulla e restituisci solo il capitale. Il calcolo non giudica il finanziatore: ti dà un numero da verificare prima di firmare.`,
    faqs: (H) => [
      { q: 'Mi chiedono di pagare spese di pratica prima di ricevere il prestito: come lo considero?', a: 'È un segnale di allarme da prendere sul serio. Una somma versata prima dell’erogazione è denaro che esce da te senza che nulla sia ancora entrato; se il prestito poi non arriva, recuperarla può essere difficile. Se il prestito arriva, quella spesa riduce ciò che hai ricevuto: sottraila dalla somma che inserisci nel calcolatore, e il TAEG salirà.' },
      { q: 'Perché inserire la somma ricevuta e non l’importo scritto nel contratto?', a: 'Perché il TAEG misura il costo reale: ciò che entra sul tuo conto contro ciò che paghi ogni mese. Se il contratto dice una cifra ma trattiene commissioni, mediazione o premi di polizza, tu ricevi meno e restituisci la stessa rata. Partire dall’importo del contratto nasconderebbe proprio i costi che spesso spingono un’offerta oltre la soglia.' },
      { q: 'Una polizza obbligatoria entra nel calcolo del TAEG?', a: 'Sì, se è imposta per ottenere il prestito. I premi di assicurazione richiesti come condizione, come le spese di mediazione, fanno parte del costo del credito e quindi del TAEG da confrontare con la soglia. Se la polizza è trattenuta dalla somma erogata, il calcolatore ne tiene conto da solo, perché inserisci quanto ricevi davvero.' },
      { q: 'La soglia di usura è più alta per chi è segnalato?', a: `No. La soglia dipende dalla categoria del prestito e dal trimestre, non dalla storia di chi lo chiede. Per un prestito personale, in questo trimestre, è ${H.pct(S(H).soglia / 100, 3)}; per una cessione del quinto ha valori propri, divisi per importo. Un finanziatore può rifiutare una richiesta, ma non può superare il limite perché il cliente è segnalato.` },
      { q: 'Ho già firmato un’offerta sopra la soglia: che cosa posso fare?', a: 'Per l’articolo 1815 del codice civile, se sono convenuti interessi usurari la clausola è nulla e non sono dovuti interessi: devi restituire solo il capitale. Puoi chiedere per iscritto al finanziatore il ricalcolo e la restituzione degli interessi già pagati. Se rifiuta, puoi rivolgerti all’Arbitro bancario finanziario, con il contratto e le ricevute delle rate.' },
    ],
    body: (H) => `
<h2>Prestiti a cattivi pagatori: il TAEG ricavato dalla rata</h2>
<p>Il calcolatore cerca il tasso che rende la somma ricevuta uguale al valore attuale delle rate, poi lo trasforma in tasso annuo: è il TAEG dei flussi. Lo confronta con la soglia del trimestre in corso, calcolata da ${H.src('l108_2')} sul tasso medio del ${H.src('mef2026q4', 'decreto del Ministero dell’economia')}. La tabella mostra quanto è stretto il margine: su ${H.eur(H.P.exemple.valeurs.importo)} ricevuti in ${N} rate, una rata appena più alta di quella al tasso soglia rende l’offerta usuraria.</p>
${tab(H, true)}
<h2>Segnali da controllare in un’offerta</h2>
<p>Alcuni elementi non provano nulla da soli, ma meritano una verifica: una richiesta di denaro prima dell’erogazione; una somma sul conto molto inferiore all’importo indicato; polizze o mediazioni presentate come obbligatorie e trattenute alla fonte; un TAEG non indicato, o un TAN mostrato al posto del TAEG; la fretta di firmare senza lasciarti il prospetto informativo (SECCI). In tutti questi casi, prima di firmare, inserisci i numeri nel calcolatore.</p>
<h2>Se la soglia è superata</h2>
<p>Non firmare. Se hai già firmato, ${H.src('cc1815')} rende nulla la clausola sugli interessi. I valori della soglia per ogni categoria sono in ${H.a('tassi-di-usura', 'tassi di usura')}. Se le rate che hai già sono troppe per il tuo reddito, valuta le procedure di ${H.a('sovraindebitamento', 'sovraindebitamento')} prima di un nuovo debito.</p>`,
  },
  en: {
    slug: 'loan-offer-usury-check', nav: 'Loan offer check', card: 'Got an offer despite a bad record? Work out the real APR and compare it with the cap.',
    title: 'Loan offer usury check 2026: is the offer above the cap?',
    description: 'Loan offer usury check for people with a bad credit record: enter the sum you actually receive, the payment and the term, and see if the APR exceeds the cap.',
    h1: 'Loan offer usury check: test an offer before you sign',
    intro: 'People with a bad credit record in Italy sometimes receive loan offers on harsh terms. This site offers no loans: the loan offer usury check helps you work out the true cost of the offer you hold.',
    resume: (H) => `Having a credit bureau record or a protested bill does not move the legal limit: the usury cap (tasso soglia) applies to everyone, people with a record included, and depends only on the type of loan and the quarter in which it is signed. For a personal loan, this quarter, the cap is ${H.pct(S(H).soglia / 100, 3)}. Offers aimed at people who have had payment problems often state one amount, but less reaches the account, because arrangement fees, broker fees and insurance premiums are withheld. That is why the calculator does not start from the contract amount: it starts from the sum you actually receive, the monthly payment and the number of payments, and derives the APR (TAEG) from the cash flows. It then compares it with the cap for the category you choose. If the APR is above the cap, the rate is usurious: under the Italian Civil Code the interest clause is void and you repay only the capital. The figure does not judge the lender: it gives you a number to check before signing.`,
    faqs: (H) => [
      { q: 'I am asked to pay arrangement fees before receiving the loan: what should I make of it?', a: 'Treat it as a serious warning sign. Money paid before the loan is paid out leaves your pocket while nothing has come in; if the loan then never arrives, getting it back can be hard. If the loan does arrive, that fee reduces what you received: subtract it from the sum you enter in the calculator, and the APR will rise.' },
      { q: 'Why enter the sum received rather than the amount in the contract?', a: 'Because the APR measures the real cost: what reaches your account against what you pay each month. If the contract states one figure but withholds fees, broker charges or insurance premiums, you receive less and repay the same instalment. Starting from the contract amount would hide exactly the costs that often push an offer over the cap.' },
      { q: 'Does compulsory insurance count in the APR?', a: 'Yes, if it is required to get the loan. Insurance premiums demanded as a condition, like broker fees, are part of the cost of credit and so of the APR compared with the cap. If the premium is withheld from the sum paid out, the calculator already accounts for it, because you enter what you actually receive.' },
      { q: 'Is the usury cap higher for people with a bad credit record?', a: `No. The cap depends on the loan category and the quarter, not on the borrower’s history. For a personal loan, this quarter, it is ${H.pct(S(H).soglia / 100, 3)}; a salary assignment (cessione del quinto) has its own figures, split by amount. A lender may turn an application down, but may not exceed the limit because the client has a record.` },
      { q: 'I have already signed an offer above the cap: what can I do?', a: 'Under article 1815 of the Italian Civil Code, if usurious interest is agreed the clause is void and no interest is owed: you repay the capital only. You can ask the lender in writing to recalculate and refund the interest already paid. If it refuses, you can go to the Banking and Financial Ombudsman (ABF), with the contract and the payment receipts.' },
    ],
    body: (H) => `
<h2>How the loan offer usury check works</h2>
<p>The calculator searches for the rate at which the sum received equals the present value of the payments, then converts it into an annual rate: the APR of the cash flows. It compares that with the cap for the current quarter, set by ${H.src('l108_2')} on the average rate in the ${H.src('mef2026q4', 'Treasury decree')}. The table shows how thin the margin is: on ${H.eur(H.P.exemple.valeurs.importo)} received over ${N} payments, a payment just above the one at the cap makes the offer usurious.</p>
${tab(H, false)}
<h2>Warning signs to check in an offer</h2>
<p>Some features prove nothing on their own but deserve a check: a request for money before the loan is paid out; a sum in your account far below the stated amount; insurance or broker services presented as compulsory and withheld at source; no APR stated, or a nominal rate (TAN) shown instead of the APR; pressure to sign without leaving you the standard information sheet (SECCI). In each case, put the figures into the calculator before signing.</p>
<h2>If the cap is exceeded</h2>
<p>Do not sign. If you already have, ${H.src('cc1815')} voids the interest clause. The cap for each category is in ${H.a('tassi-di-usura', 'usury rate caps')}. If the payments you already have are too much for your income, look at ${H.a('sovraindebitamento', 'over-indebtedness procedures')} before taking on new debt.</p>`,
  },
});
