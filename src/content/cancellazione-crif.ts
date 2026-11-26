/** Cancellazione CRIF : verifica del preavviso di 15 giorni prima della segnalazione (Codice di condotta SIC, art. 4 c. 6). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const PRE = '2026-03-02';
const tab = (H: Helpers, it: boolean) => {
  const min = H.M.addDays(PRE, H.P.crif.preavviso_giorni);
  return H.table(
    [it ? 'Segnalazione visibile dal' : 'Record visible from', it ? 'Giorni dopo il preavviso' : 'Days after the notice', it ? 'Esito' : 'Result'],
    ['2026-03-12', min, '2026-03-30'].map((d) => {
      const ok = H.M.preavvisoRegolare(PRE, d), g = H.M.jour(d) - H.M.jour(PRE);
      return [H.date(d), String(g), it ? (ok ? 'rispettato' : 'non rispettato: contestabile') : (ok ? 'given in time' : 'not in time: open to challenge')];
    }),
    it ? `Preavviso ricevuto il ${H.date(PRE)}: prima data utile ${H.date(min)}` : `Notice received on ${H.date(PRE)}: earliest date ${H.date(min)}`, ['l', 'r', 'l']);
};
export default defineGuide({
  id: 'cancellazione-crif', group: 'crif', order: 12, tool: 'mini', mini: 'cancellazioneCrif',
  related: ['prestiti-segnalati-crif', 'prestiti-cattivi-pagatori', 'prestito-protestato'],
  sources: ['sicCodice'],
  it: {
    slug: 'cancellazione-crif', nav: 'Cancellazione CRIF', card: 'Il finanziatore ti ha avvisato 15 giorni prima della segnalazione? Verificalo.',
    title: 'Cancellazione CRIF 2026: verifica il preavviso di 15 giorni',
    description: 'Cancellazione CRIF: inserisci la data del preavviso e quella della segnalazione e scopri se i 15 giorni sono stati rispettati e a chi chiedere la cancellazione.',
    h1: 'Cancellazione CRIF: il preavviso è stato regolare?',
    intro: 'La cancellazione CRIF prima del tempo passa spesso da un errore di procedura: il preavviso mancato o tardivo. Il calcolatore confronta la data dell’avviso con quella della segnalazione.',
    resume: (H) => `Prima che un ritardo nei pagamenti compaia per la prima volta in una centrale rischi privata (SIC), la più nota delle quali è CRIF, il finanziatore deve avvisarti. Il codice di condotta dei sistemi di informazioni creditizie, all’articolo 4, fissa il termine: almeno ${H.P.crif.preavviso_giorni} giorni prima che il dato diventi visibile. L’avviso può arrivare anche dentro il sollecito di pagamento, per lettera o per posta certificata. Il calcolatore aggiunge ${H.P.crif.preavviso_giorni} giorni alla data in cui hai ricevuto il preavviso e la confronta con la data da cui la segnalazione risulta nella visura. Se la segnalazione è comparsa prima, il preavviso non è stato rispettato e puoi contestarla. La strada è scritta nel codice: domanda al finanziatore e al gestore della centrale, poi, se la risposta manca o non è adeguata, ricorso al Garante per la protezione dei dati personali o all’Arbitro bancario finanziario. Se il preavviso era regolare, la segnalazione resta per i tempi previsti.`,
    faqs: (H) => [
      { q: 'Il preavviso può essere scritto nel sollecito di pagamento?', a: `Sì. Non serve una lettera separata: l’avviso che il ritardo sarà segnalato può stare nello stesso sollecito con cui il finanziatore ti chiede di pagare. Conta che arrivi almeno ${H.P.crif.preavviso_giorni} giorni prima che il dato sia visibile. Conserva la busta, la ricevuta della posta certificata o il messaggio: la data è la tua prova.` },
      { q: 'Quale data inserisco come inizio della segnalazione?', a: 'Inserisci la data da cui la segnalazione risulta nella visura della centrale rischi privata, che puoi chiedere al gestore. Non usare la data della rata non pagata né quella del sollecito: conta il giorno in cui il dato è diventato visibile ad altri finanziatori. Se la visura non riporta il giorno esatto, chiedilo per iscritto al gestore.' },
      { q: 'A chi mando la richiesta di cancellazione per preavviso mancato?', a: 'Scrivi sia al finanziatore che ha fatto la segnalazione sia al gestore della centrale rischi, allegando il preavviso con la sua data e la visura. Se non rispondono o la risposta non è adeguata, il codice di condotta indica due strade: un reclamo al Garante per la protezione dei dati personali oppure un ricorso all’Arbitro bancario finanziario.' },
      { q: 'Se il preavviso era regolare posso comunque togliere la segnalazione?', a: `Non per questo motivo. Un preavviso arrivato almeno ${H.P.crif.preavviso_giorni} giorni prima rende la segnalazione corretta sotto questo profilo, e il dato resta per i tempi del codice: dipendono dal numero di rate e dalla data in cui hai pagato. Il calcolo di quella scadenza è nella pagina sui prestiti segnalati nelle centrali rischi.` },
    ],
    body: (H) => `
<h2>Cancellazione CRIF per preavviso mancato: come si conta</h2>
<p>La regola è in ${H.src('sicCodice')}, articolo 4: il finanziatore avvisa almeno ${H.P.crif.preavviso_giorni} giorni prima che il primo ritardo diventi visibile. Il calcolatore aggiunge questi giorni alla data in cui hai ricevuto il preavviso e ottiene la prima data utile. Una segnalazione visibile prima di quel giorno non rispetta il termine. La tabella mostra tre segnalazioni dopo lo stesso preavviso.</p>
${tab(H, true)}
<h2>Come chiedere la cancellazione</h2>
<p>Prepara tre documenti: il preavviso con la data di ricezione, la visura con la data della segnalazione e una breve richiesta scritta. Mandala al finanziatore e al gestore. Se entro un tempo ragionevole non c’è una risposta adeguata, puoi presentare reclamo al Garante o ricorso all’Arbitro bancario finanziario, indicando le stesse date.</p>
<h2>Se il preavviso è in regola</h2>
<p>Il dato resta per i tempi del codice e poi si cancella da solo: calcola la data con ${H.a('prestiti-segnalati-crif', 'prestiti segnalati CRIF')}. Nel frattempo, una segnalazione non autorizza tassi oltre la soglia di usura: per un’offerta ricevuta usa ${H.a('prestiti-cattivi-pagatori', 'la verifica dell’offerta')}.</p>`,
  },
  en: {
    slug: 'credit-record-removal', nav: 'Credit record removal', card: 'Did the lender warn you 15 days before recording your arrears? Check it.',
    title: 'Credit record removal 2026: check the 15-day notice rule',
    description: 'Credit record removal: enter the date of the notice and the date of the record, and see whether the 15 days were respected and who to ask to delete the record.',
    h1: 'Credit record removal: was the notice given in time?',
    intro: 'Early credit record removal in Italy often rests on a procedural error: a missing or late notice before your arrears were recorded. The calculator compares the date of the notice with the date of the record.',
    resume: (H) => `Before late payments appear for the first time in an Italian private credit bureau (SIC), the best known being CRIF, the lender must warn you. The code of conduct for credit information systems sets the deadline in article 4: at least ${H.P.crif.preavviso_giorni} days before the data becomes visible. The warning can come within the payment reminder itself, by letter or by certified email (PEC). The calculator adds ${H.P.crif.preavviso_giorni} days to the date you received the notice and compares the result with the date from which the record appears in your credit report. If the record appeared earlier, the notice was not given in time and you can challenge it. The route is set out in the code: a request to the lender and to the bureau, then, if there is no adequate reply, a complaint to the Data Protection Authority (Garante privacy) or an appeal to the Banking and Financial Ombudsman (ABF). If the notice was in order, the record stays for the set periods.`,
    faqs: (H) => [
      { q: 'Can the notice be written into the payment reminder?', a: `Yes. A separate letter is not needed: the warning that the arrears will be recorded can sit in the same reminder in which the lender asks you to pay. What counts is that it arrives at least ${H.P.crif.preavviso_giorni} days before the data becomes visible. Keep the envelope, the certified email receipt or the message: its date is your evidence.` },
      { q: 'Which date do I enter as the start of the record?', a: 'Enter the date from which the record appears in your credit report from the private bureau, which you can request from the bureau itself. Do not use the date of the missed payment or of the reminder: what counts is the day the data became visible to other lenders. If the report does not show the exact day, ask the bureau in writing.' },
      { q: 'Who do I send the deletion request to when notice was missing?', a: 'Write both to the lender that made the record and to the credit bureau, attaching the notice with its date and your credit report. If they do not answer, or the answer is not adequate, the code of conduct gives two routes: a complaint to the Data Protection Authority or an appeal to the Banking and Financial Ombudsman.' },
      { q: 'If the notice was in order, can I still get the record removed?', a: `Not on these grounds. A notice that arrived at least ${H.P.crif.preavviso_giorni} days ahead makes the record correct on this point, and the data stays for the periods in the code: they depend on how many payments were missed and when you paid. The calculation of that date is on the page about credit bureau records.` },
    ],
    body: (H) => `
<h2>Credit record removal for missing notice: how the days are counted</h2>
<p>The rule is in ${H.src('sicCodice')}, article 4: the lender gives notice at least ${H.P.crif.preavviso_giorni} days before the first arrears become visible. The calculator adds those days to the date you received the notice and obtains the earliest permitted date. A record visible before that day misses the deadline. The table shows three records after the same notice.</p>
${tab(H, false)}
<h2>How to ask for deletion</h2>
<p>Gather three documents: the notice with the date you received it, the credit report with the date of the record and a short written request. Send it to the lender and to the bureau. If no adequate answer comes within a reasonable time, you can complain to the Data Protection Authority or appeal to the Banking and Financial Ombudsman, quoting the same dates.</p>
<h2>If the notice was in order</h2>
<p>The data stays for the periods in the code and then deletes itself: work out the date with ${H.a('prestiti-segnalati-crif', 'credit bureau records')}. Meanwhile, a record does not allow rates above the usury cap: for an offer you have received, use ${H.a('prestiti-cattivi-pagatori', 'the usury check for a loan offer')}.</p>`,
  },
});
