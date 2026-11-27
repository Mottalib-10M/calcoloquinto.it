/** Simulazione cessione del quinto : rata e costo per un importo dato (DPR 180/1950 art. 5 ; TUB art. 125-sexies ; L. 108/1996 art. 2). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const X = (H: Helpers) => H.P.exemple.valeurs;
const Q = (H: Helpers) => H.M.trimestreCorrente(H.today);
const TG = (H: Helpers) => H.M.soglia(H.M.categoriaCessione(X(H).importo), Q(H)).tegm;
const rt = (H: Helpers, m: number) => H.M.rata(X(H).importo, H.M.mensileDaTaeg(TG(H)), m);
const QU = (H: Helpers) => H.M.quinto(X(H).netto);
/** Durée maximale (années) et durée courte de l'exemple (la quinquennale de l'art. 6, en mois). */
const AMAX = (H: Helpers) => H.P.quinto.durata_max_mesi / 12;
const BREVE = (H: Helpers) => H.P.quinto.durate_statali[0];
const LIM = (H: Helpers) => H.eur(H.P.usura.limite_cessione);
const RB = (H: Helpers) => H.P.rimborso;
const minAnni = (H: Helpers) => Array.from({ length: AMAX(H) - 1 }, (_, k) => k + 2).find((a) => rt(H, a * 12) <= QU(H) + 0.01) ?? 0;
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Durata' : 'Length', it ? 'Rata' : 'Instalment', it ? 'Costo totale' : 'Total cost', it ? 'Entro il quinto?' : 'Within the fifth?'],
  [4, 5, 7, AMAX(H)].map((a) => { const r = rt(H, a * 12); return [it ? `${a} anni` : `${a} years`, H.eur(r, 2), H.eur(r * a * 12 - X(H).importo), r <= QU(H) + 0.01 ? (it ? 'sì' : 'yes') : 'no']; }),
  it ? `${H.eur(X(H).importo)} al TAEG ${H.pct(TG(H) / 100, 2)}; quinto di Marco: ${H.eur(QU(H), 2)}` : `${H.eur(X(H).importo)} at an APR of ${H.pct(TG(H) / 100, 2)}; Marco’s fifth: ${H.eur(QU(H), 2)}`, ['l', 'r', 'r', 'l']);
export default defineGuide({
  id: 'simulazione-cessione-quinto', group: 'quinto', order: 5, tool: 'mini', mini: 'simulazione',
  related: ['cessione-quinto-dipendenti-pubblici', 'tassi-di-usura', 'rinnovo-cessione-quinto', 'cessione-quinto-pensionati'],
  sources: ['dpr180_5', 'tub125s', 'l108_2', 'cp644'],
  it: {
    slug: 'simulazione-cessione-quinto', nav: 'Simulazione per importo', card: 'Parti da una somma precisa: rata, costo e durata minima possibile.',
    title: 'Simulazione cessione del quinto 2026: rata per importo',
    description: 'Simulazione della cessione del quinto partendo dalla somma che ti serve: rata, totale restituito, costo e verifica che la rata stia nel quinto del tuo netto.',
    h1: 'Simulazione cessione del quinto: dalla somma alla rata',
    intro: 'Questa simulazione della cessione del quinto parte dall’altro capo: non dalla rata, ma da una somma precisa. Inserisci la somma, la durata e il TAEG, e vedi la rata, il costo e se la rata entra nel tuo quinto.',
    resume: (H) => `La simulazione parte da una somma precisa. Calcola la rata costante che rimborsa quella somma nella durata scelta, al TAEG che inserisci, e la confronta con il tuo quinto. Se la rata supera un quinto dello stipendio o della pensione netta, la cessione non può finanziare quella somma su quella durata: la legge non ammette una rata più alta, quindi la somma entra solo con una durata più lunga, fino al massimo di ${H.num(AMAX(H))} anni, oppure non entra. <!--ex-->L’esempio usa ${H.eur(X(H).importo)} e il quinto di Marco, ${H.eur(QU(H), 2)}. Al tasso medio delle cessioni pubblicato per il trimestre, ${H.pct(TG(H) / 100, 2)}, in ${H.num(BREVE(H) / 12)} anni la rata sarebbe ${H.eur(rt(H, BREVE(H)), 2)}: ${rt(H, BREVE(H)) > QU(H) ? 'oltre il quinto' : 'già entro il quinto'}. In ${H.num(X(H).durata / 12)} anni scende a ${H.eur(rt(H, X(H).durata), 2)}, con un costo totale di ${H.eur(rt(H, X(H).durata) * X(H).durata - X(H).importo)}.<!--/ex--> Il calcolatore indica anche il tasso soglia di usura del trimestre per la classe di importo corrispondente: un TAEG sopra la soglia è un segnale da far verificare.`,
    faqs: (H) => [
      { q: 'Qual è la durata più breve in cui la rata entra nel quinto?', a: `È la prima durata in cui la rata scende entro il tuo quinto. Per Marco, con ${H.eur(X(H).importo)} al tasso medio pubblicato per il trimestre, la durata minima tra quelle annuali è ${minAnni(H)} anni. Una durata più breve costa meno in interessi, ma la rata deve comunque stare nel quinto: la legge non ammette rate più alte, e la durata non può superare ${H.num(AMAX(H))} anni.` },
      { q: 'Se estinguo la cessione prima, quanto risparmio?', a: `Hai diritto a una riduzione del costo totale del credito proporzionata alla durata che resta: riguarda gli interessi e tutti i costi a tuo carico, anche quelli pagati all’inizio; restano fuori le imposte. La banca può chiedere un indennizzo, se giustificato: al massimo ${H.pct(RB(H).indennizzo_oltre_anno, 0)} dell’importo rimborsato se mancano più di ${H.num(RB(H).soglia_mesi)} mesi, ${H.pct(RB(H).indennizzo_entro_anno, 1)} altrimenti, mai più degli interessi residui. Nessun indennizzo se rimborsi l’intero debito residuo e questo non supera ${H.eur(RB(H).esente_fino)}.` },
      { q: 'Perché la soglia di usura cambia a seconda dell’importo?', a: `Non è il TAEG a cambiare, ma la classe: i decreti trimestrali dividono le cessioni in due fasce, fino a ${LIM(H)} e oltre. Nella fascia più bassa il tasso medio è più alto, e così la soglia: oggi ${H.pct(H.M.soglia('cessione_15', Q(H)).soglia / 100, 4)} contro ${H.pct(H.M.soglia('cessione_oltre', Q(H)).soglia / 100, 4)}. Il calcolatore sceglie la fascia dall’importo che inserisci; vicino al limite guarda entrambe.` },
      { q: 'La simulazione vale anche per una cessione sulla pensione?', a: 'Sì per il calcolo della rata e del costo: inserisci la pensione netta al posto dello stipendio. Sulla pensione però resta salvo l’importo del trattamento minimo, e alcune prestazioni non si possono cedere. Per questi limiti c’è il calcolo dedicato alla pensione, che tiene conto del minimo e riporta l’elenco delle prestazioni escluse dall’INPS.' },
    ],
    body: (H) => `
<h2>Come funziona la simulazione della cessione del quinto</h2>
<p>La rata è quella di un piano a rate costanti: la somma, il tasso mensile ricavato dal TAEG e il numero di mesi. Il risultato si confronta con un quinto del netto, il tetto fissato da ${H.src('dpr180_5')}, insieme alla durata massima di ${H.num(AMAX(H))} anni. Ecco i conti per la somma dell’esempio:</p>
${tab(H, true)}
<h2>Il costo e il rimborso anticipato</h2>
<p>Il costo totale è la differenza tra ciò che restituisci e ciò che ricevi. Se rimborsi prima, ${H.src('tub125s')} ti riconosce una riduzione del costo totale del credito proporzionata alla durata residua, che comprende anche i costi pagati all’inizio; restano fuori le imposte e le spese pagate direttamente a un terzo. L’indennizzo per la banca deve essere giustificato da costi legati al rimborso: non supera ${H.pct(RB(H).indennizzo_oltre_anno, 0)} dell’importo rimborsato, o ${H.pct(RB(H).indennizzo_entro_anno, 1)} quando mancano ${H.num(RB(H).soglia_mesi)} mesi o meno, non supera mai gli interessi residui e non è dovuto se rimborsi l’intero debito residuo e questo non supera ${H.eur(RB(H).esente_fino)}. Per i contratti già in corso valgono le regole in vigore alla firma.</p>
<h2>Il tasso soglia</h2>
<p>La riga sulla soglia applica la formula di ${H.src('l108_2')} al tasso medio pubblicato per il trimestre. Se il TAEG che hai in mano la supera, è un segnale da far verificare, perché la legge (${H.src('cp644')}) confronta un tasso simile, calcolato senza imposte e tasse: vedi ${H.a('tassi-di-usura', 'tutti i tassi di usura')}. Le regole per chi ha già una cessione in corso sono nella pagina su ${H.a('rinnovo-cessione-quinto', 'il rinnovo della cessione')}.</p>`,
  },
  en: {
    slug: 'assignment-loan-simulator', nav: 'Simulate an amount', card: 'Start from a precise sum: instalment, cost and the shortest term possible.',
    title: 'Assignment loan simulator 2026: instalment for an amount',
    description: 'Assignment loan simulator for Italy: start from the sum you need and get the instalment, total repaid, cost and a check that it fits one fifth of pay.',
    h1: 'Assignment loan simulator: from the amount to the instalment',
    intro: 'This assignment loan simulator (simulazione cessione del quinto) works from the other end: not from the instalment, but from a precise sum. Enter the amount, the term and the APR, and see the instalment, the cost and whether it fits your fifth.',
    resume: (H) => `The simulator starts from a precise sum. It works out the fixed instalment that repays that amount over the chosen term, at the APR you enter, and compares it with your fifth. If the instalment is above one fifth of your net pay or pension, an assignment cannot fund that amount over that term: the law does not allow a higher instalment, so the sum fits only over a longer term, up to the maximum of ${H.num(AMAX(H))} years, or it does not fit. <!--ex-->The example uses ${H.eur(X(H).importo)} and Marco’s fifth, ${H.eur(QU(H), 2)}. At the average rate for assignments published for the quarter, ${H.pct(TG(H) / 100, 2)}, over ${H.num(BREVE(H) / 12)} years the instalment would be ${H.eur(rt(H, BREVE(H)), 2)}: ${rt(H, BREVE(H)) > QU(H) ? 'more than the fifth' : 'already within the fifth'}. Over ${H.num(X(H).durata / 12)} years it drops to ${H.eur(rt(H, X(H).durata), 2)}, with a total cost of ${H.eur(rt(H, X(H).durata) * X(H).durata - X(H).importo)}.<!--/ex--> The calculator also shows the quarter’s usury cap for the matching amount band: an APR above the cap is a signal to have checked.`,
    faqs: (H) => [
      { q: 'What is the shortest term at which the instalment fits the fifth?', a: `It is the first term at which the instalment falls within your fifth. For Marco, with ${H.eur(X(H).importo)} at the average rate published for the quarter, the shortest whole-year term is ${minAnni(H)} years. A shorter term costs less interest, but the instalment must still fit within the fifth: the law does not allow a higher one, and the term cannot exceed ${H.num(AMAX(H))} years.` },
      { q: 'If I pay off the assignment early, how much do I save?', a: `You are entitled to a reduction in the total cost of credit in proportion to the remaining term: it covers interest and every cost charged to you, including upfront ones; taxes are left out. The lender may ask for compensation, if justified: at most ${H.pct(RB(H).indennizzo_oltre_anno, 0)} of the amount repaid if more than ${H.num(RB(H).soglia_mesi)} months remain, ${H.pct(RB(H).indennizzo_entro_anno, 1)} otherwise, never more than the remaining interest. None if you repay the whole remaining debt and it is ${H.eur(RB(H).esente_fino)} or less.` },
      { q: 'Why does the usury cap depend on the amount borrowed?', a: `The APR does not change, the band does: the quarterly decrees split assignments into two bands, up to ${LIM(H)} and above. In the lower band the average rate is higher, and so is the cap: today ${H.pct(H.M.soglia('cessione_15', Q(H)).soglia / 100, 4)} against ${H.pct(H.M.soglia('cessione_oltre', Q(H)).soglia / 100, 4)}. The calculator picks the band from the amount you enter; near the limit look at both.` },
      { q: 'Does the simulation work for a pension assignment too?', a: 'Yes for the instalment and the cost: enter your net pension instead of your salary. On a pension, though, the amount of the minimum pension is protected, and some benefits cannot be assigned at all. For those limits there is the pension calculator, which takes the minimum into account and lists the benefits INPS excludes.' },
    ],
    body: (H) => `
<h2>How the assignment loan simulator works</h2>
<p>The instalment is that of a fixed-payment plan: the amount, the monthly rate derived from the APR and the number of months. The result is compared with one fifth of net pay, the cap set by ${H.src('dpr180_5')}, together with the maximum term of ${H.num(AMAX(H))} years. Here are the figures for the example amount:</p>
${tab(H, false)}
<h2>Cost and early repayment</h2>
<p>The total cost is the gap between what you repay and what you receive. If you repay early, ${H.src('tub125s')} gives you a reduction in the total cost of credit in proportion to the remaining term, which also covers costs paid upfront; taxes and charges paid directly to a third party are left out. The lender’s compensation must be justified by costs linked to the repayment: it cannot exceed ${H.pct(RB(H).indennizzo_oltre_anno, 0)} of the amount repaid, or ${H.pct(RB(H).indennizzo_entro_anno, 1)} when ${H.num(RB(H).soglia_mesi)} months or fewer remain, never exceeds the remaining interest, and is not due if you repay the whole remaining debt and it is ${H.eur(RB(H).esente_fino)} or less. For contracts already running, the rules in force at signing apply.</p>
<h2>The usury cap</h2>
<p>The cap line applies the formula in ${H.src('l108_2')} to the average rate published for the quarter. If the APR you hold is above it, that is a signal to have checked, because the law (${H.src('cp644')}) compares a similar rate, worked out without taxes: see ${H.a('tassi-di-usura', 'all usury rate caps')}. The rules for anyone who already has an assignment running are on the page about ${H.a('rinnovo-cessione-quinto', 'renewing the assignment')}.</p>`,
  },
});
