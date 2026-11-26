/** Tassi di usura : TEGM et soglia par catégorie et trimestre (L. 108/1996 art. 2 ; décrets MEF 2026). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const Q = (H: Helpers) => H.M.trimestreCorrente(H.today);
const S = (H: Helpers, c: Parameters<Helpers['M']['soglia']>[0]) => H.M.soglia(c, Q(H));
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Categoria' : 'Category', it ? 'Tasso medio (TEGM)' : 'Average rate (TEGM)', it ? 'Tasso soglia' : 'Usury cap'],
  (Object.keys(H.P.usura.categorie) as Array<Parameters<Helpers['M']['soglia']>[0]>).map((c) => { const s = S(H, c); return [H.P.usura.categorie[c][H.lang], H.pct(s.tegm / 100, 2), H.pct(s.soglia / 100, 3)]; }),
  it ? `Valori in vigore dal ${H.date(H.P.usura.trimestri[Q(H)].dal)} al ${H.date(H.P.usura.trimestri[Q(H)].al)}` : `Figures in force from ${H.date(H.P.usura.trimestri[Q(H)].dal)} to ${H.date(H.P.usura.trimestri[Q(H)].al)}`, ['l', 'r', 'r']);
export default defineGuide({
  id: 'tassi-di-usura', group: 'crif', order: 14, tool: 'mini', mini: 'soglie',
  related: ['prestiti-cattivi-pagatori', 'simulazione-cessione-quinto', 'cessione-quinto-inps', 'consolidamento-debiti'],
  sources: ['l108_2', 'cc1815', 'mef2026q1', 'mef2026q2', 'mef2026q3', 'mef2026q4'],
  it: {
    slug: 'tassi-di-usura', nav: 'Tassi di usura', card: 'Tasso medio e tasso soglia di ogni tipo di prestito, trimestre per trimestre.',
    title: 'Tassi di usura 2026: tasso soglia per tipo di prestito',
    description: 'Tassi di usura del trimestre: scegli il tipo di prestito e leggi tasso medio e tasso soglia dai decreti del Ministero dell’economia, con la formula di legge.',
    h1: 'Tassi di usura: la soglia del tuo prestito in questo trimestre',
    intro: 'I tassi di usura cambiano ogni tre mesi: il Ministero dell’economia pubblica il tasso medio di ogni categoria di prestito e da lì si ricava il tasso soglia. Sopra quel limite il prestito è usurario.',
    resume: (H) => `Il tasso soglia è il limite oltre il quale un prestito diventa usurario per legge. Si calcola dal tasso effettivo globale medio, il TEGM, che la Banca d’Italia rileva ogni trimestre per categoria di operazione e che il Ministero dell’economia pubblica con un decreto. La regola sta nell’articolo 2 della legge 108 del 1996: al tasso medio si aggiunge un quarto, poi altri quattro punti, ma la differenza con il tasso medio non può superare otto punti. Nel trimestre in corso il tasso medio di una cessione del quinto oltre quindicimila euro è ${H.pct(S(H, 'cessione_oltre').tegm / 100, 2)} e la soglia è ${H.pct(S(H, 'cessione_oltre').soglia / 100, 3)}; per un prestito personale la soglia è ${H.pct(S(H, 'personale').soglia / 100, 3)}. Il tasso si confronta con il TAEG del tuo contratto al momento della firma. Se il contratto supera la soglia, la clausola sugli interessi è nulla e non sono dovuti interessi: restituisci soltanto il capitale.`,
    faqs: (H) => [
      { q: 'Il tasso soglia vale anche per gli interessi di mora?', a: `I decreti indicano a parte la maggiorazione media degli interessi di mora rilevata dalla Banca d’Italia: ${H.num(H.P.usura.mora_mutui, 1)} punti per i mutui e ${H.num(H.P.usura.mora_altri, 1)} per gli altri prestiti. La giurisprudenza confronta la mora con una soglia che tiene conto di questa maggiorazione. Il calcolatore mostra la soglia ordinaria, quella che vale per il TAEG del contratto.` },
      { q: 'Se le soglie scendono dopo la firma, il mio prestito diventa usurario?', a: 'No. Il confronto si fa con la soglia del trimestre in cui il contratto è stato concluso. Un tasso lecito alla firma resta lecito anche se nei trimestri successivi il tasso medio cala e la soglia scende sotto il tasso che paghi. In quel caso si parla di usura sopravvenuta, che non rende nulli gli interessi.' },
      { q: 'Quali costi entrano nel calcolo del tasso da confrontare?', a: 'Contano tutte le voci collegate all’erogazione del credito: interessi, commissioni, spese di istruttoria, compensi di mediazione e premi di assicurazione imposti per ottenere il prestito. Non contano le imposte e le tasse. Per questo si confronta il TAEG, non il TAN: due offerte con lo stesso TAN possono avere TAEG molto diversi.' },
      { q: 'Quando esce il tasso soglia del prossimo trimestre?', a: `Il decreto del Ministero dell’economia esce di solito a fine trimestre, nella Gazzetta Ufficiale, e vale dal primo giorno del trimestre successivo. I valori del primo trimestre del ${H.P.year + 1} non erano ancora pubblicati alla nostra ultima lettura, il ${H.date(H.P.retrieved_at)}. Quando escono, li aggiungiamo e il calcolatore passa da solo al nuovo trimestre.` },
    ],
    body: (H) => `
<h2>Come si calcolano i tassi di usura</h2>
<p>La formula è fissata da ${H.src('l108_2')}: tasso medio moltiplicato per ${H.num(H.P.usura.moltiplicatore, 2)}, più ${H.num(H.P.usura.punti)} punti. Un limite chiude il conto: la soglia non può superare il tasso medio di più di ${H.num(H.P.usura.scarto_max)} punti. Il limite morde solo sui tassi medi alti, come le carte revolving. Il calcolatore applica la formula ai tassi medi pubblicati e mostra il risultato con tre decimali, come nei decreti.</p>
${tab(H, true)}
<h2>Quale categoria scegliere</h2>
<p>La categoria segue il contratto, non lo scopo per cui usi il denaro. Una cessione del quinto dello stipendio o della pensione ha una categoria propria, divisa per importo: fino a quindicimila euro e oltre. Un prestito per comprare un’auto dal concessionario è credito finalizzato. Un fido sul conto e uno scoperto hanno tassi propri, che il calcolatore non mostra perché dipendono da fasce di importo diverse. Se dubiti, guarda la sezione «tipo di contratto» del SECCI.</p>
<h2>Che cosa fare se il tasso supera la soglia</h2>
<p>Prima della firma, non firmare e chiedi un nuovo prospetto. Dopo la firma, per ${H.src('cc1815')} gli interessi non sono dovuti: puoi chiedere alla banca la restituzione di quelli pagati e, se rifiuta, rivolgerti all’Arbitro bancario finanziario. Per verificare un’offerta che hai in mano, partendo da importo ricevuto e rata, usa ${H.a('prestiti-cattivi-pagatori', 'il controllo di usura di un’offerta')}.</p>`,
  },
  en: {
    slug: 'usury-rate-thresholds', nav: 'Usury caps', card: 'Average rate and usury cap for each kind of loan, quarter by quarter.',
    title: 'Usury rate caps 2026: threshold by type of loan in Italy',
    description: 'Italian usury caps for the quarter: pick the type of loan and read the average rate and the cap from the Treasury decrees, with the statutory formula explained.',
    h1: 'Usury rate caps: the threshold for your loan this quarter',
    intro: 'Usury rate caps change every three months: the Italian Treasury publishes the average rate for each category of loan, and the cap follows from it. Above that limit a loan is usurious.',
    resume: (H) => `The usury cap is the limit above which a loan becomes usurious under Italian law. It is worked out from the average effective global rate, the TEGM, which the Bank of Italy surveys every quarter for each category of credit and which the Ministry of Economy and Finance publishes by decree. The rule is in article 2 of Law 108 of 1996: take the average rate, add a quarter of it, then add four points, but the cap may never be more than eight points above the average. This quarter the average rate for a salary assignment above fifteen thousand euros is ${H.pct(S(H, 'cessione_oltre').tegm / 100, 2)} and the cap is ${H.pct(S(H, 'cessione_oltre').soglia / 100, 3)}; for a personal loan the cap is ${H.pct(S(H, 'personale').soglia / 100, 3)}. The cap is compared with the APR in your contract at the time of signing. If the contract exceeds it, the interest clause is void and no interest is owed: you repay the capital only.`,
    faqs: (H) => [
      { q: 'Does the usury cap also apply to late-payment interest?', a: `The decrees separately state the average late-payment markup surveyed by the Bank of Italy: ${H.num(H.P.usura.mora_mutui, 1)} points for mortgages and ${H.num(H.P.usura.mora_altri, 1)} for other loans. Courts compare default interest with a threshold that takes this markup into account. The calculator shows the ordinary cap, the one that applies to the contract APR.` },
      { q: 'If caps fall after I sign, does my loan become usurious?', a: 'No. The comparison is made with the cap of the quarter in which the contract was signed. A rate that was lawful at signing stays lawful even if the average rate drops in later quarters and the cap falls below what you pay. Italian lawyers call this supervening usury, and it does not void the interest.' },
      { q: 'Which costs count in the rate that is compared?', a: 'Everything linked to granting the credit counts: interest, fees, arrangement charges, broker fees and insurance premiums you must take out to get the loan. Taxes do not count. That is why the APR (TAEG) is compared, not the nominal rate (TAN): two offers with the same nominal rate can have very different APRs.' },
      { q: 'When is the next quarter’s cap published?', a: `The Treasury decree usually comes out at the end of the quarter, in the Official Journal, and applies from the first day of the next quarter. The figures for the first quarter of ${H.P.year + 1} had not been published when we last checked, on ${H.date(H.P.retrieved_at)}. When they come out, we add them and the calculator moves to the new quarter by itself.` },
    ],
    body: (H) => `
<h2>How usury rate caps are calculated</h2>
<p>The formula is set by ${H.src('l108_2')}: average rate times ${H.num(H.P.usura.moltiplicatore, 2)}, plus ${H.num(H.P.usura.punti)} points. One limit closes the sum: the cap cannot exceed the average rate by more than ${H.num(H.P.usura.scarto_max)} points. That limit only bites on high average rates, such as revolving cards. The calculator applies the formula to the published averages and shows the result to three decimals, as the decrees do.</p>
${tab(H, false)}
<h2>Which category to choose</h2>
<p>The category follows the contract, not what you use the money for. An assignment of one fifth of salary or pension has its own category, split by amount: up to fifteen thousand euros and above. A loan to buy a car through the dealer is point-of-sale credit. Overdraft facilities and unauthorised overdrafts have their own rates, which the calculator leaves out because they depend on different amount bands. If in doubt, look at the type of contract on the SECCI form.</p>
<h2>What to do if the rate is above the cap</h2>
<p>Before signing, do not sign and ask for a new quote. After signing, under ${H.src('cc1815')} no interest is owed: you can ask the lender to refund what you paid and, if it refuses, go to the Banking and Financial Ombudsman (ABF). To test an offer you already hold, starting from the amount received and the payment, use ${H.a('prestiti-cattivi-pagatori', 'the usury check for a loan offer')}.</p>`,
  },
});
