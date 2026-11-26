/** Cessione del quinto dei dipendenti pubblici : quinquennale o decennale (DPR 180/1950 artt. 5, 6, 39). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const N = (H: Helpers) => H.P.exemple.valeurs.netto;
const TG = (H: Helpers) => H.M.soglia('cessione_oltre', H.M.trimestreCorrente(H.today)).tegm;
const R = (H: Helpers) => H.M.quinto(N(H));
const [M5, M10] = [5 * 12, 10 * 12];
const cap = (H: Helpers, m: number) => H.M.capitaleDaRata(R(H), H.M.mensileDaTaeg(TG(H)), m);
const costo = (H: Helpers, m: number) => R(H) * m - cap(H, m);
const tab = (H: Helpers, it: boolean) => H.table(
  ['', it ? 'Quinquennale (5 anni)' : 'Five-year', it ? 'Decennale (10 anni)' : 'Ten-year'],
  [
    [it ? 'Rata mensile' : 'Monthly instalment', H.eur(R(H), 2), H.eur(R(H), 2)],
    [it ? 'Capitale ottenuto' : 'Amount raised', H.eur(cap(H, M5)), H.eur(cap(H, M10))],
    [it ? 'Totale delle rate' : 'Total of instalments', H.eur(R(H) * M5), H.eur(R(H) * M10)],
    [it ? 'Costo del credito' : 'Cost of credit', H.eur(costo(H, M5)), H.eur(costo(H, M10))],
    [it ? 'Rinnovo possibile dopo' : 'Renewal possible after', it ? '2 anni' : '2 years', it ? '4 anni' : '4 years'],
  ],
  it ? `Marco, ${H.eur(N(H))} netti, TAEG ${H.pct(TG(H) / 100, 2)} su entrambe le durate` : `Marco, ${H.eur(N(H))} net, APR ${H.pct(TG(H) / 100, 2)} on both terms`, ['l', 'r', 'r']);
export default defineGuide({
  id: 'cessione-quinto-dipendenti-pubblici', group: 'quinto', order: 3, tool: 'mini', mini: 'statali',
  related: ['rinnovo-cessione-quinto', 'cessione-quinto-stipendio', 'delega-di-pagamento', 'simulazione-cessione-quinto'],
  sources: ['dpr180_5', 'dpr180_6', 'dpr180_39'],
  it: {
    slug: 'cessione-quinto-dipendenti-pubblici', nav: 'Statali: 5 o 10 anni', card: 'Quinquennale o decennale: quanto ottieni in più e quanto costa in più.',
    title: 'Cessione del quinto dipendenti pubblici 2026: 5 o 10 anni',
    description: 'Cessione del quinto per dipendenti pubblici: confronta la quinquennale e la decennale con la stessa rata, capitale ottenuto, costo totale e tempi di rinnovo.',
    h1: 'Cessione del quinto dei dipendenti pubblici: cinque o dieci anni',
    intro: 'Nella cessione del quinto per dipendenti pubblici la legge non lascia scegliere una durata qualsiasi: solo cinque o dieci anni. La rata resta la stessa, cambiano il capitale e il costo. Il calcolatore li mette uno accanto all’altro.',
    resume: (H) => `Per chi lavora per lo Stato o per un ente pubblico, la cessione del quinto ha due sole durate possibili: cinque anni, cioè sessanta rate, oppure dieci anni. Lo dice l’articolo 6 del DPR 180 del 1950, mentre l’articolo 5 fissa la rata massima a un quinto dello stipendio netto. Poiché la rata è sempre il quinto, la scelta della durata decide quanto capitale ottieni e quanto lo paghi. Marco, statale con ${H.eur(N(H))} netti, cede ${H.eur(R(H), 2)} al mese. Al TAEG medio delle cessioni del trimestre, ${H.pct(TG(H) / 100, 2)}, la quinquennale gli porta ${H.eur(cap(H, M5))} e la decennale ${H.eur(cap(H, M10))}: ${H.eur(cap(H, M10) - cap(H, M5))} in più, ma il costo del credito passa da ${H.eur(costo(H, M5))} a ${H.eur(costo(H, M10))}. La durata incide anche sul rinnovo: la quinquennale si può rinnovare dopo due anni, la decennale dopo quattro. Se la banca applica un tasso diverso ai cinque anni, inseriscilo nel campo avanzato.`,
    faqs: (H) => [
      { q: 'Uno statale può scegliere una cessione di sette anni?', a: 'No. Per i dipendenti dello Stato e degli enti pubblici la legge ammette solo due durate: cinque o dieci anni. Un piano di sette anni non è previsto. Se ti serve una somma intermedia, la scelta è tra una decennale, che porta più capitale, e una quinquennale, che costa meno ma finanzia meno.' },
      { q: 'Perché la decennale costa più del doppio della quinquennale?', a: `Perché paghi il doppio delle rate ma il capitale non raddoppia: ogni rata in più porta interessi su un debito che resta aperto più a lungo. Per Marco il capitale cresce di ${H.eur(cap(H, M10) - cap(H, M5))}, mentre il costo cresce di ${H.eur(costo(H, M10) - costo(H, M5))}. Il rapporto peggiora quando il TAEG sale.` },
      { q: 'Con una quinquennale in corso posso passare subito a una decennale?', a: 'Sì. La legge permette di sostituire in qualsiasi momento una quinquennale con la prima decennale, senza aspettare i due anni del rinnovo ordinario. Il nuovo contratto deve servire prima di tutto a estinguere quello in corso: la liquidità che ricevi è la differenza, dopo il debito residuo e gli eventuali costi di estinzione.' },
      { q: 'Il TFS di uno statale si può cedere insieme allo stipendio?', a: 'No, non prima della fine del rapporto di lavoro. Il trattamento di fine servizio, come il trattamento di fine rapporto, non si può cedere finché il rapporto è in corso. La cessione del quinto pesa solo sullo stipendio mensile netto, ed è su quello che il calcolatore fa i conti.' },
    ],
    body: (H) => `
<h2>Cessione del quinto per dipendenti pubblici: perché solo due durate</h2>
<p>La regola generale di ${H.src('dpr180_5')} fissa un quinto dello stipendio e un massimo di dieci anni. Per lo Stato e gli enti pubblici ${H.src('dpr180_6')} va oltre e ammette soltanto le durate di cinque e dieci anni. Il confronto per Marco, con lo stesso TAEG sulle due durate:</p>
${tab(H, true)}
<h2>Come leggere il confronto</h2>
<p>La decennale non ha un tasso più basso per natura: il TAEG proposto può cambiare con la durata, per questo il calcolatore ti lascia inserire un tasso diverso per i cinque anni. Guarda tre righe: il capitale in più, il costo in più e la data da cui potrai rinnovare. Una decennale firmata oggi blocca il quinto per quattro anni prima di un rinnovo, una quinquennale per due (${H.src('dpr180_39')}).</p>
<h2>Prima di firmare</h2>
<p>Controlla che il TAEG resti sotto la soglia della categoria cessione nel trimestre della firma, con ${H.a('tassi-di-usura', 'i tassi di usura')}. Se hai già una cessione e vuoi sapere quando potrai rinnovarla e quanto incasseresti, usa ${H.a('rinnovo-cessione-quinto', 'il calcolo del rinnovo')}. Per un confronto con i prestiti diretti dell’INPS riservati agli iscritti alla Gestione unitaria, vedi ${H.a('prestito-dipendenti-pubblici', 'il prestito per dipendenti pubblici')}.</p>`,
  },
  en: {
    slug: 'public-employee-assignment', nav: 'Public sector: 5 or 10 years', card: 'Five-year or ten-year term: how much more you raise and how much more it costs.',
    title: 'Public employee salary assignment 2026: 5 or 10 years',
    description: 'Salary assignment for Italian public employees: compare the five-year and ten-year terms on the same instalment, with amount raised, cost and renewal dates.',
    h1: 'Public employee salary assignment: five or ten years',
    intro: 'For a public employee salary assignment (cessione del quinto) the law does not allow any term you like: only five or ten years. The instalment stays the same; the amount and the cost change. The calculator puts them side by side.',
    resume: (H) => `For anyone working for the Italian state or a public body, a salary assignment has only two possible terms: five years, that is sixty instalments, or ten years. That is article 6 of Presidential Decree 180 of 1950, while article 5 caps the instalment at one fifth of net pay. Since the instalment is always the fifth, the term decides how much capital you raise and how much you pay for it. Marco, a civil servant on ${H.eur(N(H))} net, assigns ${H.eur(R(H), 2)} a month. At the quarter’s average APR for assignments, ${H.pct(TG(H) / 100, 2)}, the five-year term gives him ${H.eur(cap(H, M5))} and the ten-year term ${H.eur(cap(H, M10))}: ${H.eur(cap(H, M10) - cap(H, M5))} more, but the cost of credit rises from ${H.eur(costo(H, M5))} to ${H.eur(costo(H, M10))}. The term also affects renewal: a five-year assignment can be renewed after two years, a ten-year one after four. If the lender quotes a different rate for five years, enter it in the advanced field.`,
    faqs: (H) => [
      { q: 'Can a civil servant choose a seven-year assignment?', a: 'No. For employees of the state and of public bodies the law allows only two terms: five or ten years. A seven-year plan is not provided for. If you need an amount in between, the choice is between a ten-year term, which raises more, and a five-year term, which costs less but funds less.' },
      { q: 'Why does the ten-year term cost more than twice the five-year one?', a: `Because you pay twice as many instalments but the capital does not double: every extra instalment carries interest on a debt that stays open longer. For Marco the capital grows by ${H.eur(cap(H, M10) - cap(H, M5))}, while the cost grows by ${H.eur(costo(H, M10) - costo(H, M5))}. The ratio gets worse as the APR rises.` },
      { q: 'With a five-year assignment running, can I switch to ten years straight away?', a: 'Yes. The law lets you replace a five-year assignment with your first ten-year one at any time, without waiting the two years of an ordinary renewal. The new contract must first pay off the current one: the cash you receive is the difference, after the remaining debt and any payoff costs.' },
      { q: 'Can a civil servant assign the end-of-service allowance too?', a: 'No, not before the employment ends. The end-of-service allowance (TFS), like severance pay (TFR), cannot be assigned while the employment is running. The salary assignment weighs only on the monthly net pay, and that is what the calculator works on.' },
    ],
    body: (H) => `
<h2>Public employee salary assignment: why only two terms</h2>
<p>The general rule in ${H.src('dpr180_5')} sets one fifth of pay and a ten-year maximum. For the state and public bodies ${H.src('dpr180_6')} goes further and allows only five-year and ten-year terms. Here is the comparison for Marco, with the same APR on both terms:</p>
${tab(H, false)}
<h2>How to read the comparison</h2>
<p>A ten-year term does not carry a lower rate by nature: the APR quoted can change with the term, which is why the calculator lets you enter a different rate for five years. Look at three lines: the extra capital, the extra cost and the date from which you can renew. A ten-year assignment signed today ties up the fifth for four years before a renewal, a five-year one for two (${H.src('dpr180_39')}).</p>
<h2>Before you sign</h2>
<p>Check that the APR stays below the cap for the assignment category in the quarter of signing, with ${H.a('tassi-di-usura', 'the usury rate caps')}. If you already have an assignment and want to know when you can renew and what you would receive, use ${H.a('rinnovo-cessione-quinto', 'the renewal calculator')}. For a comparison with the direct INPS loans open to members of the Gestione unitaria, see ${H.a('prestito-dipendenti-pubblici', 'the public employee loan comparison')}.</p>`,
  },
});
