/** Rinnovo della cessione del quinto : data minima, debito residuo, liquidità netta (DPR 180/1950 art. 39 ; TUB art. 125-sexies). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const X = (H: Helpers) => H.P.exemple.valeurs;
const TG = (H: Helpers) => H.M.soglia('cessione_oltre', H.M.trimestreCorrente(H.today)).tegm;
const conti = (H: Helpers) => {
  const x = X(H), i = H.M.mensileDaTaeg(TG(H)), quando = H.M.dataRinnovo(x.inizio_cessione, x.durata);
  const pagate = Math.min(x.durata, H.M.moisPleins(x.inizio_cessione, H.today) + (x.inizio_cessione <= H.today ? 1 : 0));
  const res = H.M.residuo(H.M.capitaleDaRata(x.rata_cessione, i, x.durata), i, x.durata, pagate);
  const ind = H.M.indennizzo(res, x.durata - pagate), nuovo = H.M.capitaleDaRata(H.M.quinto(x.netto), i, H.P.quinto.durata_max_mesi);
  return { quando, pagate, res, ind, nuovo, cash: Math.max(0, nuovo - res - ind), aperto: quando <= H.today };
};
const tab = (H: Helpers, it: boolean) => { const c = conti(H); return H.table(
  [it ? 'Voce' : 'Item', it ? 'Importo' : 'Amount'],
  [
    [it ? 'Rate già pagate (stima)' : 'Instalments paid (estimate)', H.num(c.pagate)],
    [it ? 'Debito residuo da estinguere' : 'Remaining debt to pay off', H.eur(c.res)],
    [it ? 'Indennizzo per estinzione anticipata' : 'Early repayment compensation', H.eur(c.ind)],
    [it ? 'Nuova decennale sul quinto di oggi' : 'New ten-year loan on today’s fifth', H.eur(c.nuovo)],
    [it ? 'Liquidità che resta a Marco' : 'Cash left to Marco', H.eur(c.cash)],
  ],
  it ? `Cessione decennale iniziata il ${H.date(X(H).inizio_cessione)}, rata di ${H.eur(X(H).rata_cessione)}, TAEG ${H.pct(TG(H) / 100, 2)}` : `Ten-year assignment started on ${H.date(X(H).inizio_cessione)}, instalment of ${H.eur(X(H).rata_cessione)}, APR ${H.pct(TG(H) / 100, 2)}`, ['l', 'r']); };
export default defineGuide({
  id: 'rinnovo-cessione-quinto', group: 'quinto', order: 6, tool: 'mini', mini: 'rinnovo',
  related: ['cessione-quinto-dipendenti-pubblici', 'simulazione-cessione-quinto', 'cessione-quinto-stipendio', 'delega-di-pagamento'],
  sources: ['dpr180_39', 'tub125s', 'dpr180_6'],
  it: {
    slug: 'rinnovo-cessione-quinto', nav: 'Rinnovo della cessione', card: 'Da quale data puoi rinnovare e quanta liquidità ti resta dopo aver chiuso il vecchio.',
    title: 'Rinnovo cessione del quinto 2026: da quando e quanto incassi',
    description: 'Rinnovo della cessione del quinto: calcola la data da cui puoi rinnovare, il debito residuo da estinguere e la liquidità che ti resta con il nuovo contratto.',
    h1: 'Rinnovo della cessione del quinto: data e liquidità',
    intro: 'Il rinnovo della cessione del quinto non è una seconda cessione: è un contratto nuovo che chiude quello vecchio. La legge fissa da quando è possibile. Qui calcoli la data e quanto ti resta davvero dopo aver pagato il debito residuo.',
    resume: (H) => `Chi ha una cessione in corso non può aggiungerne un’altra sullo stesso stipendio, ma può rinnovarla. L’articolo 39 del DPR 180 del 1950 fissa i tempi: una quinquennale si rinnova dopo due anni, una decennale dopo quattro. Se hai estinto la cessione in anticipo, devi aspettare un anno prima di cederne una nuova. Fa eccezione la prima decennale, che può sostituire una quinquennale in qualsiasi momento. In ogni caso il nuovo prestito deve servire prima di tutto a estinguere quello in corso, quindi la somma che ricevi è il nuovo capitale meno il debito residuo. Marco ha una decennale iniziata il ${H.date(X(H).inizio_cessione)} con una rata di ${H.eur(X(H).rata_cessione)}: può rinnovare dal ${H.date(conti(H).quando)}. Il calcolatore stima quante rate ha pagato, il debito residuo e la nuova decennale sul quinto dello stipendio di oggi, ${H.eur(H.M.quinto(X(H).netto), 2)}. Il residuo è una stima allo stesso TAEG: la cifra esatta la dà la banca nel conteggio estintivo.`,
    faqs: (H) => [
      { q: 'Ho estinto la cessione in anticipo: quando posso farne una nuova?', a: 'Dopo un anno dall’estinzione. È un termine a parte rispetto a quelli ordinari del rinnovo, due anni per la quinquennale e quattro per la decennale. Il calcolatore mostra la data ordinaria del rinnovo partendo dalla prima rata trattenuta; se hai già estinto, conta un anno dalla data di chiusura.' },
      { q: 'Nel rinnovo la vecchia cessione paga un indennizzo di estinzione?', a: `Può succedere, perché il rinnovo estingue in anticipo il contratto vecchio. L’indennizzo non supera l’1% del debito rimborsato se manca più di un anno alla fine, lo 0,5% se manca meno, e non è dovuto se il residuo non supera ${H.eur(H.P.rimborso.esente_fino)}. Per Marco il calcolo stima ${H.eur(conti(H).ind)}.` },
      { q: 'Il nuovo prestito si calcola sul vecchio stipendio o su quello di oggi?', a: `Su quello di oggi: la nuova cessione è un contratto a sé, con un quinto calcolato sul netto attuale. Se lo stipendio è salito, la rata può crescere e con lei il capitale. Per questo il calcolatore chiede il netto di oggi nel campo avanzato; per Marco è ${H.eur(X(H).netto)}, che dà una rata di ${H.eur(H.M.quinto(X(H).netto), 2)}.` },
      { q: 'Quanto vale davvero la liquidità del rinnovo?', a: 'È ciò che resta dopo aver chiuso il debito vecchio, ma il costo va guardato su tutto il nuovo capitale: paghi interessi anche sulla parte che è servita solo a estinguere il contratto precedente. Confronta il costo totale del nuovo prestito con la somma che ricevi in mano, non con l’intero capitale.' },
    ],
    body: (H) => `
<h2>Rinnovo della cessione del quinto: i tempi di legge</h2>
<p>Le scadenze sono in ${H.src('dpr180_39')}: due anni per la quinquennale, quattro per la decennale, un anno dopo un’estinzione anticipata. La prima decennale può prendere il posto di una quinquennale senza attesa. Per i dipendenti pubblici, che hanno solo queste due durate per ${H.src('dpr180_6')}, la scelta tra le due conta anche per il rinnovo successivo, come mostra ${H.a('cessione-quinto-dipendenti-pubblici', 'il confronto tra cinque e dieci anni')}.</p>
<h2>I conti del rinnovo di Marco</h2>
<p>${conti(H).aperto ? `Il termine dei quattro anni è passato: Marco può rinnovare già dal ${H.date(conti(H).quando)}.` : `Marco dovrà aspettare il ${H.date(conti(H).quando)}.`} La tabella stima il debito residuo a oggi con lo stesso TAEG del nuovo contratto e la nuova decennale sul quinto attuale.</p>
${tab(H, true)}
<h2>Estinzione e indennizzo</h2>
<p>Estinguere il vecchio contratto riduce il suo costo degli interessi e dei costi legati alla durata residua, come prevede ${H.src('tub125s')}. Per sapere quanto ti costerebbe un nuovo importo preciso, usa ${H.a('simulazione-cessione-quinto', 'la simulazione per importo')}.</p>`,
  },
  en: {
    slug: 'renewing-an-assignment', nav: 'Renewing an assignment', card: 'When you can renew and how much cash is left after closing the old one.',
    title: 'Renewing a salary assignment 2026: when and how much',
    description: 'Renewing a salary assignment in Italy: work out the date from which you can renew, the remaining debt to pay off and the cash left with the new contract.',
    h1: 'Renewing a salary assignment: date and cash in hand',
    intro: 'Renewing a salary assignment (rinnovo della cessione del quinto) is not a second assignment: it is a new contract that closes the old one. The law sets when it is allowed. Here you work out the date and what you really keep after paying off the remaining debt.',
    resume: (H) => `If you have an assignment running, you cannot add another on the same salary, but you can renew it. Article 39 of Presidential Decree 180 of 1950 sets the timing: a five-year assignment can be renewed after two years, a ten-year one after four. If you paid off the assignment early, you must wait a year before taking a new one. The exception is your first ten-year assignment, which can replace a five-year one at any time. In every case the new loan must first pay off the current one, so the sum you receive is the new capital minus the remaining debt. Marco has a ten-year assignment that started on ${H.date(X(H).inizio_cessione)} with an instalment of ${H.eur(X(H).rata_cessione)}: he can renew from ${H.date(conti(H).quando)}. The calculator estimates how many instalments he has paid, the remaining debt and a new ten-year loan on the fifth of today’s pay, ${H.eur(H.M.quinto(X(H).netto), 2)}. The remaining debt is an estimate at the same APR: the exact figure comes from the lender’s payoff statement.`,
    faqs: (H) => [
      { q: 'I paid off my assignment early: when can I take a new one?', a: 'One year after paying it off. It is a separate period from the ordinary renewal ones, two years for a five-year assignment and four for a ten-year one. The calculator shows the ordinary renewal date counted from the first instalment deducted; if you have already paid off, count one year from the closing date.' },
      { q: 'On renewal, is there compensation for closing the old assignment?', a: `It can happen, because renewal pays off the old contract early. The compensation cannot exceed 1% of the debt repaid if more than a year is left, 0.5% if less, and is not due if the remaining debt is no more than ${H.eur(H.P.rimborso.esente_fino)}. For Marco the estimate is ${H.eur(conti(H).ind)}.` },
      { q: 'Is the new loan based on my old pay or today’s?', a: `Today’s: the new assignment is a contract in its own right, with a fifth worked out on current net pay. If your pay has gone up, the instalment can grow and the capital with it. That is why the calculator asks for today’s net pay in the advanced field; for Marco it is ${H.eur(X(H).netto)}, giving an instalment of ${H.eur(H.M.quinto(X(H).netto), 2)}.` },
      { q: 'What is the cash from a renewal really worth?', a: 'It is what is left after closing the old debt, but the cost should be judged on the whole new capital: you pay interest on the part that only served to pay off the previous contract too. Compare the total cost of the new loan with the cash you receive, not with the full capital.' },
    ],
    body: (H) => `
<h2>Renewing a salary assignment: the legal timing</h2>
<p>The deadlines are in ${H.src('dpr180_39')}: two years for a five-year assignment, four for a ten-year one, one year after an early payoff. Your first ten-year assignment can take the place of a five-year one with no wait. For public employees, who only have these two terms under ${H.src('dpr180_6')}, the choice between them also shapes the next renewal, as ${H.a('cessione-quinto-dipendenti-pubblici', 'the five-or-ten-year comparison')} shows.</p>
<h2>The figures for Marco’s renewal</h2>
<p>${conti(H).aperto ? `The four-year period has passed: Marco can renew from ${H.date(conti(H).quando)}.` : `Marco will have to wait until ${H.date(conti(H).quando)}.`} The table estimates the remaining debt to date at the same APR as the new contract, and the new ten-year loan on today’s fifth.</p>
${tab(H, false)}
<h2>Payoff and compensation</h2>
<p>Paying off the old contract cuts its cost by the interest and charges tied to the remaining term, as ${H.src('tub125s')} provides. To see what a precise new amount would cost you, use ${H.a('simulazione-cessione-quinto', 'the simulation by amount')}.</p>`,
  },
});
