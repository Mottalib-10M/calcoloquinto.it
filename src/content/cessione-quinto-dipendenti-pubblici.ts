/** Cessione del quinto dei dipendenti delle amministrazioni dello Stato : quinquennale o decennale (DPR 180/1950 artt. 1, 5, 6, 39, 52). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const N = (H: Helpers) => H.P.exemple.valeurs.netto;
const TG = (H: Helpers) => H.M.soglia('cessione_oltre', H.M.trimestreCorrente(H.today)).tegm;
const R = (H: Helpers) => H.M.quinto(N(H));
/** Art. 6 : les deux durées (mois) ; art. 39 : délais de rinnovo (années). */
const M5 = (H: Helpers) => H.P.quinto.durate_statali[0];
const M10 = (H: Helpers) => H.P.quinto.durate_statali[1];
const A5 = (H: Helpers) => H.num(M5(H) / 12);
const A10 = (H: Helpers) => H.num(M10(H) / 12);
const RIN = (H: Helpers, m: number) => H.num((H.P.quinto.rinnovo_anni as Record<string, number>)[String(m)]);
const cap = (H: Helpers, m: number) => H.M.capitaleDaRata(R(H), H.M.mensileDaTaeg(TG(H)), m);
const costo = (H: Helpers, m: number) => R(H) * m - cap(H, m);
const tab = (H: Helpers, it: boolean) => H.table(
  ['', it ? `Quinquennale (${A5(H)} anni)` : `${A5(H)}-year`, it ? `Decennale (${A10(H)} anni)` : `${A10(H)}-year`],
  [
    [it ? 'Rata mensile' : 'Monthly instalment', H.eur(R(H), 2), H.eur(R(H), 2)],
    [it ? 'Costo del credito' : 'Cost of credit', H.eur(costo(H, M5(H))), H.eur(costo(H, M10(H)))],
    [it ? 'Capitale che la rata ripaga' : 'Amount the instalment repays', H.eur(cap(H, M5(H))), H.eur(cap(H, M10(H)))],
    [it ? 'Totale delle rate' : 'Total of instalments', H.eur(R(H) * M5(H)), H.eur(R(H) * M10(H))],
    [it ? 'Nuova cessione ammessa dopo' : 'New assignment allowed after', it ? `${RIN(H, M5(H))} anni` : `${RIN(H, M5(H))} years`, it ? `${RIN(H, M10(H))} anni` : `${RIN(H, M10(H))} years`],
  ],
  it ? `Marco, ${H.eur(N(H))} netti, TAEG ${H.pct(TG(H) / 100, 2)} su entrambe le durate` : `Marco, ${H.eur(N(H))} net, APR ${H.pct(TG(H) / 100, 2)} on both terms`, ['l', 'r', 'r']);
export default defineGuide({
  id: 'cessione-quinto-dipendenti-pubblici', group: 'quinto', order: 3, tool: 'mini', mini: 'statali',
  related: ['rinnovo-cessione-quinto', 'cessione-quinto-stipendio', 'delega-di-pagamento', 'simulazione-cessione-quinto'],
  sources: ['dpr180_5', 'dpr180_6', 'dpr180_39', 'dpr180_1', 'dpr180_52'],
  it: {
    slug: 'cessione-quinto-dipendenti-pubblici', nav: 'Statali: 5 o 10 anni', card: 'Quinquennale o decennale: quanto costa in più e quanto capitale in più.',
    title: 'Cessione del quinto dipendenti pubblici 2026: 5 o 10 anni',
    description: 'Cessione del quinto per dipendenti pubblici: confronta la quinquennale e la decennale con la stessa rata, capitale ottenuto, costo totale e tempi di rinnovo.',
    h1: 'Cessione del quinto dei dipendenti pubblici: cinque o dieci anni',
    intro: (H) => `Nella cessione del quinto per dipendenti pubblici la durata conta: per chi lavora nelle amministrazioni dello Stato la legge prevede ${A5(H)} o ${A10(H)} anni. La rata resta la stessa, cambiano il capitale e il costo. Il calcolatore li mette uno accanto all’altro.`,
    resume: (H) => `Per chi lavora in un’amministrazione dello Stato, la cessione del quinto ha due durate: ${A5(H)} anni, cioè ${H.num(M5(H))} rate, oppure ${A10(H)} anni. Lo dice l’articolo 6 del DPR 180 del 1950, che fa salvi i casi dei suoi articoli 13 e 23, mentre l’articolo 5 fissa la rata massima a un quinto dello stipendio netto. Per gli altri enti pubblici questa pagina non afferma la stessa regola, perché l’articolo 6 nomina solo le amministrazioni dello Stato. Poiché la rata è al massimo il quinto, la durata decide quanto capitale quella rata ripaga e quanto costa. <!--ex-->Marco, statale con ${H.eur(N(H))} netti, cede ${H.eur(R(H), 2)} al mese. Al tasso medio delle cessioni pubblicato per il trimestre, ${H.pct(TG(H) / 100, 2)}, la quinquennale ripaga ${H.eur(cap(H, M5(H)))} e la decennale ${H.eur(cap(H, M10(H)))}: ${H.eur(cap(H, M10(H)) - cap(H, M5(H)))} in più, ma il costo del credito passa da ${H.eur(costo(H, M5(H)))} a ${H.eur(costo(H, M10(H)))}.<!--/ex--> La durata incide anche sul rinnovo: una nuova cessione è ammessa dopo ${RIN(H, M5(H))} anni dall’inizio della quinquennale, dopo ${RIN(H, M10(H))} dall’inizio della decennale.`,
    faqs: (H) => [
      { q: 'Uno statale può scegliere una cessione di sette anni?', a: `Per i dipendenti delle amministrazioni dello Stato l’articolo 6 del DPR 180 del 1950 parla di periodi di ${A5(H)} o di ${A10(H)} anni, e fa salvi i casi regolati dai suoi articoli 13 e 23, che questa pagina non tratta. Un piano di sette anni non è tra le durate dell’articolo 6. Tra le due previste, quella lunga ripaga più capitale; quella breve costa meno ma ripaga meno.` },
      { q: 'Perché la decennale costa più del doppio della quinquennale?', a: `Perché paghi il doppio delle rate ma il capitale non raddoppia: ogni rata in più porta interessi su un debito che resta aperto più a lungo. Per Marco il capitale cresce di ${H.eur(cap(H, M10(H)) - cap(H, M5(H)))}, mentre il costo cresce di ${H.eur(costo(H, M10(H)) - costo(H, M5(H)))}. Il rapporto peggiora quando il TAEG, il costo annuo del prestito, sale.` },
      { q: 'Con una quinquennale in corso posso passare subito a una decennale?', a: `Sì. L’articolo 39 ammette la cessione decennale anche prima che siano passati ${RIN(H, M5(H))} anni dall’inizio di una quinquennale, quando la decennale si fa per la prima volta, e resta l’obbligo di estinguere la cessione precedente. La somma che ricevi è quindi la differenza: il nuovo capitale meno il debito residuo e gli eventuali costi di estinzione del vecchio contratto.` },
      { q: 'Il TFS di uno statale si può cedere insieme allo stipendio?', a: 'No, non prima della cessazione del rapporto di lavoro e del relativo rapporto previdenziale: fino a quella data il TFS, il trattamento di fine servizio, non si può cedere. Lo dice l’articolo 1 del DPR 180 del 1950. Il TFR, trattamento di fine rapporto, segue un’altra regola: per i dipendenti indicati dall’articolo 52 la legge dice che alla sua cessione non si applica il limite del quinto.' },
    ],
    body: (H) => `
<h2>Cessione del quinto per dipendenti pubblici: le due durate degli statali</h2>
<p>La regola generale di ${H.src('dpr180_5')} fissa un quinto dello stipendio e un massimo di ${H.num(H.P.quinto.durata_max_mesi / 12)} anni. Per le amministrazioni dello Stato ${H.src('dpr180_6')} prevede periodi di ${A5(H)} o di ${A10(H)} anni, salvi i casi dei suoi articoli 13 e 23. Il confronto per Marco, con lo stesso TAEG sulle due durate:</p>
${tab(H, true)}
<h2>Come leggere il confronto</h2>
<p>La durata lunga non ha un tasso più basso per natura: il TAEG di un’offerta può cambiare con la durata, mentre il calcolatore applica lo stesso tasso a entrambe. Guarda tre righe: il costo in più, il capitale in più e il tempo che deve passare prima di un rinnovo. Con una decennale una nuova cessione è ammessa dopo ${RIN(H, M10(H))} anni dall’inizio, con una quinquennale dopo ${RIN(H, M5(H))} (${H.src('dpr180_39')}).</p>
<h2>TFS, TFR e altre pagine</h2>
<p>Il TFS non si può cedere fino alla cessazione del rapporto di lavoro e del relativo rapporto previdenziale (${H.src('dpr180_1')}); per il TFR dei dipendenti indicati da ${H.src('dpr180_52')} non vale il limite del quinto. Il TAEG di un’offerta si confronta con la soglia della categoria cessione nel trimestre della firma, nella pagina con ${H.a('tassi-di-usura', 'i tassi di usura')}: un TAEG sopra la soglia è un segnale da far verificare. Per una cessione già in corso, ${H.a('rinnovo-cessione-quinto', 'il calcolo del rinnovo')} indica da quale data una nuova è ammessa e quale somma resta dopo aver estinto la vecchia. I prestiti diretti dell’INPS per gli iscritti alla Gestione unitaria sono descritti nella pagina su ${H.a('prestito-dipendenti-pubblici', 'il prestito per dipendenti pubblici')}.</p>`,
  },
  en: {
    slug: 'public-employee-assignment', nav: 'Public sector: 5 or 10 years', card: 'Five-year or ten-year term: how much more it costs and how much more it raises.',
    title: 'Public employee salary assignment 2026: 5 or 10 years',
    description: 'Salary assignment for Italian public employees: compare the five-year and ten-year terms on the same instalment, with amount raised, cost and renewal dates.',
    h1: 'Public employee salary assignment: five or ten years',
    intro: (H) => `For a public employee salary assignment (cessione del quinto) the term matters: for staff of state administrations the law provides for ${A5(H)} or ${A10(H)} years. The instalment stays the same; the amount and the cost change. The calculator puts them side by side.`,
    resume: (H) => `For anyone working for an Italian state administration, a salary assignment has two terms: ${A5(H)} years, that is ${H.num(M5(H))} instalments, or ${A10(H)} years. That is article 6 of Presidential Decree 180 of 1950, which reserves the cases in its articles 13 and 23, while article 5 caps the instalment at one fifth of net pay. For other public bodies this page does not assert the same rule, because article 6 names state administrations only. Since the instalment is at most the fifth, the term decides how much capital that instalment repays and what it costs. <!--ex-->Marco, a civil servant on ${H.eur(N(H))} net, assigns ${H.eur(R(H), 2)} a month. At the average rate for assignments published for the quarter, ${H.pct(TG(H) / 100, 2)}, the five-year term repays ${H.eur(cap(H, M5(H)))} and the ten-year term ${H.eur(cap(H, M10(H)))}: ${H.eur(cap(H, M10(H)) - cap(H, M5(H)))} more, but the cost of credit rises from ${H.eur(costo(H, M5(H)))} to ${H.eur(costo(H, M10(H)))}.<!--/ex--> The term also affects renewal: a new assignment is allowed ${RIN(H, M5(H))} years after the start of a five-year one, ${RIN(H, M10(H))} after the start of a ten-year one.`,
    faqs: (H) => [
      { q: 'Can a civil servant choose a seven-year assignment?', a: `For employees of state administrations article 6 of Presidential Decree 180 of 1950 speaks of periods of ${A5(H)} or ${A10(H)} years, and reserves the cases governed by its articles 13 and 23, which this page does not cover. A seven-year plan is not among the terms in article 6. Of the two provided, the long one repays more capital; the short one costs less but repays less.` },
      { q: 'Why does the ten-year term cost more than twice the five-year one?', a: `Because you pay twice as many instalments but the capital does not double: every extra instalment carries interest on a debt that stays open longer. For Marco the capital grows by ${H.eur(cap(H, M10(H)) - cap(H, M5(H)))}, while the cost grows by ${H.eur(costo(H, M10(H)) - costo(H, M5(H)))}. The ratio gets worse as the APR, the yearly cost of the loan, rises.` },
      { q: 'With a five-year assignment running, can I switch to ten years straight away?', a: `Yes. Article 39 allows a ten-year assignment even before ${RIN(H, M5(H))} years have passed since the start of a five-year one, when the ten-year assignment is taken for the first time, and the duty to pay off the previous assignment remains. The sum you receive is therefore the difference: the new capital minus the remaining debt and any payoff costs on the old contract.` },
      { q: 'Can a civil servant assign the end-of-service allowance too?', a: 'No, not before the employment and the related pension relationship end: until then the end-of-service allowance (TFS, trattamento di fine servizio) cannot be assigned. That is article 1 of Presidential Decree 180 of 1950. Severance pay (TFR, trattamento di fine rapporto) follows a different rule: for the employees named in article 52 the law says the one-fifth limit does not apply to its assignment.' },
    ],
    body: (H) => `
<h2>Public employee salary assignment: the two terms for state staff</h2>
<p>The general rule in ${H.src('dpr180_5')} sets one fifth of pay and a maximum of ${H.num(H.P.quinto.durata_max_mesi / 12)} years. For state administrations ${H.src('dpr180_6')} provides for periods of ${A5(H)} or ${A10(H)} years, subject to the cases in its articles 13 and 23. Here is the comparison for Marco, with the same APR on both terms:</p>
${tab(H, false)}
<h2>How to read the comparison</h2>
<p>The long term does not carry a lower rate by nature: the APR of an offer can change with the term, while the calculator applies the same rate to both. Look at three lines: the extra cost, the extra capital and the time that must pass before a renewal. With a ten-year assignment a new one is allowed ${RIN(H, M10(H))} years after the start, with a five-year one after ${RIN(H, M5(H))} (${H.src('dpr180_39')}).</p>
<h2>TFS, TFR and other pages</h2>
<p>The end-of-service allowance (TFS) cannot be assigned until the employment and the related pension relationship end (${H.src('dpr180_1')}); for the severance pay (TFR) of the employees named in ${H.src('dpr180_52')} the one-fifth limit does not apply. The APR of an offer is compared with the cap for the assignment category in the quarter of signing, on the page with ${H.a('tassi-di-usura', 'the usury rate caps')}: an APR above the cap is a signal to have checked. For an assignment already running, ${H.a('rinnovo-cessione-quinto', 'the renewal calculator')} shows from what date a new one is allowed and what sum is left after paying off the old one. The direct INPS loans for members of the Gestione unitaria are described on the page about ${H.a('prestito-dipendenti-pubblici', 'the public employee loan')}.</p>`,
  },
});
