/** Consolidamento debiti : confronto tra rate attuali e rata unica, indennizzi TUB art. 125-sexies, soglia di usura. */
import { defineGuide, type Helpers } from '../lib/guide-types';
const Q = (H: Helpers) => H.M.trimestreCorrente(H.today);
const TEGM = (H: Helpers) => H.M.soglia('personale', Q(H)).tegm;
const tab = (H: Helpers, it: boolean) => {
  const c = H.P.exemple.valeurs.importo, i = H.M.mensileDaTaeg(TEGM(H));
  return H.table(
    [it ? 'Durata' : 'Term', it ? 'Rata mensile' : 'Monthly payment', it ? 'Totale pagato' : 'Total paid', it ? 'Di cui interessi e costi' : 'Of which interest and costs'],
    [36, 60, 84, H.P.exemple.valeurs.durata].map((n) => { const r = H.M.rata(c, i, n); return [`${n} ${it ? 'mesi' : 'months'}`, H.eur(r, 2), H.eur(r * n), H.eur(r * n - c)]; }),
    it ? `Debiti residui di ${H.eur(c)} riuniti al TAEG medio dei prestiti personali del trimestre (${H.pct(TEGM(H) / 100, 2)})` : `Outstanding debts of ${H.eur(c)} merged at this quarter’s average personal loan APR (${H.pct(TEGM(H) / 100, 2)})`,
    ['l', 'r', 'r', 'r']);
};
export default defineGuide({
  id: 'consolidamento-debiti', group: 'debiti', order: 8, tool: 'mini', mini: 'consolidamento',
  related: ['tassi-di-usura', 'sovraindebitamento', 'prestiti-cattivi-pagatori', 'surroga-mutuo'],
  sources: ['tub125s', 'l108_2', 'tub120q'],
  it: {
    slug: 'consolidamento-debiti', nav: 'Consolidamento debiti', card: 'Rate di oggi contro rata unica: quanto paghi in più o in meno alla fine.',
    title: 'Consolidamento debiti 2026: rata unica e costo totale',
    description: 'Consolidamento debiti: inserisci residuo, rata e mesi di ogni prestito e vedi nuova rata unica, costo totale e indennizzi di estinzione dovuti alle banche.',
    h1: 'Consolidamento debiti: cosa cambia se unisci le rate',
    intro: 'Il consolidamento dei debiti sostituisce più prestiti con uno solo e una rata unica. Il calcolatore mette a confronto ciò che paghi oggi e ciò che pagheresti dopo, indennizzi compresi.',
    resume: (H) => `Il consolidamento dei debiti sostituisce due o più prestiti con un finanziamento nuovo che li estingue tutti. Il calcolatore somma il residuo di ogni debito, aggiunge l’indennizzo di estinzione anticipata che il vecchio finanziatore può chiedere e calcola la nuova rata sul totale, con la durata e il TAEG che inserisci. Poi mette a confronto due somme: quanto pagheresti tenendo le rate attuali fino all’ultima e quanto pagheresti con il prestito nuovo. Per il Testo unico bancario l’indennizzo non supera l’1 % del capitale rimborsato se alla scadenza manca più di un anno, lo 0,5 % se manca meno, e non è dovuto se il rimborso non supera ${H.eur(H.P.rimborso.esente_fino)}. Quasi sempre la rata scende perché la durata si allunga, ma il totale sale. Il TAEG del nuovo prestito va confrontato con il tasso soglia: in questo trimestre, per un prestito personale, è ${H.pct(H.M.soglia('personale', Q(H)).soglia / 100, 2)}.`,
    faqs: (H) => [
      { q: 'Ha senso unire una carta revolving con un prestito personale?', a: `Nel trimestre il tasso medio delle carte revolving è ${H.pct(H.M.soglia('revolving', Q(H)).tegm / 100, 2)}, quello dei prestiti personali ${H.pct(TEGM(H) / 100, 2)}. Se il debito più caro costa più del nuovo prestito, riunirlo riduce gli interessi su quella parte. Se però allunghi molto la durata, il totale può crescere lo stesso: guarda la riga del totale con il nuovo prestito, non solo la rata.` },
      { q: 'Estinguendo prima i vecchi prestiti pago una penale?', a: `Il vecchio finanziatore può chiedere un indennizzo: al massimo l’1 % del capitale rimborsato se manca più di un anno alla fine, lo 0,5 % se manca meno. Nulla è dovuto se il rimborso non supera ${H.eur(H.P.rimborso.esente_fino)}. In cambio, il costo del credito si riduce degli interessi e dei costi legati alla durata che resta. Il calcolatore aggiunge l’indennizzo al nuovo capitale.` },
      { q: 'Posso mettere il mutuo della casa nel consolidamento?', a: 'Il calcolatore non tratta i mutui, che seguono regole proprie. Per il mutuo il Testo unico bancario prevede la surroga verso un’altra banca, senza spese né penali per te, e la rinegoziazione con la tua banca. Conviene valutarle a parte, perché un mutuo ha durate e tassi lontani da quelli dei prestiti personali che si riuniscono di solito.' },
      { q: 'Quale TAEG scrivo per il prestito che unisce tutto?', a: 'Scrivi il TAEG indicato nell’offerta, non il TAN: il TAEG comprende interessi, spese di istruttoria, mediazione e polizze imposte. Il valore iniziale del campo è il tasso medio dei prestiti personali del trimestre. Se l’offerta indica un TAEG sopra il tasso soglia della sua categoria, il prestito è usurario e non va firmato.' },
      { q: 'La rata scende ma il calcolatore dice che pago di più: perché?', a: 'Una rata più bassa nasce quasi sempre da più mesi di rimborso. Ogni mese in più porta altri interessi sul capitale ancora dovuto, e il capitale di partenza cresce degli indennizzi. Il risultato è una rata più leggera e un totale più alto. Se ti serve respiro ogni mese, la scelta può avere senso, ma conosci il prezzo.' },
    ],
    body: (H) => `
<h2>Come il calcolatore misura il consolidamento dei debiti</h2>
<p>Per ogni debito inserisci tre dati: residuo da pagare, rata mensile e rate che mancano. Il totale ancora da pagare oggi è la somma di rata per numero di rate. Il nuovo capitale è la somma dei residui più gli indennizzi. La rata nuova è quella di un piano a rate costanti, con il tasso mensile ricavato dal TAEG annuo. La tabella mostra l’effetto della durata su un esempio di ${H.eur(H.P.exemple.valeurs.importo)} di debiti residui: la rata scende, gli interessi salgono.</p>
${tab(H, true)}
<h2>Indennizzi e riduzione del costo</h2>
<p>Quando il nuovo prestito chiude i vecchi, per ${H.src('tub125s')} hai diritto alla riduzione del costo totale del credito: interessi e costi legati alla durata che resta. Il finanziatore può chiedere un indennizzo, che il calcolatore applica debito per debito: 1 % del residuo se manca più di un anno, 0,5 % nell’ultimo anno, nulla se il residuo non supera ${H.eur(H.P.rimborso.esente_fino)}. Per il mutuo vale invece ${H.src('tub120q')}: vedi ${H.a('surroga-mutuo', 'la surroga del mutuo')}.</p>
<h2>Prima di firmare il prestito che riunisce i debiti</h2>
<p>Il TAEG del nuovo prestito va confrontato con il tasso soglia fissato da ${H.src('l108_2')}. Puoi controllarlo partendo dalla somma che ricevi e dalla rata con ${H.a('prestiti-cattivi-pagatori', 'la verifica di usura di un’offerta')}. Se anche la rata unica resta più alta di quanto puoi pagare, il Codice della crisi offre procedure diverse da un nuovo prestito: le trovi in ${H.a('sovraindebitamento', 'sovraindebitamento')}.</p>`,
  },
  en: {
    slug: 'debt-consolidation', nav: 'Debt consolidation', card: 'Today’s payments against one single payment: what you pay more or less overall.',
    title: 'Debt consolidation 2026: one payment and the total cost',
    description: 'Debt consolidation: enter what is owed, the payment and months left on each loan, and see the new single payment, the total cost and early repayment fees.',
    h1: 'Debt consolidation: what changes when you merge payments',
    intro: 'Debt consolidation replaces several loans with one and a single monthly payment. The calculator compares what you pay today with what you would pay afterwards, early repayment fees included.',
    resume: (H) => `Debt consolidation replaces two or more loans with a new one that pays them all off. The calculator adds up what is still owed on each debt, adds the early repayment charge the old lender may claim, and works out the new monthly payment on the total, using the term and the APR (TAEG) you enter. It then compares two sums: what you would pay by keeping today’s payments to the end, and what you would pay with the new loan. Under the Italian Consolidated Banking Act the charge cannot exceed 1% of the capital repaid if more than a year remains, or 0.5% if less, and nothing is due if the amount repaid is ${H.eur(H.P.rimborso.esente_fino)} or less. The payment nearly always drops because the term gets longer, but the total rises. The new loan’s APR must be compared with the usury cap: this quarter, for a personal loan, it is ${H.pct(H.M.soglia('personale', Q(H)).soglia / 100, 2)}.`,
    faqs: (H) => [
      { q: 'Does it make sense to merge a revolving card with a personal loan?', a: `This quarter the average rate on revolving cards is ${H.pct(H.M.soglia('revolving', Q(H)).tegm / 100, 2)}, against ${H.pct(TEGM(H) / 100, 2)} for personal loans. If the dearest debt costs more than the new loan, merging it cuts the interest on that part. But if you stretch the term a lot, the total can still rise: look at the line for the total with the new loan, not just the payment.` },
      { q: 'Do I pay a penalty for clearing the old loans early?', a: `The old lender may claim a charge: at most 1% of the capital repaid if more than a year is left, 0.5% if less. Nothing is due if the amount repaid is ${H.eur(H.P.rimborso.esente_fino)} or less. In return, the cost of credit falls by the interest and costs tied to the remaining term. The calculator adds the charge to the new capital.` },
      { q: 'Can I fold my home mortgage into the consolidation?', a: 'The calculator leaves mortgages out, as they follow their own rules. For a mortgage the Consolidated Banking Act provides portability to another bank (surroga), with no costs or penalties for you, and renegotiation with your own bank. Weigh them separately, because a mortgage has terms and rates far from those of the personal loans people usually merge.' },
      { q: 'Which APR do I enter for the loan that merges everything?', a: 'Enter the APR (TAEG) stated in the offer, not the nominal rate (TAN): the APR includes interest, arrangement fees, broker fees and compulsory insurance. The field starts at this quarter’s average personal loan rate. If the offer shows an APR above the usury cap for its category, the loan is usurious and should not be signed.' },
      { q: 'The payment falls but the calculator says I pay more: why?', a: 'A lower payment almost always comes from more months of repayment. Every extra month brings more interest on the capital still owed, and the starting capital grows by the early repayment charges. The result is a lighter payment and a higher total. If you need breathing room each month, that may still be your choice, but know the price.' },
    ],
    body: (H) => `
<h2>How the calculator measures debt consolidation</h2>
<p>For each debt you enter three figures: amount still owed, monthly payment and payments left. The total still to pay today is payment times number of payments. The new capital is the sum of the debts plus the early repayment charges. The new payment is that of a level-payment plan, with the monthly rate derived from the annual APR. The table shows the effect of the term on an example of ${H.eur(H.P.exemple.valeurs.importo)} of outstanding debts: the payment goes down, the interest goes up.</p>
${tab(H, false)}
<h2>Early repayment charges and the cost reduction</h2>
<p>When the new loan clears the old ones, ${H.src('tub125s')} gives you a reduction in the total cost of credit: the interest and costs tied to the remaining term. The lender may claim a charge, which the calculator applies debt by debt: 1% of the amount owed if more than a year remains, 0.5% in the final year, nothing if the amount is ${H.eur(H.P.rimborso.esente_fino)} or less. Mortgages fall under ${H.src('tub120q')} instead: see ${H.a('surroga-mutuo', 'mortgage portability')}.</p>
<h2>Before you sign the loan that merges your debts</h2>
<p>The new loan’s APR must be compared with the usury cap set by ${H.src('l108_2')}. You can check it from the amount you receive and the payment with ${H.a('prestiti-cattivi-pagatori', 'the usury check for a loan offer')}. If even the single payment is more than you can afford, the Italian Crisis Code offers procedures other than a new loan: see ${H.a('sovraindebitamento', 'over-indebtedness procedures')}.</p>`,
  },
});
