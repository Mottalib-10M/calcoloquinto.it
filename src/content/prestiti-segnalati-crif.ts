/** Prestiti segnalati CRIF : tempi di conservazione nelle centrali rischi private (Codice di condotta SIC, art. 4 e all. 2). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const D0 = '2025-06-15';
const tab = (H: Helpers, it: boolean) => {
  const c = H.P.crif, f1 = H.M.fineSegnalazione(1, D0), f2 = H.M.fineSegnalazione(2, D0), f3 = H.M.fineSegnalazione(3, D0);
  return H.table(
    [it ? 'Che cosa è segnalato' : 'What is recorded', it ? 'Quanto resta' : 'How long it stays', it ? `Se la data è il ${H.date(D0)}` : `If the date is ${H.date(D0)}`],
    it ? [
      [`Ritardo fino a ${c.soglia_rate} rate, poi pagato`, `${c.ritardo_breve_mesi} mesi dalla regolarizzazione`, H.date(f1.fine)],
      [`Ritardo di più di ${c.soglia_rate} rate, poi pagato`, `${c.ritardo_lungo_mesi} mesi dalla regolarizzazione`, H.date(f2.fine)],
      ['Debito non pagato', `${c.insoluto_mesi} mesi dalla scadenza finale, massimo ${c.insoluto_max_mesi / 12} anni`, `${H.date(f3.fine)} (limite ${H.date(f3.max!)})`],
      ['Richiesta di prestito', `${H.num(c.richiesta_giorni)} giorni, ${c.richiesta_rifiutata_giorni} se rifiutata o ritirata`, H.date(H.M.fineRichiesta(D0, false))],
    ] : [
      [`Up to ${c.soglia_rate} payments late, then paid`, `${c.ritardo_breve_mesi} months from the date cleared`, H.date(f1.fine)],
      [`More than ${c.soglia_rate} payments late, then paid`, `${c.ritardo_lungo_mesi} months from the date cleared`, H.date(f2.fine)],
      ['Debt not paid', `${c.insoluto_mesi} months from the final due date, ${c.insoluto_max_mesi / 12} years at most`, `${H.date(f3.fine)} (limit ${H.date(f3.max!)})`],
      ['Loan application', `${H.num(c.richiesta_giorni)} days, ${c.richiesta_rifiutata_giorni} if refused or withdrawn`, H.date(H.M.fineRichiesta(D0, false))],
    ],
    it ? 'Tempi di conservazione nelle centrali rischi private' : 'Retention periods in private credit bureaus', ['l', 'l', 'r']);
};
export default defineGuide({
  id: 'prestiti-segnalati-crif', group: 'crif', order: 11, tool: 'mini', mini: 'crif',
  related: ['cancellazione-crif', 'prestiti-cattivi-pagatori', 'prestito-protestato', 'tassi-di-usura'],
  sources: ['sicCodice'],
  it: {
    slug: 'prestiti-segnalati-crif', nav: 'Segnalazioni CRIF', card: 'La data in cui un ritardo o un debito non pagato sparisce dalla centrale rischi.',
    title: 'Prestiti segnalati CRIF 2026: quando scade la segnalazione',
    description: 'Prestiti segnalati CRIF: scegli tipo di segnalazione e data, e scopri il giorno in cui ritardo, debito non pagato o richiesta escono dalla centrale rischi.',
    h1: 'Prestiti segnalati CRIF: la data in cui la segnalazione si cancella',
    intro: 'Chi ha prestiti segnalati in CRIF vuole sapere una cosa: quando la segnalazione smette di essere visibile. Il calcolatore applica i tempi del codice di condotta alla tua data.',
    resume: (H) => `Le centrali rischi private, chiamate sistemi di informazioni creditizie (SIC), raccolgono i dati sui prestiti delle persone: la più nota è CRIF. I tempi di conservazione sono fissati dal codice di condotta approvato dal Garante per la protezione dei dati personali, non dal singolo finanziatore. Un ritardo di una o due rate, poi pagato, resta visibile ${H.P.crif.ritardo_breve_mesi} mesi dalla regolarizzazione; un ritardo di più rate resta ${H.P.crif.ritardo_lungo_mesi} mesi. Un debito non pagato resta ${H.P.crif.insoluto_mesi} mesi dalla scadenza finale del contratto o dall’ultimo aggiornamento, e comunque mai oltre ${H.P.crif.insoluto_max_mesi / 12} anni da quella scadenza. Anche le richieste di prestito lasciano traccia: ${H.num(H.P.crif.richiesta_giorni)} giorni, ridotti a ${H.P.crif.richiesta_rifiutata_giorni} se la richiesta è rifiutata o ritirata. Il calcolatore prende il tipo di segnalazione e la data di partenza e restituisce il giorno della cancellazione automatica. Se quel giorno è passato e la segnalazione è ancora lì, puoi chiederne la cancellazione al gestore.`,
    faqs: (H) => [
      { q: 'Una richiesta di prestito rifiutata resta visibile nella centrale rischi?', a: `Sì, ma per poco: ${H.P.crif.richiesta_rifiutata_giorni} giorni dalla data della richiesta, contro i ${H.num(H.P.crif.richiesta_giorni)} di una richiesta ancora in istruttoria o accolta. Lo stesso vale se rinunci tu. Molte richieste ravvicinate restano tutte visibili nello stesso periodo: conviene confrontare le offerte prima di presentare domande a più finanziatori.` },
      { q: 'Perché per un debito non pagato il calcolatore mostra due date?', a: `La prima è la cancellazione ordinaria: ${H.P.crif.insoluto_mesi} mesi dalla scadenza finale del contratto o dall’ultimo aggiornamento del dato. La seconda è il limite assoluto: anche se il dato viene aggiornato, non può restare oltre ${H.P.crif.insoluto_max_mesi / 12} anni dalla scadenza. Se il finanziatore continua ad aggiornare, vale comunque il limite massimo.` },
      { q: 'Un ritardo di due rate pesa quanto uno di cinque rate?', a: `No. Il codice distingue in base al numero di rate. Fino a ${H.P.crif.soglia_rate} rate in ritardo, poi pagate, la segnalazione resta ${H.P.crif.ritardo_breve_mesi} mesi dalla regolarizzazione. Oltre ${H.P.crif.soglia_rate} rate resta ${H.P.crif.ritardo_lungo_mesi} mesi. Saldare il ritardo il prima possibile anticipa la data da cui parte il conteggio.` },
      { q: 'La data di cancellazione è passata ma vedo ancora la segnalazione: cosa faccio?', a: 'Chiedi una visura aggiornata, poi scrivi al finanziatore e al gestore della centrale rischi chiedendo la cancellazione del dato scaduto. Se la risposta non arriva o non è adeguata, puoi rivolgerti al Garante per la protezione dei dati personali oppure all’Arbitro bancario finanziario. Allega la visura e le prove della data di pagamento.' },
    ],
    body: (H) => `
<h2>Quanto restano i prestiti segnalati in CRIF e nelle altre centrali</h2>
<p>I tempi vengono da ${H.src('sicCodice')} e valgono per tutte le centrali rischi private. Per un ritardo pagato, la data da inserire è quella in cui hai saldato le rate arretrate. Per un debito non pagato, è la data dell’ultima rata prevista dal contratto. La tabella applica le regole a una stessa data di partenza, per mostrare la differenza tra i casi.</p>
${tab(H, true)}
<h2>Che cosa non cambia il calcolatore</h2>
<p>Il calcolatore non legge la tua visura e non sa se il dato è stato aggiornato: ti dà la data che il codice prevede. La segnalazione indica rate e importi, non un giudizio. Prima della prima segnalazione di un ritardo il finanziatore deve avvisarti: se l’avviso è mancato o è arrivato tardi, controlla con ${H.a('cancellazione-crif', 'la verifica del preavviso')}.</p>
<h2>Segnalazioni e nuove offerte</h2>
<p>Una segnalazione non cambia il limite di legge sui tassi. Se ricevi un’offerta mentre sei segnalato, controlla il TAEG con ${H.a('prestiti-cattivi-pagatori', 'la verifica di usura')}. Il protesto di una cambiale è un registro diverso: vedi ${H.a('prestito-protestato', 'prestito protestato')}.</p>`,
  },
  en: {
    slug: 'credit-bureau-records', nav: 'Credit bureau records', card: 'The date when arrears or an unpaid debt disappear from an Italian credit bureau.',
    title: 'Credit bureau records 2026: when an Italian entry ends',
    description: 'Credit bureau records: pick the type of entry and the date, and see the day when arrears, an unpaid debt or a loan application leave the private credit bureau.',
    h1: 'Credit bureau records: the date your entry is deleted',
    intro: 'If you have loans recorded with an Italian credit bureau such as CRIF, one question matters: when do the credit bureau records stop being visible? The calculator applies the code of conduct to your date.',
    resume: (H) => `Italy’s private credit bureaus, known as credit information systems (sistemi di informazioni creditizie, SIC), hold data on people’s loans: the best known is CRIF. How long they keep it is set by a code of conduct approved by the Data Protection Authority (Garante privacy), not by the individual lender. Arrears of one or two payments, later paid, stay visible for ${H.P.crif.ritardo_breve_mesi} months from the date they were cleared; longer arrears stay for ${H.P.crif.ritardo_lungo_mesi} months. An unpaid debt stays for ${H.P.crif.insoluto_mesi} months from the contract’s final due date or the last update, and never more than ${H.P.crif.insoluto_max_mesi / 12} years from that due date. Loan applications leave a trace too: ${H.num(H.P.crif.richiesta_giorni)} days, cut to ${H.P.crif.richiesta_rifiutata_giorni} if the application is refused or withdrawn. The calculator takes the type of record and the start date and returns the day of automatic deletion. If that day has passed and the record is still there, you can ask the bureau to delete it.`,
    faqs: (H) => [
      { q: 'Does a refused loan application stay visible at the bureau?', a: `Yes, but briefly: ${H.P.crif.richiesta_rifiutata_giorni} days from the application date, against ${H.num(H.P.crif.richiesta_giorni)} for an application still being assessed or accepted. The same applies if you withdraw it yourself. Several applications close together all remain visible in the same period, so it helps to compare offers before applying to several lenders.` },
      { q: 'Why does the calculator show two dates for an unpaid debt?', a: `The first is ordinary deletion: ${H.P.crif.insoluto_mesi} months from the contract’s final due date or the last update of the data. The second is the absolute limit: even if the data keeps being updated, it cannot stay longer than ${H.P.crif.insoluto_max_mesi / 12} years from the due date. If the lender keeps updating, the maximum still applies.` },
      { q: 'Do two late payments weigh as much as five?', a: `No. The code distinguishes by the number of payments. Up to ${H.P.crif.soglia_rate} payments late, then paid, the record stays ${H.P.crif.ritardo_breve_mesi} months from the date cleared. Beyond ${H.P.crif.soglia_rate} payments it stays ${H.P.crif.ritardo_lungo_mesi} months. Clearing the arrears as early as you can brings forward the date the count starts from.` },
      { q: 'The deletion date has passed but the entry is still there: what now?', a: 'Get an up-to-date credit report, then write to the lender and to the credit bureau asking for the expired data to be deleted. If there is no reply, or no adequate one, you can go to the Data Protection Authority or to the Banking and Financial Ombudsman (ABF). Attach the report and proof of the payment date.' },
    ],
    body: (H) => `
<h2>How long credit bureau records stay</h2>
<p>The periods come from ${H.src('sicCodice')} and apply to every private credit bureau. For paid arrears, the date to enter is the day you cleared the overdue payments. For an unpaid debt, it is the date of the last instalment in the contract. The table applies the rules to one start date to show how the cases differ.</p>
${tab(H, false)}
<h2>What the calculator cannot change</h2>
<p>The calculator does not read your credit report and cannot know whether the data has been updated: it gives the date the code provides for. A record states payments and amounts, not a verdict. Before arrears are first recorded, the lender must warn you: if the notice was missing or late, check it with ${H.a('cancellazione-crif', 'the notice check')}.</p>
<h2>Records and new offers</h2>
<p>A record does not change the legal cap on rates. If you receive an offer while you have a record, check the APR with ${H.a('prestiti-cattivi-pagatori', 'the usury check for a loan offer')}. A protested bill sits in a different register: see ${H.a('prestito-protestato', 'protested bill removal')}.</p>`,
  },
});
