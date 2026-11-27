/** Prestito pluriennale INPS : rata al TAN INPS in 60 o ${DIECI} rate, tetto del quinto, TAEG per età alla scadenza. */
import { defineGuide, type Helpers } from '../lib/guide-types';
const V = (H: Helpers) => H.P.exemple.valeurs;
type Dur = Parameters<Helpers['M']['pluriennale']>[1];
const DIECI = (12 * 10) as Dur;
const PL = (H: Helpers, d: Dur) => H.M.pluriennale(V(H).importo, d);
const TG = (H: Helpers, d: Dur) => H.M.taegInps(d, Math.ceil(V(H).eta + d / 12));
const fasce = (H: Helpers, it: boolean) => H.P.inps.taeg.fasce.map((f, k, a) => k === 0 ? (it ? `fino a ${f} anni` : `up to ${f}`) : (it ? `${a[k - 1] + 1}–${f} anni` : `${a[k - 1] + 1}–${f}`));
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Età all’ultima rata' : 'Age at last instalment', it ? 'TAEG in 60 rate' : 'APR, 60 instalments', it ? `TAEG in ${DIECI} rate` : `APR, ${DIECI} instalments`],
  fasce(H, it).map((f, k) => [f, H.pct(H.P.inps.taeg['60'][k] / 100, 2), H.pct(H.P.inps.taeg[DIECI][k] / 100, 2)]),
  it ? `Tabella TAEG INPS, TAN ${H.pct(H.P.inps.tan_pluriennale / 100, 2)}` : `INPS APR table, nominal rate ${H.pct(H.P.inps.tan_pluriennale / 100, 2)}`,
  ['l', 'r', 'r']);
const RP = (H: Helpers) => H.P.inps.rinnovo_pluriennale_anni as Record<string, number>;
export default defineGuide({
  id: 'prestito-pluriennale-inps', group: 'inps', order: 17, tool: 'mini', mini: 'pluriennale',
  related: ['piccolo-prestito-inps', 'prestito-dipendenti-pubblici', 'prestito-inpdap'],
  sources: ['inpsPluriennale', 'inpsTan', 'inpsTaeg', 'dpr180_39'],
  it: {
    slug: 'prestito-pluriennale-inps', nav: 'Pluriennale INPS', card: 'La rata in cinque o dieci anni al tasso INPS e il controllo del quinto.',
    title: 'Prestito pluriennale INPS 2026: rata, quinto e TAEG',
    description: 'Prestito pluriennale INPS: inserisci importo, numero di rate, netto ed età e vedi la rata al TAN INPS, il TAEG per età e se la rata resta entro il quinto.',
    h1: 'Prestito pluriennale INPS: rata in cinque o dieci anni',
    intro: () => `Il prestito pluriennale INPS si rende in 60 o ${DIECI} rate, con una rata che non può superare il quinto del netto. Il calcolo mostra rata, TAEG per età e totale.`,
    resume: (H) => `Il pluriennale diretto è il prestito a medio termine che l’INPS concede agli iscritti alla Gestione unitaria delle prestazioni creditizie e sociali; per i dipendenti di Poste Italiane iscritti al Fondo credito ex IPOST vale una tabella diversa, e il calcolo riguarda la Gestione unitaria. A differenza del piccolo prestito, l’importo non dipende dalle mensilità: lo chiedi per una delle finalità previste dal regolamento dell’Istituto e la spesa va documentata. Dura cinque anni, in 60 rate, o dieci anni, in ${DIECI} rate, al tasso d’interesse annuo (TAN) del ${H.pct(H.P.inps.tan_pluriennale / 100, 2)}. La rata non può superare un quinto dello stipendio o della pensione. Si pagano lo ${H.pct(H.P.inps.spese_amministrazione, 1)} di spese di amministrazione e un premio per il Fondo rischi, applicato per fasce di età alla scadenza e di durata. L’INPS precisa che i TAEG della tabella sono orientativi. <!--ex-->Marco chiede ${H.eur(V(H).importo)} in ${DIECI} rate: la rata è di ${H.eur(PL(H, DIECI).rata, 2)}, entro il suo quinto di ${H.eur(H.M.quinto(V(H).netto), 2)}, con un TAEG del ${H.pct((TG(H, DIECI) ?? 0) / 100, 2)} e ${H.eur(PL(H, DIECI).totale)} restituiti in tutto.<!--/ex-->`,
    faqs: (H) => [
      { q: `Che cosa cambia tra 60 e ${DIECI} rate nel prestito pluriennale INPS?`, a: `Con ${DIECI} rate la rata è più bassa e rientra più facilmente nel quinto, ma restituisci di più in totale. Per Marco, ${H.eur(V(H).importo)} costano ${H.eur(PL(H, 60).rata, 2)} al mese in 60 rate e ${H.eur(PL(H, DIECI).rata, 2)} in ${DIECI}; il totale passa da ${H.eur(PL(H, 60).totale)} a ${H.eur(PL(H, DIECI).totale)}. Il calcolatore mostra i due numeri per il tuo importo.` },
      { q: 'Cosa succede se la rata del pluriennale supera il quinto?', a: 'La scheda INPS dice che la rata mensile non può superare un quinto dello stipendio o della pensione. Quando la rata calcolata è più alta, il calcolatore lo segnala con un avviso e indica il quinto del netto che hai inserito: l’importo chiesto è oltre il limite. A parità di somma, la durata più lunga dà una rata più bassa e un totale più alto.' },
      { q: 'Il TAEG del pluriennale dipende dall’età di oggi o da quella finale?', a: 'Da quella finale. La tabella INPS lega il TAEG all’età che avrai all’ultima rata, divisa in classi. Il calcolatore somma la durata alla tua età di oggi e legge la riga corrispondente. L’INPS precisa che questi tassi hanno uno scopo orientativo e possono variare secondo le condizioni di chi chiede il prestito al momento della concessione: il valore definitivo è quello comunicato dall’Istituto.' },
      { q: 'Quando si può rinnovare un prestito pluriennale INPS?', a: `Non prima di ${H.num(RP(H)['60'])} anni dall’inizio di un prestito quinquennale o di ${H.num(RP(H)['120'])} anni dall’inizio di uno decennale. Chi estingue volontariamente prima di quei termini può chiedere una nuova cessione ${H.num(H.P.quinto.rinnovo_dopo_estinzione_anni)} anno dopo l’estinzione. La nuova concessione estingue la precedente. Sono gli stessi intervalli che il DPR 180/1950 fissa per la cessione del quinto.` },
    ],
    body: (H) => `
<h2>Come si calcola la rata del prestito pluriennale INPS</h2>
<p>Il calcolatore applica all’importo richiesto il tasso d’interesse annuo (TAN) del ${H.pct(H.P.inps.tan_pluriennale / 100, 2)} su 60 o ${DIECI} rate costanti. Calcola poi il quinto del netto che indichi e lo confronta con la rata: se la rata è più alta, compare un avviso. Le spese di amministrazione sono lo ${H.pct(H.P.inps.spese_amministrazione, 1)} dell’importo. Il TAEG viene letto dalla tabella ufficiale (${H.src('inpsTaeg')}) in base all’età alla scadenza, ed è orientativo; qui sotto la tabella completa per le due durate.</p>
${tab(H, true)}
<h2>Finalità, documenti e rinnovo</h2>
<p>Il pluriennale diretto non è un prestito libero: la domanda indica una delle finalità elencate nel regolamento INPS e va accompagnata dai documenti della spesa (${H.src('inpsPluriennale')}). Il rinnovo segue gli intervalli dell’articolo 39 del DPR 180/1950 (${H.src('dpr180_39')}): ${H.num(RP(H)['60'])} anni per il quinquennale, ${H.num(RP(H)['120'])} per il decennale. La data esatta per il tuo prestito la trovi alla pagina sul ${H.a('prestito-inpdap', 'rinnovo del prestito ex INPDAP')}.</p>
<h2>L’altro prestito INPS</h2>
<p>Il ${H.a('piccolo-prestito-inps', 'piccolo prestito INPS')} si misura in mensilità di stipendio, ha un tasso d’interesse diverso e dura al massimo ${H.num(Math.max(...H.P.inps.durate_piccolo))} rate.</p>`,
  },
  en: {
    slug: 'inps-multi-year-loan', nav: 'INPS multi-year loan', card: 'The instalment over five or ten years at the INPS rate, checked against one fifth.',
    title: 'INPS multi-year loan 2026: instalment, one-fifth cap, APR',
    description: 'INPS multi-year loan (pluriennale): enter amount, five or ten-year term, net pay and age to see the instalment, the APR for your age and if it fits one fifth.',
    h1: 'INPS multi-year loan: instalment over five or ten years',
    intro: () => `The INPS multi-year loan (prestito pluriennale) is repaid over 60 or ${DIECI} instalments, each no higher than one fifth of net pay. The tool shows instalment, APR by age and total.`,
    resume: (H) => `The direct multi-year loan (pluriennale diretto) is the medium-term credit that INPS grants to members of its Gestione unitaria credit and welfare fund; for Poste Italiane staff in the former IPOST credit fund a different table applies, and this calculation covers the Gestione unitaria. Unlike the small loan, the amount is not tied to months of pay: you apply for one of the purposes listed in the INPS rules, and the expense has to be documented. It runs five years, in 60 instalments, or ten years, in ${DIECI} instalments, at a yearly interest rate (TAN) of ${H.pct(H.P.inps.tan_pluriennale / 100, 2)}. The instalment cannot exceed one fifth of pay or pension. There is an administration fee of ${H.pct(H.P.inps.spese_amministrazione, 1)} and a risk fund premium, applied by band of age at the end of the loan and of term. INPS states that the table APRs are for guidance. <!--ex-->Marco asks for ${H.eur(V(H).importo)} over ${DIECI} instalments: he pays ${H.eur(PL(H, DIECI).rata, 2)} a month, within his one fifth of ${H.eur(H.M.quinto(V(H).netto), 2)}, at an APR (TAEG) of ${H.pct((TG(H, DIECI) ?? 0) / 100, 2)}, repaying ${H.eur(PL(H, DIECI).totale)} in all.<!--/ex-->`,
    faqs: (H) => [
      { q: `What changes between 60 and ${DIECI} instalments on the INPS multi-year loan?`, a: `With ${DIECI} instalments the payment is lower and fits one fifth more easily, but you repay more overall. For Marco, ${H.eur(V(H).importo)} costs ${H.eur(PL(H, 60).rata, 2)} a month over 60 instalments and ${H.eur(PL(H, DIECI).rata, 2)} over ${DIECI}; the total goes from ${H.eur(PL(H, 60).totale)} to ${H.eur(PL(H, DIECI).totale)}. The calculator shows both figures for your own amount.` },
      { q: 'What happens if the multi-year instalment exceeds one fifth?', a: 'The INPS page says the monthly instalment cannot exceed one fifth of pay or pension. When the instalment worked out is higher, the calculator flags it with a warning and shows one fifth of the net figure you entered: the amount requested is over the limit. For the same sum, the longer term gives a lower instalment and a higher total.' },
      { q: 'Does the multi-year APR depend on my age now or at the end?', a: 'At the end. The INPS table ties the APR to your age at the last instalment, split into bands. The calculator adds the term to your age today and reads the matching row. INPS states that these rates are for guidance only and may vary with the applicant’s circumstances when the loan is granted: the final figure is the one INPS gives you.' },
      { q: 'When can an INPS multi-year loan be renewed?', a: `Not before ${H.num(RP(H)['60'])} years from the start of a five-year loan or ${H.num(RP(H)['120'])} years from the start of a ten-year one. If you repay voluntarily before then, you can apply for a new loan ${H.num(H.P.quinto.rinnovo_dopo_estinzione_anni)} year after repaying. The new loan pays off the previous one. These are the same intervals that Presidential Decree 180/1950 sets for salary assignment.` },
    ],
    body: (H) => `
<h2>How the INPS multi-year loan instalment is worked out</h2>
<p>The calculator applies the yearly interest rate (TAN) of ${H.pct(H.P.inps.tan_pluriennale / 100, 2)} to the amount requested over 60 or ${DIECI} level instalments. It then takes one fifth of the net pay you enter and sets it against the instalment: if the instalment is higher, a warning appears. The administration fee is ${H.pct(H.P.inps.spese_amministrazione, 1)} of the amount. The APR is read from the official table (${H.src('inpsTaeg')}) by age at the end of the loan, and is for guidance; the full table for both terms is below.</p>
${tab(H, false)}
<h2>Purposes, documents and renewal</h2>
<p>The direct multi-year loan is not general-purpose credit: the application names one of the purposes in the INPS rules and comes with documents for the expense (${H.src('inpsPluriennale')}). Renewal follows the intervals of article 39 of Presidential Decree 180/1950 (${H.src('dpr180_39')}): ${H.num(RP(H)['60'])} years for a five-year loan, ${H.num(RP(H)['120'])} for a ten-year one. The exact date for your loan is on the page on ${H.a('prestito-inpdap', 'renewing an ex-INPDAP loan')}.</p>
<h2>The other INPS loan</h2>
<p>The ${H.a('piccolo-prestito-inps', 'INPS small loan')} is measured in months of pay, has a different interest rate and runs for ${H.num(Math.max(...H.P.inps.durate_piccolo))} instalments at most.</p>`,
  },
});
