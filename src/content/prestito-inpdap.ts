/** Prestito ex INPDAP : data dalla quale si può rinnovare un piccolo prestito o un pluriennale INPS. */
import { defineGuide, type Helpers } from '../lib/guide-types';
import type { DurataInps } from '../lib/engine';
import { P } from '../lib/engine/params';
const PRIMA = P.exemple.valeurs.prima_rata_inps;
const DUR: DurataInps[] = [12, 24, 36, 48, 60, 12 * 10 as DurataInps];
const regola = (it: boolean, d: number) => d <= 48
  ? (it ? `${d / 12 * 5} rate pagate` : `${d / 12 * 5} instalments paid`)
  : (it ? `${d === 60 ? 2 : 4} anni` : `${d === 60 ? 2 : 4} years`);
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Prestito in corso' : 'Current loan', it ? 'Rinnovo dopo' : 'Renewal after', it ? 'Data possibile' : 'Earliest date'],
  DUR.map((d) => [d <= 48 ? (it ? `Piccolo, ${d} rate` : `Small, ${d} instalments`) : (it ? `Pluriennale, ${d} rate` : `Multi-year, ${d} instalments`), regola(it, d), H.date(H.M.rinnovoInps(PRIMA, d))]),
  it ? `Prima rata trattenuta il ${H.date(PRIMA)}, tutte le rate pagate regolarmente` : `First instalment deducted on ${H.date(PRIMA)}, every instalment paid on time`,
  ['l', 'l', 'r']);
export default defineGuide({
  id: 'prestito-inpdap', group: 'inps', order: 18, tool: 'mini', mini: 'inpdap',
  related: ['piccolo-prestito-inps', 'prestito-pluriennale-inps', 'rinnovo-cessione-quinto'],
  sources: ['inpsPiccolo', 'inpsPluriennale', 'dpr180_39'],
  it: {
    slug: 'prestito-inpdap', nav: 'Prestito ex INPDAP', card: 'Da quale data puoi chiedere un nuovo prestito ex INPDAP che estingue quello in corso.',
    title: 'Prestito INPDAP 2026: quando puoi rinnovare il prestito',
    description: 'Prestito ex INPDAP: scegli il prestito in corso, piccolo o pluriennale, e la data della prima rata trattenuta e vedi quando puoi chiederne uno nuovo all’INPS.',
    h1: 'Prestito INPDAP: da quando puoi chiederne uno nuovo',
    intro: 'Il prestito ex INPDAP oggi si chiede all’INPS, e un prestito in corso si può rinnovare solo dopo un certo numero di rate. Il calcolo ti dà la prima data utile.',
    resume: (H) => `Molti dipendenti pubblici cercano ancora il prestito INPDAP, ma oggi questi prestiti si chiedono all’INPS, attraverso la Gestione unitaria delle prestazioni creditizie e sociali. I prestiti agli iscritti, il piccolo prestito e il pluriennale diretto, sono gestiti oggi dalla Gestione unitaria delle prestazioni creditizie e sociali. La domanda che conta, per chi ha già un prestito, è quando si può chiederne uno nuovo. Per il piccolo prestito il rinnovo è possibile dopo aver pagato ${H.num(H.P.inps.rinnovo_rate_per_anno)} rate per ogni anno di durata: dieci rate su un prestito in 24, venti su uno in 48. Per il pluriennale servono ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['60'])} anni dall’inizio se è quinquennale, ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['120'])} se è decennale; chi lo estingue volontariamente prima può chiedere una nuova cessione ${H.num(H.P.quinto.rinnovo_dopo_estinzione_anni)} anno dopo l’estinzione. Il nuovo prestito chiude quello vecchio: il debito residuo viene trattenuto dalla somma erogata e ricevi la differenza. Con la prima rata trattenuta il ${H.date(PRIMA)}, un piccolo prestito in 24 rate si può rinnovare dal ${H.date(H.M.rinnovoInps(PRIMA, 24))}.`,
    faqs: (H) => [
      { q: 'Dove si chiede oggi un prestito ex INPDAP?', a: 'All’INPS, che ha assorbito l’INPDAP. Il nome sopravvive nell’uso comune, ma i prestiti sono quelli della Gestione unitaria delle prestazioni creditizie e sociali e sono riservati ai suoi iscritti: dipendenti pubblici e pensionati iscritti. Possono chiederli anche i dipendenti di Poste Italiane in servizio iscritti al Fondo credito ex IPOST. Chi non è iscritto non può accedervi e resta con i prestiti del mercato.' },
      { q: 'Se rinnovo il prestito ex INPDAP, ricevo l’intero nuovo importo?', a: 'No. Il nuovo prestito estingue quello in corso: l’INPS trattiene dalla nuova somma il debito residuo ancora da pagare, e a te arriva solo la differenza, al netto anche delle spese e del premio del Fondo rischi. Per questo la somma che resta dipende dal residuo del prestito in corso.' },
      { q: 'Una rata saltata sposta la data del rinnovo?', a: 'Per il piccolo prestito sì: la regola INPS conta le rate pagate. Il calcolatore le conta come se fossero state tutte trattenute alla scadenza, mese dopo mese; se una rata non è stata trattenuta, il numero richiesto si raggiunge più tardi e la data slitta degli stessi mesi. Per il pluriennale la regola è un tempo dall’inizio del prestito, non un numero di rate.' },
      { q: 'Ho estinto in anticipo un pluriennale: quando posso rinnovarlo?', a: `Dopo un’estinzione anticipata del pluriennale serve attendere un anno prima di chiedere un nuovo prestito. È la stessa regola che l’articolo 39 del DPR 180/1950 prevede per la cessione del quinto. Il calcolatore parte invece dalla prima rata e ti dà la data per un prestito ancora in corso; per la cessione vedi il ${H.a('rinnovo-cessione-quinto', 'rinnovo della cessione del quinto')}.` },
    ],
    body: (H) => `
<h2>Come si calcola la data di rinnovo del prestito INPDAP</h2>
<p>Il calcolatore parte dalla data della prima rata trattenuta. Per un piccolo prestito aggiunge i mesi necessari a pagare ${H.num(H.P.inps.rinnovo_rate_per_anno)} rate per anno di durata e restituisce il mese dell’ultima rata richiesta. Per un pluriennale aggiunge due o quattro anni alla prima rata. Le regole sono nelle schede ufficiali del ${H.src('inpsPiccolo', 'piccolo prestito')} e del ${H.src('inpsPluriennale', 'pluriennale diretto')}.</p>
${tab(H, true)}
<h2>Perché le regole sono quelle della cessione</h2>
<p>Gli intervalli del pluriennale ricalcano l’articolo 39 del DPR 180/1950 (${H.src('dpr180_39')}), che regola il rinnovo della cessione del quinto: ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['60'])} anni per i prestiti quinquennali, ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['120'])} per i decennali; dopo un’estinzione anticipata consentita, almeno ${H.num(H.P.quinto.rinnovo_dopo_estinzione_anni)} anno. Il piccolo prestito segue invece la regola delle rate pagate. L’INPS conta i termini del pluriennale dall’inizio della cessione; il calcolatore parte dalla prima rata trattenuta.</p>
<h2>Prima di chiedere il nuovo prestito</h2>
<p>Controlla il debito residuo e la somma netta che ti resterà dopo la trattenuta. Per la rata e il TAEG del nuovo prestito usa il calcolo del ${H.a('piccolo-prestito-inps', 'piccolo prestito INPS')} o del ${H.a('prestito-pluriennale-inps', 'prestito pluriennale INPS')}.</p>`,
  },
  en: {
    slug: 'ex-inpdap-loan-renewal', nav: 'Ex-INPDAP loan', card: 'From what date you can apply for a new ex-INPDAP loan that pays off the current one.',
    title: 'INPDAP loan 2026: when you can renew it through INPS',
    description: 'Ex-INPDAP loan renewal: choose your current INPS loan, small or multi-year, and the date of the first instalment deducted to see when you can apply again.',
    h1: 'INPDAP loan: when you can apply for a new one',
    intro: 'An ex-INPDAP loan is now requested from INPS, and a running loan can only be renewed after a set number of instalments. The tool gives you the earliest date.',
    resume: (H) => `Many public employees in Italy still search for an INPDAP loan, but today these loans are applied for at INPS, through its Gestione unitaria credit and welfare fund. Loans to members, the small loan (piccolo prestito) and the direct multi-year loan (pluriennale diretto), are now run by the INPS Gestione unitaria credit fund. The question that matters if you already have one is when you can take a new one. For the small loan, renewal is possible once you have paid ${H.num(H.P.inps.rinnovo_rate_per_anno)} instalments for each year of the term: ten on a 24-month loan, twenty on a 48-month one. For the multi-year loan you need ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['60'])} years from the start on a five-year loan, ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['120'])} on a ten-year one; if you repay it voluntarily before then, you can apply again ${H.num(H.P.quinto.rinnovo_dopo_estinzione_anni)} year after repaying. The new loan closes the old one: the outstanding balance is deducted from the sum paid out and you receive the difference. With the first instalment deducted on ${H.date(PRIMA)}, a 24-instalment small loan can be renewed from ${H.date(H.M.rinnovoInps(PRIMA, 24))}.`,
    faqs: (H) => [
      { q: 'Where do I apply for an ex-INPDAP loan today?', a: 'To INPS, which absorbed INPDAP. The old name lives on in everyday use, but the loans are those of the Gestione unitaria credit fund and are reserved for its members: public employees and member pensioners. Serving Poste Italiane staff in the former IPOST credit fund can apply too. Anyone outside these funds cannot use them and is left with loans on the open market.' },
      { q: 'If I renew an ex-INPDAP loan, do I get the full new amount?', a: 'No. The new loan pays off the current one: INPS deducts the balance still owed from the new sum and you receive only the difference, also net of the fee and the risk fund premium. Before applying it is worth knowing that balance, which you can ask INPS for.' },
      { q: 'Does a missed instalment push back the renewal date?', a: 'For the small loan, yes: the INPS rule counts instalments paid. The calculator counts them as if each one was deducted on time, month after month; if an instalment was not deducted, you reach the required number later and the date moves forward by the same number of months. For the multi-year loan the rule is a period from the start of the loan, not a number of instalments.' },
      { q: 'I paid off a multi-year loan early: when can I apply again?', a: `After early repayment of a multi-year loan you wait one year before applying for a new one. It is the same rule that article 39 of Presidential Decree 180/1950 sets for salary assignment. The calculator instead starts from the first instalment and gives the date for a loan still running; for assignments see ${H.a('rinnovo-cessione-quinto', 'renewing a salary assignment')}.` },
    ],
    body: (H) => `
<h2>How the INPDAP loan renewal date is worked out</h2>
<p>The calculator starts from the date of the first instalment deducted. For a small loan it adds the months needed to pay ${H.num(H.P.inps.rinnovo_rate_per_anno)} instalments per year of term and returns the month of the last instalment required. For a multi-year loan it adds two or four years to the first instalment. The rules are on the official INPS pages for the ${H.src('inpsPiccolo', 'small loan')} and the ${H.src('inpsPluriennale', 'direct multi-year loan')}.</p>
${tab(H, false)}
<h2>Why the rules mirror salary assignment</h2>
<p>The multi-year intervals follow article 39 of Presidential Decree 180/1950 (${H.src('dpr180_39')}), which governs renewal of a salary assignment (cessione del quinto): ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['60'])} years for five-year loans, ${H.num((H.P.inps.rinnovo_pluriennale_anni as Record<string, number>)['120'])} for ten-year ones; after an early repayment that was allowed, at least ${H.num(H.P.quinto.rinnovo_dopo_estinzione_anni)} year. The small loan uses the instalments-paid rule instead, as it lasts four years at most.</p>
<h2>Before you apply for the new loan</h2>
<p>Check the outstanding balance and the net sum left after it is deducted. For the instalment and APR of the new loan use the ${H.a('piccolo-prestito-inps', 'INPS small loan')} or the ${H.a('prestito-pluriennale-inps', 'INPS multi-year loan')} calculator.</p>`,
  },
});
