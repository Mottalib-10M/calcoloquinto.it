/** Rinnovo della cessione del quinto : data minima, debito residuo, somme che reste (DPR 180/1950 art. 39 ; TUB art. 125-sexies). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const X = (H: Helpers) => H.P.exemple.valeurs;
const TG = (H: Helpers) => H.M.soglia('cessione_oltre', H.M.trimestreCorrente(H.today)).tegm;
/** Art. 39 : délais (années) pour la quinquennale et la decennale, et après une extinction anticipée. */
const RIN = (H: Helpers, m: number) => H.num((H.P.quinto.rinnovo_anni as Record<string, number>)[String(m)]);
const R5 = (H: Helpers) => RIN(H, H.P.quinto.durate_statali[0]);
const R10 = (H: Helpers) => RIN(H, H.P.quinto.durate_statali[1]);
const EST = (H: Helpers) => H.num(H.P.quinto.rinnovo_dopo_estinzione_anni);
const A = (H: Helpers) => H.num(H.P.quinto.durata_max_mesi / 12);
const RB = (H: Helpers) => H.P.rimborso;
const conti = (H: Helpers) => {
  const x = X(H), i = H.M.mensileDaTaeg(TG(H)), quando = H.M.dataRinnovo(x.inizio_cessione, x.durata);
  const pagate = Math.min(x.durata, H.M.moisPleins(x.inizio_cessione, H.today) + (x.inizio_cessione <= H.today ? 1 : 0)), restanti = x.durata - pagate;
  const res = H.M.residuo(H.M.capitaleDaRata(x.rata_cessione, i, x.durata), i, x.durata, pagate);
  // TUB art. 125-sexies c. 4 : l'indennizzo ne dépasse jamais les intérêts restants (rata × mois restants − residuo).
  const ind = H.M.indennizzo(res, restanti, x.rata_cessione * restanti - res), nuovo = H.M.capitaleDaRata(H.M.quinto(x.netto), i, H.P.quinto.durata_max_mesi);
  return { quando, pagate, res, ind, nuovo, cash: Math.max(0, nuovo - res - ind), aperto: quando <= H.today };
};
const tab = (H: Helpers, it: boolean) => { const c = conti(H); return H.table(
  [it ? 'Voce' : 'Item', it ? 'Importo' : 'Amount'],
  [
    [it ? 'Rate già pagate (stima)' : 'Instalments paid (estimate)', H.num(c.pagate)],
    [it ? 'Debito residuo da estinguere' : 'Remaining debt to pay off', H.eur(c.res)],
    [it ? 'Indennizzo massimo per estinzione anticipata' : 'Maximum early repayment compensation', H.eur(c.ind)],
    [it ? `Nuova cessione di ${A(H)} anni sul quinto di oggi` : `New ${A(H)}-year assignment on today’s fifth`, H.eur(c.nuovo)],
    [it ? 'Somma che resta dopo aver estinto la vecchia cessione' : 'Sum left after paying off the old assignment', H.eur(c.cash)],
  ],
  it ? `Cessione di ${H.num(X(H).durata / 12)} anni iniziata il ${H.date(X(H).inizio_cessione)}, rata di ${H.eur(X(H).rata_cessione)}, TAEG ${H.pct(TG(H) / 100, 2)}` : `${H.num(X(H).durata / 12)}-year assignment started on ${H.date(X(H).inizio_cessione)}, instalment of ${H.eur(X(H).rata_cessione)}, APR ${H.pct(TG(H) / 100, 2)}`, ['l', 'r']); };
export default defineGuide({
  id: 'rinnovo-cessione-quinto', group: 'quinto', order: 6, tool: 'mini', mini: 'rinnovo',
  related: ['cessione-quinto-dipendenti-pubblici', 'simulazione-cessione-quinto', 'cessione-quinto-stipendio', 'delega-di-pagamento'],
  sources: ['dpr180_39', 'tub125s', 'dpr180_6'],
  it: {
    slug: 'rinnovo-cessione-quinto', nav: 'Rinnovo della cessione', card: 'Da quale data è ammesso il rinnovo e quale somma resta dopo aver chiuso il vecchio.',
    title: 'Rinnovo cessione del quinto 2026: da quando e quanto resta',
    description: 'Rinnovo della cessione del quinto: calcola la data da cui puoi rinnovare, il debito residuo da estinguere e la somma che ti resta con il nuovo contratto.',
    h1: 'Rinnovo della cessione del quinto: data e somma che resta',
    intro: 'Il rinnovo della cessione del quinto non è una seconda cessione: è un contratto nuovo che chiude quello vecchio. La legge fissa da quando è ammesso. Qui calcoli la data e la somma che resta dopo aver pagato il debito residuo.',
    resume: (H) => `L’articolo 39 del DPR 180 del 1950, scritto per i dipendenti dello Stato, vieta una nuova cessione prima che siano passati ${R5(H)} anni dall’inizio di una cessione quinquennale o ${R10(H)} anni dall’inizio di una decennale. C’è un’eccezione per chi ha estinto in anticipo prima di quei termini: può contrarne una nuova trascorso almeno ${EST(H)} anno dall’estinzione. E c’è la prima decennale, che può sostituire una quinquennale anche prima dei ${R5(H)} anni. In ogni caso il nuovo prestito deve servire prima di tutto a estinguere quello in corso, quindi la somma che ricevi è il nuovo capitale meno il debito residuo. <!--ex-->Marco ha una cessione di ${H.num(X(H).durata / 12)} anni iniziata il ${H.date(X(H).inizio_cessione)} con una rata di ${H.eur(X(H).rata_cessione)}: una nuova è ammessa dal ${H.date(conti(H).quando)}.<!--/ex--> Il calcolatore stima quante rate ha pagato, il debito residuo e una nuova cessione di ${A(H)} anni sul quinto dello stipendio di oggi, ${H.eur(H.M.quinto(X(H).netto), 2)}. Il residuo è una stima allo stesso TAEG: la cifra esatta la dà la banca nel conteggio estintivo, il documento con la somma da pagare per chiudere.`,
    faqs: (H) => [
      { q: 'Ho estinto la cessione in anticipo: quando posso farne una nuova?', a: `Dipende da quando hai estinto. L’articolo 39 vieta una nuova cessione prima di ${R5(H)} anni dall’inizio di una quinquennale o di ${R10(H)} dall’inizio di una decennale; se hai estinto in anticipo prima di quei termini, ne puoi contrarre una nuova trascorso almeno ${EST(H)} anno dall’estinzione. Il calcolatore mostra la data ordinaria, contata dalla prima rata trattenuta; in questo caso conta invece ${EST(H)} anno dalla data di chiusura.` },
      { q: 'Nel rinnovo la vecchia cessione paga un indennizzo di estinzione?', a: `Può succedere, perché il rinnovo estingue in anticipo il contratto vecchio. L’indennizzo deve essere giustificato da costi legati al rimborso e non supera ${H.pct(RB(H).indennizzo_oltre_anno, 0)} dell’importo rimborsato se mancano più di ${H.num(RB(H).soglia_mesi)} mesi alla fine, ${H.pct(RB(H).indennizzo_entro_anno, 1)} altrimenti, né gli interessi che restavano da pagare; non è dovuto se il debito residuo, rimborsato per intero, non supera ${H.eur(RB(H).esente_fino)}. Per Marco il calcolo stima al massimo ${H.eur(conti(H).ind)}. Per i contratti già in corso valgono le regole in vigore alla firma.` },
      { q: 'Il nuovo prestito si calcola sul vecchio stipendio o su quello di oggi?', a: `Su quello di oggi: la nuova cessione è un contratto a sé, con un quinto calcolato sul netto attuale. Se lo stipendio è salito, la rata massima cresce e con lei il capitale che ripaga. Per questo il calcolatore chiede il netto di oggi nel campo avanzato; per Marco è ${H.eur(X(H).netto)}, che dà una rata di ${H.eur(H.M.quinto(X(H).netto), 2)}.` },
      { q: 'Come si legge la somma che resta dopo il rinnovo?', a: 'È ciò che rimane del nuovo capitale dopo aver chiuso il debito vecchio e pagato l’eventuale indennizzo. Il costo però si misura su tutto il nuovo capitale: gli interessi corrono anche sulla parte che è servita solo a estinguere il contratto precedente. Per questo il costo totale del nuovo prestito va letto accanto alla somma che resta in mano, non accanto all’intero capitale.' },
    ],
    body: (H) => `
<h2>Rinnovo della cessione del quinto: i tempi di legge</h2>
<p>Le scadenze sono in ${H.src('dpr180_39')}: ${R5(H)} anni dall’inizio per la quinquennale, ${R10(H)} per la decennale; dopo un’estinzione anticipata avvenuta prima di quei termini, almeno ${EST(H)} anno dall’estinzione. La prima decennale può prendere il posto di una quinquennale senza attendere i ${R5(H)} anni, fermo l’obbligo di estinguere la precedente. Queste due durate sono quelle che ${H.src('dpr180_6')} prevede per i dipendenti delle amministrazioni dello Stato: la scelta tra le due conta anche per il rinnovo successivo, come mostra ${H.a('cessione-quinto-dipendenti-pubblici', 'il confronto tra le due durate')}.</p>
<h2>I conti del rinnovo di Marco</h2>
<p>${conti(H).aperto ? `Il termine dei ${RIN(H, X(H).durata)} anni è passato: per Marco una nuova cessione è ammessa già dal ${H.date(conti(H).quando)}.` : `Per Marco una nuova cessione è ammessa dal ${H.date(conti(H).quando)}.`} La tabella stima il debito residuo a oggi con lo stesso TAEG del nuovo contratto e una nuova cessione di ${A(H)} anni sul quinto attuale.</p>
${tab(H, true)}
<h2>Estinzione e indennizzo</h2>
<p>Estinguere il vecchio contratto dà diritto a una riduzione del suo costo totale proporzionata alla durata residua, che comprende anche i costi pagati all’inizio ed esclude le imposte, come prevede ${H.src('tub125s')}. La tabella conta l’indennizzo massimo previsto dalla stessa norma. Rata e costo di una somma precisa sono nella pagina con ${H.a('simulazione-cessione-quinto', 'la simulazione per importo')}.</p>`,
  },
  en: {
    slug: 'renewing-an-assignment', nav: 'Renewing an assignment', card: 'From what date renewal is allowed and what sum is left after closing the old one.',
    title: 'Renewing a salary assignment 2026: when and how much',
    description: 'Renewing a salary assignment in Italy: work out the date from which you can renew, the remaining debt to pay off and the sum left with the new contract.',
    h1: 'Renewing a salary assignment: date and sum left',
    intro: 'Renewing a salary assignment (rinnovo della cessione del quinto) is not a second assignment: it is a new contract that closes the old one. The law sets when it is allowed. Here you work out the date and the sum left after paying off the remaining debt.',
    resume: (H) => `Article 39 of Presidential Decree 180 of 1950, written for state employees, bars a new assignment before ${R5(H)} years have passed since the start of a five-year assignment, or ${R10(H)} years since the start of a ten-year one. There is an exception for anyone who paid off early before those periods: a new one can be taken once at least ${EST(H)} year has passed since the payoff. And there is the first ten-year assignment, which can replace a five-year one even before the ${R5(H)} years. In every case the new loan must first pay off the current one, so the sum you receive is the new capital minus the remaining debt. <!--ex-->Marco has a ${H.num(X(H).durata / 12)}-year assignment that started on ${H.date(X(H).inizio_cessione)} with an instalment of ${H.eur(X(H).rata_cessione)}: a new one is allowed from ${H.date(conti(H).quando)}.<!--/ex--> The calculator estimates how many instalments he has paid, the remaining debt and a new ${A(H)}-year assignment on the fifth of today’s pay, ${H.eur(H.M.quinto(X(H).netto), 2)}. The remaining debt is an estimate at the same APR: the exact figure comes from the lender’s payoff statement, the document with the sum needed to close.`,
    faqs: (H) => [
      { q: 'I paid off my assignment early: when can I take a new one?', a: `It depends on when you paid it off. Article 39 bars a new assignment before ${R5(H)} years from the start of a five-year one or ${R10(H)} from the start of a ten-year one; if you paid off early before those periods, you can take a new one once at least ${EST(H)} year has passed since the payoff. The calculator shows the ordinary date, counted from the first instalment deducted; in this case count ${EST(H)} year from the closing date instead.` },
      { q: 'On renewal, is there compensation for closing the old assignment?', a: `It can happen, because renewal pays off the old contract early. The compensation must be justified by costs linked to the repayment and cannot exceed ${H.pct(RB(H).indennizzo_oltre_anno, 0)} of the amount repaid if more than ${H.num(RB(H).soglia_mesi)} months are left, ${H.pct(RB(H).indennizzo_entro_anno, 1)} otherwise, nor the interest still to be paid; it is not due if the remaining debt, repaid in full, is ${H.eur(RB(H).esente_fino)} or less. For Marco the estimate is at most ${H.eur(conti(H).ind)}. For contracts already running, the rules in force at signing apply.` },
      { q: 'Is the new loan based on my old pay or today’s?', a: `Today’s: the new assignment is a contract in its own right, with a fifth worked out on current net pay. If your pay has gone up, the maximum instalment grows and the capital it repays with it. That is why the calculator asks for today’s net pay in the advanced field; for Marco it is ${H.eur(X(H).netto)}, giving an instalment of ${H.eur(H.M.quinto(X(H).netto), 2)}.` },
      { q: 'How should I read the sum left after a renewal?', a: 'It is what remains of the new capital after closing the old debt and paying any compensation. The cost, though, is measured on the whole new capital: interest also runs on the part that only served to pay off the previous contract. That is why the total cost of the new loan should be read next to the sum left in hand, not next to the full capital.' },
    ],
    body: (H) => `
<h2>Renewing a salary assignment: the legal timing</h2>
<p>The periods are in ${H.src('dpr180_39')}: ${R5(H)} years from the start for a five-year assignment, ${R10(H)} for a ten-year one; after an early payoff made before those periods, at least ${EST(H)} year from the payoff. A first ten-year assignment can take the place of a five-year one without waiting the ${R5(H)} years, and the duty to pay off the previous one remains. These two terms are the ones ${H.src('dpr180_6')} provides for employees of state administrations: the choice between them also shapes the next renewal, as ${H.a('cessione-quinto-dipendenti-pubblici', 'the comparison of the two terms')} shows.</p>
<h2>The figures for Marco’s renewal</h2>
<p>${conti(H).aperto ? `The ${RIN(H, X(H).durata)}-year period has passed: for Marco a new assignment is allowed from ${H.date(conti(H).quando)}.` : `For Marco a new assignment is allowed from ${H.date(conti(H).quando)}.`} The table estimates the remaining debt to date at the same APR as the new contract, and a new ${A(H)}-year assignment on today’s fifth.</p>
${tab(H, false)}
<h2>Payoff and compensation</h2>
<p>Paying off the old contract entitles you to a reduction in its total cost in proportion to the remaining term, which also covers costs paid upfront and leaves out taxes, as ${H.src('tub125s')} provides. The table counts the maximum compensation allowed by the same provision. The instalment and cost of a precise sum are on the page with ${H.a('simulazione-cessione-quinto', 'the simulation by amount')}.</p>`,
  },
});
