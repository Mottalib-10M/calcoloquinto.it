/** Simulazione cessione del quinto : rata e costo per un importo dato (DPR 180/1950 art. 5 ; TUB art. 125-sexies ; L. 108/1996 art. 2). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const X = (H: Helpers) => H.P.exemple.valeurs;
const Q = (H: Helpers) => H.M.trimestreCorrente(H.today);
const TG = (H: Helpers) => H.M.soglia(H.M.categoriaCessione(X(H).importo), Q(H)).tegm;
const rt = (H: Helpers, m: number) => H.M.rata(X(H).importo, H.M.mensileDaTaeg(TG(H)), m);
const QU = (H: Helpers) => H.M.quinto(X(H).netto);
const minAnni = (H: Helpers) => [2, 3, 4, 5, 6, 7, 8, 9, 10].find((a) => rt(H, a * 12) <= QU(H) + 0.01) ?? 0;
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Durata' : 'Length', it ? 'Rata' : 'Instalment', it ? 'Costo totale' : 'Total cost', it ? 'Entro il quinto?' : 'Within the fifth?'],
  [4, 5, 7, 10].map((a) => { const r = rt(H, a * 12); return [it ? `${a} anni` : `${a} years`, H.eur(r, 2), H.eur(r * a * 12 - X(H).importo), r <= QU(H) + 0.01 ? (it ? 'sì' : 'yes') : 'no']; }),
  it ? `${H.eur(X(H).importo)} al TAEG ${H.pct(TG(H) / 100, 2)}; quinto di Marco: ${H.eur(QU(H), 2)}` : `${H.eur(X(H).importo)} at an APR of ${H.pct(TG(H) / 100, 2)}; Marco’s fifth: ${H.eur(QU(H), 2)}`, ['l', 'r', 'r', 'l']);
export default defineGuide({
  id: 'simulazione-cessione-quinto', group: 'quinto', order: 5, tool: 'mini', mini: 'simulazione',
  related: ['cessione-quinto-dipendenti-pubblici', 'tassi-di-usura', 'rinnovo-cessione-quinto', 'cessione-quinto-pensionati'],
  sources: ['dpr180_5', 'tub125s', 'l108_2'],
  it: {
    slug: 'simulazione-cessione-quinto', nav: 'Simulazione per importo', card: 'Parti dalla somma che ti serve: rata, costo e durata minima possibile.',
    title: 'Simulazione cessione del quinto 2026: rata per importo',
    description: 'Simulazione della cessione del quinto partendo dalla somma che ti serve: rata, totale restituito, costo e verifica che la rata stia nel quinto del tuo netto.',
    h1: 'Simulazione cessione del quinto: dalla somma alla rata',
    intro: 'Questa simulazione della cessione del quinto parte dall’altro capo: non da quanto puoi ottenere, ma da quanto ti serve. Inserisci la somma, la durata e il TAEG, e vedi la rata, il costo e se la rata entra nel tuo quinto.',
    resume: (H) => `Spesso sai già di quanto hai bisogno: una cifra per un’auto, per lavori in casa, per chiudere un altro debito. La simulazione calcola la rata costante che rimborsa quella somma nella durata scelta, al TAEG che inserisci, e la confronta con il tuo quinto. Se la rata supera un quinto dello stipendio o della pensione netta, la cessione non può finanziare quella somma su quella durata: devi allungare i tempi o chiedere meno. Marco vuole ${H.eur(X(H).importo)} e il suo quinto è ${H.eur(QU(H), 2)}. Al TAEG medio delle cessioni del trimestre, ${H.pct(TG(H) / 100, 2)}, in cinque anni la rata sarebbe ${H.eur(rt(H, 60), 2)}: ${rt(H, 60) > QU(H) ? 'oltre il quinto' : 'già entro il quinto'}. In dieci anni scende a ${H.eur(rt(H, X(H).durata), 2)}, con un costo totale di ${H.eur(rt(H, X(H).durata) * X(H).durata - X(H).importo)}. Il calcolatore indica anche il tasso soglia di usura del trimestre per la categoria che corrisponde all’importo, così vedi subito se il TAEG proposto è lecito.`,
    faqs: (H) => [
      { q: 'Qual è la durata più breve per ottenere la somma che mi serve?', a: `È la prima durata in cui la rata scende sotto il tuo quinto. Per Marco, con ${H.eur(X(H).importo)} al TAEG medio del trimestre, la durata minima tra quelle annuali è ${minAnni(H)} anni. Una durata più breve costa meno in interessi, ma la rata deve comunque stare nel quinto: la legge non ammette rate più alte.` },
      { q: 'Se estinguo la cessione prima, quanto risparmio?', a: `Il costo si riduce degli interessi e dei costi legati alla durata che resta. La banca può chiedere un indennizzo: l’1% dell’importo rimborsato se manca più di un anno, lo 0,5% se manca meno. Nessun indennizzo se l’importo rimborsato non supera ${H.eur(H.P.rimborso.esente_fino)}.` },
      { q: 'Perché il TAEG cambia la soglia di usura a seconda dell’importo?', a: `Non è il TAEG a cambiare, ma la categoria: i decreti trimestrali dividono le cessioni in due fasce, fino a quindicimila euro e oltre. Sotto quella cifra il tasso medio è più alto, e così la soglia: oggi ${H.pct(H.M.soglia('cessione_15', Q(H)).soglia / 100, 2)} contro ${H.pct(H.M.soglia('cessione_oltre', Q(H)).soglia / 100, 2)}. Il calcolatore sceglie la fascia dall’importo che inserisci.` },
      { q: 'La simulazione vale anche per una cessione sulla pensione?', a: 'Sì per il calcolo della rata e del costo: inserisci la pensione netta al posto dello stipendio. Sulla pensione però la rata non può far scendere l’assegno sotto il trattamento minimo, e alcune prestazioni non si possono cedere. Per questi limiti usa il calcolo dedicato alla pensione, che tiene conto del minimo.' },
    ],
    body: (H) => `
<h2>Come funziona la simulazione della cessione del quinto</h2>
<p>La rata è quella di un piano a rate costanti: la somma richiesta, il tasso mensile ricavato dal TAEG e il numero di mesi. Il risultato si confronta con un quinto del netto, il tetto fissato da ${H.src('dpr180_5')}, insieme alla durata massima di dieci anni. Ecco i conti per la somma di Marco:</p>
${tab(H, true)}
<h2>Il costo e il rimborso anticipato</h2>
<p>Il costo totale è la differenza tra ciò che restituisci e ciò che ricevi. Se chiudi prima, ${H.src('tub125s')} ti riconosce la riduzione degli interessi e dei costi legati alla durata residua. L’indennizzo per la banca non supera l’1% dell’importo rimborsato, o lo 0,5% nell’ultimo anno, e non è dovuto fino a ${H.eur(H.P.rimborso.esente_fino)}.</p>
<h2>Il tasso soglia</h2>
<p>La riga sulla soglia applica la formula di ${H.src('l108_2')} al tasso medio del trimestre. Se il TAEG che hai in mano la supera, quel contratto sarebbe usurario: vedi ${H.a('tassi-di-usura', 'tutti i tassi di usura')}. Se una cessione è già in corso e ti serve altra liquidità, la strada è ${H.a('rinnovo-cessione-quinto', 'il rinnovo della cessione')}.</p>`,
  },
  en: {
    slug: 'assignment-loan-simulator', nav: 'Simulate an amount', card: 'Start from the sum you need: instalment, cost and the shortest term possible.',
    title: 'Assignment loan simulator 2026: instalment for an amount',
    description: 'Assignment loan simulator for Italy: start from the sum you need and get the instalment, total repaid, cost and a check that it fits one fifth of pay.',
    h1: 'Assignment loan simulator: from the amount to the instalment',
    intro: 'This assignment loan simulator (simulazione cessione del quinto) works from the other end: not how much you can raise, but how much you need. Enter the amount, the term and the APR, and see the instalment, the cost and whether it fits your fifth.',
    resume: (H) => `Often you already know how much you need: a sum for a car, for work on the house, to close another debt. The simulator works out the fixed instalment that repays that amount over the chosen term, at the APR you enter, and compares it with your fifth. If the instalment is above one fifth of your net pay or pension, an assignment cannot fund that amount over that term: you need a longer term or a smaller sum. Marco wants ${H.eur(X(H).importo)} and his fifth is ${H.eur(QU(H), 2)}. At the quarter’s average APR for assignments, ${H.pct(TG(H) / 100, 2)}, over five years the instalment would be ${H.eur(rt(H, 60), 2)}: ${rt(H, 60) > QU(H) ? 'above the fifth' : 'already within the fifth'}. Over ten years it drops to ${H.eur(rt(H, X(H).durata), 2)}, with a total cost of ${H.eur(rt(H, X(H).durata) * X(H).durata - X(H).importo)}. The calculator also shows the quarter’s usury cap for the category matching the amount, so you see straight away whether the APR offered is lawful.`,
    faqs: (H) => [
      { q: 'What is the shortest term that gets me the amount I need?', a: `It is the first term at which the instalment falls within your fifth. For Marco, with ${H.eur(X(H).importo)} at the quarter’s average APR, the shortest whole-year term is ${minAnni(H)} years. A shorter term costs less interest, but the instalment must still fit within the fifth: the law does not allow a higher one.` },
      { q: 'If I pay off the assignment early, how much do I save?', a: `The cost falls by the interest and the charges linked to the remaining term. The lender may ask for compensation: 1% of the amount repaid if more than a year is left, 0.5% if less. No compensation is due if the amount repaid is no more than ${H.eur(H.P.rimborso.esente_fino)}.` },
      { q: 'Why does the usury cap depend on the amount borrowed?', a: `The APR does not change, the category does: the quarterly decrees split assignments into two bands, up to fifteen thousand euros and above. Below that figure the average rate is higher, and so is the cap: today ${H.pct(H.M.soglia('cessione_15', Q(H)).soglia / 100, 2)} against ${H.pct(H.M.soglia('cessione_oltre', Q(H)).soglia / 100, 2)}. The calculator picks the band from the amount you enter.` },
      { q: 'Does the simulation work for a pension assignment too?', a: 'Yes for the instalment and the cost: enter your net pension instead of your salary. On a pension, though, the instalment cannot push the pension below the minimum pension, and some benefits cannot be assigned at all. For those limits use the pension calculator, which takes the minimum into account.' },
    ],
    body: (H) => `
<h2>How the assignment loan simulator works</h2>
<p>The instalment is that of a fixed-payment plan: the amount requested, the monthly rate derived from the APR and the number of months. The result is compared with one fifth of net pay, the cap set by ${H.src('dpr180_5')}, together with the ten-year maximum term. Here are the figures for Marco’s amount:</p>
${tab(H, false)}
<h2>Cost and early repayment</h2>
<p>The total cost is the gap between what you repay and what you receive. If you close early, ${H.src('tub125s')} gives you a reduction in the interest and the charges tied to the remaining term. The lender’s compensation cannot exceed 1% of the amount repaid, or 0.5% in the final year, and is not due up to ${H.eur(H.P.rimborso.esente_fino)}.</p>
<h2>The usury cap</h2>
<p>The cap line applies the formula in ${H.src('l108_2')} to the quarter’s average rate. If the APR you hold is above it, that contract would be usurious: see ${H.a('tassi-di-usura', 'all usury rate caps')}. If an assignment is already running and you need more cash, the route is ${H.a('rinnovo-cessione-quinto', 'renewing the assignment')}.</p>`,
  },
});
