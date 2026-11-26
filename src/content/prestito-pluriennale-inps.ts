/** Prestito pluriennale INPS : rata al TAN INPS in 60 o centoventi rate, tetto del quinto, TAEG per età alla scadenza. */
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
export default defineGuide({
  id: 'prestito-pluriennale-inps', group: 'inps', order: 17, tool: 'mini', mini: 'pluriennale',
  related: ['piccolo-prestito-inps', 'prestito-dipendenti-pubblici', 'prestito-inpdap'],
  sources: ['inpsPluriennale', 'inpsTan', 'inpsTaeg', 'dpr180_39'],
  it: {
    slug: 'prestito-pluriennale-inps', nav: 'Pluriennale INPS', card: 'La rata in cinque o dieci anni al tasso INPS e il controllo del quinto.',
    title: 'Prestito pluriennale INPS 2026: rata, quinto e TAEG',
    description: 'Prestito pluriennale INPS: inserisci importo, 60 o centoventi rate, netto ed età e vedi la rata al TAN INPS, il TAEG per età e se la rata resta entro il quinto.',
    h1: 'Prestito pluriennale INPS: rata in cinque o dieci anni',
    intro: 'Il prestito pluriennale INPS si rende in 60 o centoventi rate, con una rata che non può superare il quinto del netto. Il calcolo mostra rata, TAEG per età e totale.',
    resume: (H) => `Il pluriennale diretto è il prestito a medio termine che l’INPS concede agli iscritti alla Gestione unitaria delle prestazioni creditizie e sociali e al Fondo credito ex IPOST. A differenza del piccolo prestito, l’importo non dipende dalle mensilità: lo chiedi per una delle finalità previste dal regolamento dell’Istituto e la spesa va documentata. Dura cinque anni, in 60 rate, o dieci anni, in centoventi rate, al tasso nominale fisso del ${H.pct(H.P.inps.tan_pluriennale / 100, 2)}. La rata non può superare un quinto dello stipendio o della pensione netta: se lo supera, l’INPS concede una somma più bassa. Si pagano lo ${H.pct(H.P.inps.spese_amministrazione, 1)} di spese di amministrazione e un premio per il Fondo rischi legato all’età. Marco chiede ${H.eur(V(H).importo)} in centoventi rate: la rata è di ${H.eur(PL(H, DIECI).rata, 2)}, sotto il suo quinto di ${H.eur(H.M.quinto(V(H).netto), 2)}, con un TAEG del ${H.pct((TG(H, DIECI) ?? 0) / 100, 2)} e ${H.eur(PL(H, DIECI).totale)} restituiti in tutto.`,
    faqs: (H) => [
      { q: 'Meglio 60 o centoventi rate per il prestito pluriennale INPS?', a: `Con centoventi rate la rata è più bassa e rientra più facilmente nel quinto, ma restituisci di più in totale. Per Marco, ${H.eur(V(H).importo)} costano ${H.eur(PL(H, 60).rata, 2)} al mese in 60 rate e ${H.eur(PL(H, DIECI).rata, 2)} in centoventi; il totale passa da ${H.eur(PL(H, 60).totale)} a ${H.eur(PL(H, DIECI).totale)}. La scelta dipende dalla rata che puoi sostenere.` },
      { q: 'Cosa succede se la rata del pluriennale supera il quinto?', a: 'La rata deve restare entro un quinto del netto: se la supera, l’INPS concede un importo più basso. Il calcolatore lo segnala con un avviso e indica il quinto del tuo stipendio o della tua pensione. Puoi provare la durata più lunga, che abbassa la rata a parità di somma.' },
      { q: 'Il TAEG del pluriennale dipende dall’età di oggi o da quella finale?', a: 'Da quella finale. La tabella INPS lega il TAEG all’età che avrai all’ultima rata, perché il premio del Fondo rischi cresce con l’età. Chi oggi ha cinquant’anni e sceglie dieci anni viene letto con l’età di sessanta. Il calcolatore somma la durata alla tua età e arrotonda all’anno intero successivo.' },
      { q: 'Quando si può rinnovare un prestito pluriennale INPS?', a: 'Dopo due anni se dura cinque, dopo quattro se dura dieci, oppure un anno dopo un’estinzione anticipata. Il nuovo prestito estingue quello in corso e il debito residuo viene trattenuto dalla nuova somma, quindi ricevi solo la differenza. Sono gli stessi intervalli che il DPR 180/1950 fissa per la cessione del quinto.' },
    ],
    body: (H) => `
<h2>Come si calcola la rata del prestito pluriennale INPS</h2>
<p>Il calcolatore applica all’importo richiesto il tasso nominale del ${H.pct(H.P.inps.tan_pluriennale / 100, 2)} su 60 o centoventi rate costanti. Calcola poi il quinto del netto che indichi e lo confronta con la rata: se la rata è più alta, compare l’avviso che l’Istituto concederà meno. Le spese di amministrazione sono lo ${H.pct(H.P.inps.spese_amministrazione, 1)} dell’importo. Il TAEG viene letto dalla tabella ufficiale (${H.src('inpsTaeg')}) in base all’età alla scadenza; qui sotto la tabella completa per le due durate.</p>
${tab(H, true)}
<h2>Finalità, documenti e rinnovo</h2>
<p>Il pluriennale diretto non è un prestito libero: la domanda indica una delle finalità elencate nel regolamento INPS e va accompagnata dai documenti della spesa (${H.src('inpsPluriennale')}). Il rinnovo segue gli intervalli dell’articolo 39 del DPR 180/1950 (${H.src('dpr180_39')}): due anni per il quinquennale, quattro per il decennale. La data esatta per il tuo prestito la trovi alla pagina sul ${H.a('prestito-inpdap', 'rinnovo del prestito ex INPDAP')}.</p>
<h2>Se la somma è piccola</h2>
<p>Per importi pari a una o poche mensilità c’è il ${H.a('piccolo-prestito-inps', 'piccolo prestito INPS')}, a un tasso nominale diverso e con durata massima di quattro anni.</p>`,
  },
  en: {
    slug: 'inps-multi-year-loan', nav: 'INPS multi-year loan', card: 'The instalment over five or ten years at the INPS rate, checked against one fifth.',
    title: 'INPS multi-year loan 2026: instalment, one-fifth cap, APR',
    description: 'INPS multi-year loan (pluriennale): enter amount, five or ten-year term, net pay and age to see the instalment, the APR for your age and if it fits one fifth.',
    h1: 'INPS multi-year loan: instalment over five or ten years',
    intro: 'The INPS multi-year loan (prestito pluriennale) is repaid over 60 or a hundred and twenty instalments, each no higher than one fifth of net pay. The tool shows instalment, APR by age and total.',
    resume: (H) => `The direct multi-year loan (pluriennale diretto) is the medium-term credit that INPS grants to members of its Gestione unitaria credit fund and of the former IPOST credit fund. Unlike the small loan, the amount is not tied to months of pay: you apply for one of the purposes listed in the INPS rules, and the expense has to be documented. It runs five years, in 60 instalments, or ten years, in a hundred and twenty instalments, at a fixed nominal rate (TAN) of ${H.pct(H.P.inps.tan_pluriennale / 100, 2)}. The instalment cannot exceed one fifth of net pay or pension: if it would, INPS grants a lower sum. There is an administration fee of ${H.pct(H.P.inps.spese_amministrazione, 1)} and a risk fund premium linked to age. Marco asks for ${H.eur(V(H).importo)} over a hundred and twenty instalments: he pays ${H.eur(PL(H, DIECI).rata, 2)} a month, below his one fifth of ${H.eur(H.M.quinto(V(H).netto), 2)}, at an APR (TAEG) of ${H.pct((TG(H, DIECI) ?? 0) / 100, 2)}, repaying ${H.eur(PL(H, DIECI).totale)} in all.`,
    faqs: (H) => [
      { q: 'Should I pick 60 or a hundred and twenty instalments for the INPS multi-year loan?', a: `With a hundred and twenty instalments the payment is lower and fits one fifth more easily, but you repay more overall. For Marco, ${H.eur(V(H).importo)} costs ${H.eur(PL(H, 60).rata, 2)} a month over 60 instalments and ${H.eur(PL(H, DIECI).rata, 2)} over a hundred and twenty; the total goes from ${H.eur(PL(H, 60).totale)} to ${H.eur(PL(H, DIECI).totale)}. The choice comes down to the instalment you can carry.` },
      { q: 'What happens if the multi-year instalment exceeds one fifth?', a: 'The instalment must stay within one fifth of net pay: if it goes over, INPS grants a lower amount. The calculator flags it with a warning and shows one fifth of your pay or pension. You can try the longer term, which lowers the instalment for the same sum.' },
      { q: 'Does the multi-year APR depend on my age now or at the end?', a: 'At the end. The INPS table ties the APR to your age at the last instalment, because the risk fund premium rises with age. Someone aged fifty today who picks ten years is read at age sixty. The calculator adds the term to your age and rounds up to the next whole year.' },
      { q: 'When can an INPS multi-year loan be renewed?', a: 'After two years on a five-year loan, after four on a ten-year one, or a year after paying it off early. The new loan pays off the current one and the balance is deducted from the new sum, so you receive only the difference. These are the same intervals that Presidential Decree 180/1950 sets for salary assignment.' },
    ],
    body: (H) => `
<h2>How the INPS multi-year loan instalment is worked out</h2>
<p>The calculator applies the nominal rate of ${H.pct(H.P.inps.tan_pluriennale / 100, 2)} to the amount requested over 60 or a hundred and twenty level instalments. It then takes one fifth of the net pay you enter and sets it against the instalment: if the instalment is higher, a warning says INPS will grant less. The administration fee is ${H.pct(H.P.inps.spese_amministrazione, 1)} of the amount. The APR is read from the official table (${H.src('inpsTaeg')}) by age at the end of the loan; the full table for both terms is below.</p>
${tab(H, false)}
<h2>Purposes, documents and renewal</h2>
<p>The direct multi-year loan is not general-purpose credit: the application names one of the purposes in the INPS rules and comes with documents for the expense (${H.src('inpsPluriennale')}). Renewal follows the intervals of article 39 of Presidential Decree 180/1950 (${H.src('dpr180_39')}): two years for a five-year loan, four for a ten-year one. The exact date for your loan is on the page on ${H.a('prestito-inpdap', 'renewing an ex-INPDAP loan')}.</p>
<h2>If the sum is small</h2>
<p>For a sum of one to four months’ pay there is the ${H.a('piccolo-prestito-inps', 'INPS small loan')}, at a different nominal rate and lasting four years at most.</p>`,
  },
});
