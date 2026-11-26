/** Piccolo prestito INPS : importo da una a quattro mensilità, rata al TAN INPS, spese e TAEG per età. */
import { defineGuide, type Helpers } from '../lib/guide-types';
const V = (H: Helpers) => H.P.exemple.valeurs;
const PP = (H: Helpers, mens: number, d: 12 | 24 | 36 | 48) => H.M.piccoloPrestito(V(H).netto, mens, d);
const TG = (H: Helpers, d: 12 | 24 | 36 | 48) => H.M.taegInps(d, Math.ceil(V(H).eta + d / 12));
const DUR = [12, 24, 36, 48] as const;
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Mensilità' : 'Months’ pay', it ? 'Importo' : 'Amount', ...DUR.map((d) => it ? `Rata in ${d}` : `${d} instalments`)],
  [1, 2, 3, 4].map((m) => [String(m), H.eur(PP(H, m, 12).importo), ...DUR.map((d) => H.eur(PP(H, m, d).rata, 2))]),
  it ? `Marco: ${H.eur(V(H).netto)} netti al mese, TAN ${H.pct(H.P.inps.tan_piccolo / 100, 2)}` : `Marco: ${H.eur(V(H).netto)} net a month, nominal rate ${H.pct(H.P.inps.tan_piccolo / 100, 2)}`,
  ['l', 'r', 'r', 'r', 'r', 'r']);
export default defineGuide({
  id: 'piccolo-prestito-inps', group: 'inps', order: 16, tool: 'mini', mini: 'piccolo',
  related: ['prestito-pluriennale-inps', 'prestito-inpdap', 'prestito-dipendenti-pubblici'],
  sources: ['inpsPiccolo', 'inpsTan', 'inpsTaeg'],
  it: {
    slug: 'piccolo-prestito-inps', nav: 'Piccolo prestito INPS', card: 'Quanto ottieni con una a quattro mensilità e quale rata paghi al tasso INPS.',
    title: 'Piccolo prestito INPS 2026: importo, rata e TAEG per età',
    description: 'Piccolo prestito INPS: inserisci netto, mensilità richieste, numero di rate e età e vedi importo, spese di amministrazione, rata, TAEG e totale da rendere.',
    h1: 'Piccolo prestito INPS: importo, rata e costo reale',
    intro: 'Il piccolo prestito INPS vale da una a quattro mensilità nette e si rende in 12, 24, 36 o 48 rate. Il calcolo mostra la rata, le spese e il TAEG per la tua età.',
    resume: (H) => `Il piccolo prestito è il finanziamento più breve che l’INPS concede agli iscritti alla Gestione unitaria delle prestazioni creditizie e sociali, cioè dipendenti pubblici e pensionati iscritti, e agli iscritti al Fondo credito ex IPOST. L’importo non si sceglie libero: è pari a una, due, tre o quattro mensilità nette di stipendio o pensione. Si restituisce in 12, 24, 36 o 48 rate trattenute alla fonte, al tasso nominale fisso del ${H.pct(H.P.inps.tan_piccolo / 100, 2)}. Dalla somma erogata l’Istituto trattiene le spese di amministrazione, pari allo ${H.pct(H.P.inps.spese_amministrazione, 1)}, e un premio per il Fondo rischi che cresce con l’età: per questo il TAEG pubblicato dall’INPS cambia secondo l’età che avrai alla fine del prestito. Marco, con ${H.eur(V(H).netto)} netti e due mensilità in 24 rate, riceve un prestito di ${H.eur(PP(H, 2, 24).importo)} e paga ${H.eur(PP(H, 2, 24).rata, 2)} al mese, con un TAEG del ${H.pct((TG(H, 24) ?? 0) / 100, 2)}.`,
    faqs: (H) => [
      { q: 'Perché il TAEG del piccolo prestito INPS sale con l’età?', a: 'Oltre agli interessi e alle spese, il prestito sconta un premio per il Fondo rischi dell’INPS. Questo premio dipende dall’età e pesa di più quando l’età alla scadenza è più alta, quindi la stessa somma costa di più a chi finirà di pagare tardi. Le rate restano uguali: il costo in più è trattenuto dalla somma che ricevi.' },
      { q: 'Le spese di amministrazione aumentano la rata del piccolo prestito?', a: `No. La rata si calcola sull’importo lordo al tasso nominale del ${H.pct(H.P.inps.tan_piccolo / 100, 2)}. Le spese, pari allo ${H.pct(H.P.inps.spese_amministrazione, 1)} dell’importo, e il premio del Fondo rischi vengono tolti dalla somma accreditata. Ricevi quindi un po’ meno di quanto restituisci in linea capitale: per questo il TAEG è più alto del TAN.` },
      { q: 'Da pensionato quante mensilità posso chiedere con il piccolo prestito?', a: 'Puoi chiederne da una a quattro, come un dipendente, ma per chi riceve la pensione la rata non può superare il quinto dell’importo netto. Se con quattro mensilità e la durata scelta la rata supera quel limite, l’importo o la durata vanno ridotti o allungati finché la rata rientra nel quinto.' },
      { q: 'Dopo quante rate pagate si può chiedere un nuovo piccolo prestito?', a: `Il rinnovo è ammesso dopo aver pagato ${H.num(H.P.inps.rinnovo_rate_per_anno)} rate per ogni anno di durata: per esempio dieci rate su un prestito in 24. Il nuovo prestito estingue il vecchio e la somma ancora dovuta viene trattenuta da quella erogata. La data esatta la calcola la pagina sul ${H.a('prestito-inpdap', 'rinnovo del prestito ex INPDAP')}.` },
    ],
    body: (H) => `
<h2>Come si calcola la rata del piccolo prestito INPS</h2>
<p>Il calcolatore moltiplica il netto mensile per le mensilità richieste e ottiene l’importo lordo. Su questo applica il tasso nominale del ${H.pct(H.P.inps.tan_piccolo / 100, 2)} con un piano a rate costanti, nel numero di rate scelto. Le spese di amministrazione sono lo ${H.pct(H.P.inps.spese_amministrazione, 1)} dell’importo; il totale delle rate è la rata per il numero di mesi. Il TAEG non viene stimato: è letto dalla tabella dell’Istituto (${H.src('inpsTaeg')}) per la durata e per l’età che avrai all’ultima rata.</p>
${tab(H, true)}
<h2>Chi può chiederlo e quando la tabella non basta</h2>
<p>La domanda è riservata a chi è iscritto alla Gestione unitaria o al Fondo credito ex IPOST; le regole sono nella scheda ufficiale (${H.src('inpsPiccolo')}). La tabella dei TAEG ha un’età minima diversa per ogni durata e si ferma a ${H.num(H.P.inps.taeg.fasce[H.P.inps.taeg.fasce.length - 1])} anni alla scadenza: fuori da questi limiti il calcolatore non mostra un tasso e ti invita a chiedere all’Istituto.</p>
<h2>Quando serve una somma più alta</h2>
<p>Quattro mensilità sono il tetto. Se ti serve di più e hai una spesa documentabile fra quelle ammesse, guarda il ${H.a('prestito-pluriennale-inps', 'prestito pluriennale INPS')}, che dura cinque o dieci anni. Per mettere a confronto il costo con una cessione in banca c’è la pagina sui ${H.a('prestito-dipendenti-pubblici', 'prestiti ai dipendenti pubblici')}.</p>`,
  },
  en: {
    slug: 'inps-small-loan', nav: 'INPS small loan', card: 'What one to four months’ pay brings and what you repay at the INPS rate.',
    title: 'INPS small loan 2026: amount, instalment and APR by age',
    description: 'INPS small loan (piccolo prestito): enter net pay, months requested, instalments and age to see the amount, fee, monthly instalment, APR and the total.',
    h1: 'INPS small loan: amount, instalment and true cost',
    intro: 'The INPS small loan (piccolo prestito) is worth one to four months’ net pay, repaid over 12, 24, 36 or 48 instalments. The tool shows the instalment, fee and APR for your age.',
    resume: (H) => `The small loan is the shortest form of credit that INPS, Italy’s social security institute, grants to members of its Gestione unitaria credit fund, meaning public employees and member pensioners, and to members of the former IPOST credit fund. You do not pick any amount you like: it equals one, two, three or four months of net pay or pension. It is repaid over 12, 24, 36 or 48 instalments deducted at source, at a fixed nominal rate (TAN) of ${H.pct(H.P.inps.tan_piccolo / 100, 2)}. From the sum paid out INPS deducts an administration fee of ${H.pct(H.P.inps.spese_amministrazione, 1)} and a risk fund premium that rises with age, which is why the INPS APR (TAEG) depends on how old you will be when the loan ends. Marco, with ${H.eur(V(H).netto)} net and two months’ pay over 24 instalments, borrows ${H.eur(PP(H, 2, 24).importo)} and pays ${H.eur(PP(H, 2, 24).rata, 2)} a month, at an APR of ${H.pct((TG(H, 24) ?? 0) / 100, 2)}.`,
    faqs: (H) => [
      { q: 'Why does the INPS small loan APR rise with age?', a: 'On top of interest and the fee, the loan carries a premium for the INPS risk fund (Fondo rischi). That premium depends on age and weighs more when the age at the final instalment is higher, so the same sum costs more for someone who will finish paying later. The instalments stay the same: the extra cost comes off the sum you receive.' },
      { q: 'Does the administration fee raise the small loan instalment?', a: `No. The instalment is worked out on the gross amount at the nominal rate of ${H.pct(H.P.inps.tan_piccolo / 100, 2)}. The fee of ${H.pct(H.P.inps.spese_amministrazione, 1)} of the amount and the risk fund premium are taken from the sum credited to you. You therefore receive a little less than the capital you repay, which is why the APR sits above the nominal rate.` },
      { q: 'As a pensioner, how many months’ pay can I ask for?', a: 'You can ask for one to four, like an employee, but for pensioners the instalment cannot exceed one fifth of the net pension. If four months’ pay over the chosen term gives an instalment above that limit, the amount has to come down or the term go up until the instalment fits within one fifth.' },
      { q: 'After how many instalments can I take a new small loan?', a: `Renewal is allowed once you have paid ${H.num(H.P.inps.rinnovo_rate_per_anno)} instalments for each year of the term: ten instalments on a 24-month loan, for instance. The new loan pays off the old one, and the balance still owed is deducted from the new sum. The page on ${H.a('prestito-inpdap', 'renewing an ex-INPDAP loan')} works out the exact date.` },
    ],
    body: (H) => `
<h2>How the INPS small loan instalment is worked out</h2>
<p>The calculator multiplies your net monthly pay by the months requested to get the gross amount. It then applies the nominal rate of ${H.pct(H.P.inps.tan_piccolo / 100, 2)} on a level-payment schedule over the number of instalments chosen. The administration fee is ${H.pct(H.P.inps.spese_amministrazione, 1)} of the amount; the total repaid is the instalment times the number of months. The APR is not estimated: it is read from the official INPS table (${H.src('inpsTaeg')}) for the term and for your age at the last instalment.</p>
${tab(H, false)}
<h2>Who can apply and where the table stops</h2>
<p>Only members of the Gestione unitaria fund or the former IPOST credit fund can apply; the rules are on the official page (${H.src('inpsPiccolo')}). The APR table has a different minimum age for each term and stops at age ${H.num(H.P.inps.taeg.fasce[H.P.inps.taeg.fasce.length - 1])} at the end of the loan: outside those limits the calculator shows no rate and asks you to check with INPS.</p>
<h2>When you need a larger sum</h2>
<p>Four months’ pay is the ceiling. If you need more and have a documented expense among those allowed, look at the ${H.a('prestito-pluriennale-inps', 'INPS multi-year loan')}, which runs five or ten years. To set the cost against a bank assignment, see the page on ${H.a('prestito-dipendenti-pubblici', 'loans for public employees')}.</p>`,
  },
});
