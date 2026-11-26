/** Testo della pagina Metodo e fonti (HTML), inserito in src/components/MethodPage.astro prima dell'elenco di strumenti e fonti. Ogni numero viene dai parametri. */
import { helpers } from '../lib/helpers';
import type { Helpers } from '../lib/guide-types';
const v = (H: Helpers) => {
  const P = H.P, y = String(P.year), q = P.quinto, u = P.usura, c = P.crif, x = P.protesto, e = P.esdebitazione;
  return {
    letto: H.date(P.retrieved_at), y, y1: String(P.year + 1), nDecreti: H.num(u.trimestri.length),
    inpsDal: H.date(P.sources.inpsTan.published!),
    asMese: H.eur((P.assegno_sociale.mensile as Record<string, number>)[y], 2), asAnno: H.eur((P.assegno_sociale.annuo as Record<string, number>)[y], 2),
    mult: H.num(u.moltiplicatore, 2), punti: H.num(u.punti), scarto: H.num(u.scarto_max),
    quinto: H.pct(q.frazione, 0), durata: H.num(q.durata_max_mesi), prima: H.pct(q.pign_prima_tetto, 0), dopo: H.pct(q.pign_dopo_tetto, 0), tetto: H.pct(q.tetto_complessivo, 0),
    breve: H.num(c.ritardo_breve_mesi), lungo: H.num(c.ritardo_lungo_mesi), rate: H.num(c.soglia_rate), ins: H.num(c.insoluto_mesi), insMax: H.num(c.insoluto_max_mesi),
    pre: H.num(c.preavviso_giorni), rich: H.num(c.richiesta_giorni), rif: H.num(c.richiesta_rifiutata_giorni),
    reg: H.num(x.registro_anni), canc: H.num(x.cancellazione_mesi), riab: H.num(x.riabilitazione_anni),
    esd: H.num(e.moltiplicatore, 1), scala: e.scala.map((s: number) => H.num(s, Number.isInteger(s) ? 0 : 2)).join('; '), extra: H.num(e.scala_extra, 2), nScala: H.num(e.scala.length),
  };
};
const it = (H: Helpers) => { const p = v(H); return `<p>Ogni calcolo del sito parte da un testo ufficiale. Abbiamo letto le fonti il ${p.letto} e scriviamo qui come le usiamo e dove si fermano.</p>
<h2>Da dove vengono i numeri</h2>
<ul>
<li><strong>Leggi</strong>: DPR 180/1950, codice civile, codice penale, codice di procedura civile, legge 108/1996, decreto-legge 394/2000, legge 77/1955, decreto-legge 381/1995, Testo unico bancario e Codice della crisi d’impresa e dell’insolvenza, nel testo vigente su Normattiva.</li>
<li><strong>Tassi effettivi globali medi (TEGM)</strong>: i ${p.nDecreti} decreti trimestrali del ${p.y} del Ministero dell’economia e delle finanze, pubblicati su dt.mef.gov.it.</li>
<li><strong>INPS</strong>: le schede su piccolo prestito, prestito pluriennale e cessione del quinto della pensione, le tabelle dei tassi in vigore dal ${p.inpsDal} e l’importo dell’assegno sociale ${p.y} (${p.asMese} al mese, ${p.asAnno} l’anno).</li>
<li><strong>Centrali rischi private</strong>: il codice di condotta per i sistemi di informazioni creditizie approvato dal Garante per la protezione dei dati personali.</li>
</ul>
<h2>Come calcoliamo</h2>
<ul>
<li><strong>Rata e capitale</strong>: ammortamento alla francese, a rata costante. Il tasso mensile si ricava in forma composta dal costo annuo effettivo (TAEG).</li>
<li><strong>TAEG di un’offerta</strong>: tasso interno di rendimento tra la somma che ricevi e le rate che paghi, espresso su base annua.</li>
<li><strong>Tasso soglia</strong>: TEGM × ${p.mult} + ${p.punti} punti, senza superare TEGM + ${p.scarto} punti (legge 108/1996, art. 2). Conta la soglia in vigore quando il tasso è pattuito (decreto-legge 394/2000, art. 1). La soglia è mostrata con quattro decimali, come nei decreti.</li>
<li><strong>Quinto cedibile</strong>: il ${p.quinto} del netto, durata fino a ${p.durata} mesi (DPR 180/1950, artt. 1, 5 e 52). Con un pignoramento precedente la cessione si ferma al ${p.prima} del netto meno la quota pignorata; con un pignoramento successivo il creditore prende al massimo il ${p.dopo} del netto meno la quota ceduta (art. 68). Cessione, delega e pignoramenti insieme non superano il ${p.tetto} del netto senza il consenso dell’amministrazione (art. 70).</li>
<li><strong>Centrali rischi</strong>: tempi massimi del codice di condotta (art. 7 e allegato 2). Ritardi poi pagati: ${p.breve} mesi fino a ${p.rate} rate, ${p.lungo} mesi oltre, contati dalla data in cui il pagamento è registrato nella centrale, se nel frattempo non sono registrati altri ritardi. Debiti non pagati: ${p.ins} mesi dalla scadenza del contratto, mai oltre ${p.insMax} mesi. Richieste di credito: al massimo ${p.rich} giorni dalla presentazione, ${p.rif} giorni dalla registrazione dell’esito se rifiutate o ritirate. Preavviso: almeno ${p.pre} giorni dalla spedizione (art. 5, comma 6).</li>
<li><strong>Protesti</strong>: cancellazione se la cambiale è pagata, con interessi e spese, entro ${p.canc} mesi dal protesto (legge 77/1955, art. 4); riabilitazione dopo ${p.riab} anno dal protesto, per chi ha pagato e non ha altri protesti (legge 108/1996, art. 17); senza cancellazione, ${p.reg} anni nel registro dalla data di registrazione (decreto-legge 381/1995, art. 3-bis). Il calcolatore conta dalla data del protesto: l’uscita automatica non avviene prima del giorno indicato.</li>
<li><strong>Esdebitazione dell’incapiente</strong>: il reddito annuo, tolte le spese per produrlo e quanto serve al mantenimento della famiglia, si confronta con la soglia = assegno sociale annuo × ${p.esd} × scala di equivalenza ISEE (${p.scala}; più ${p.extra} per ogni componente oltre i ${p.nScala}).</li>
</ul>
<h2>Limiti</h2>
<ul>
<li>Non abbiamo letto l’importo del trattamento minimo ${p.y}: nel calcolo della pensione è un campo facoltativo che scrivi tu.</li>
<li>I valori ${p.y1} (tassi soglia del primo trimestre, assegno sociale) non erano pubblicati alla data di lettura; li aggiungiamo quando escono.</li>
<li>Non conosciamo la data in cui un protesto o un pagamento è stato registrato: la inserisci tu, oppure il calcolo parte dalla data che conosci e lo dice.</li>
<li>Per l’esdebitazione dell’incapiente la legge non dice come si misura quanto serve al mantenimento della famiglia: nel calcolo è un campo che scrivi tu, e lo valuta il giudice.</li>
<li>Non vediamo il tuo contratto: spese, assicurazioni e clausole particolari possono cambiare il risultato.</li>
<li>Il debito residuo di una cessione in corso è stimato dal piano a rata costante; il conteggio estintivo del finanziatore fa fede.</li>
</ul>
<h2>Che cosa il sito non fa</h2>
<p>Non presta denaro, non mette in contatto con banche, finanziarie o mediatori e non dà consulenza. I risultati sono stime per capire una regola: il contratto e il modulo con le informazioni europee di base sul credito ai consumatori (SECCI), che ricevi prima di firmare, restano i documenti che contano.</p>`; };
const en = (H: Helpers) => { const p = v(H); return `<p>Every calculation on this site starts from an official text. We read the sources on ${p.letto}, and this page sets out how we use them and where they stop.</p>
<h2>Where the figures come from</h2>
<ul>
<li><strong>Statutes</strong>: Presidential Decree 180/1950, the Civil Code, the Criminal Code, the Code of Civil Procedure, Law 108/1996, Decree-Law 394/2000, Law 77/1955, Decree-Law 381/1995, the Consolidated Banking Act and the Insolvency Code, in the version in force on Normattiva.</li>
<li><strong>Average effective global rates (TEGM)</strong>: the ${p.nDecreti} quarterly decrees for ${p.y} of the Ministry of Economy and Finance, published on dt.mef.gov.it.</li>
<li><strong>INPS</strong>: its pages on the small loan, the multi-year loan and pension assignments, the rate tables in force since ${p.inpsDal}, and the ${p.y} social allowance (${p.asMese} a month, ${p.asAnno} a year).</li>
<li><strong>Private credit bureaus</strong>: the code of conduct for credit information systems approved by the Italian Data Protection Authority (Garante per la protezione dei dati personali).</li>
</ul>
<h2>How we calculate</h2>
<ul>
<li><strong>Instalment and amount</strong>: French amortisation, with a level instalment. The monthly rate is derived by compounding from the annual percentage rate (APR, in Italian TAEG).</li>
<li><strong>APR of an offer</strong>: the internal rate of return between the sum you receive and the instalments you pay, expressed yearly.</li>
<li><strong>Usury cap</strong>: TEGM × ${p.mult} + ${p.punti} points, never above TEGM + ${p.scarto} points (Law 108/1996, art. 2). What counts is the cap in force when the rate is agreed (Decree-Law 394/2000, art. 1). The cap is shown to four decimals, as in the decrees.</li>
<li><strong>Assignable fifth</strong>: ${p.quinto} of net pay, for up to ${p.durata} months (Presidential Decree 180/1950, arts 1, 5 and 52). With an earlier garnishment the assignment stops at ${p.prima} of net pay minus the garnished share; with a later one the creditor takes at most ${p.dopo} of net pay minus the assigned share (art. 68). Assignment, delegation and garnishments together may not exceed ${p.tetto} of net pay without the employer’s consent (art. 70).</li>
<li><strong>Credit bureaus</strong>: maximum periods in the code of conduct (art. 7 and annex 2). Arrears later paid: ${p.breve} months for up to ${p.rate} instalments, ${p.lungo} months beyond, counted from the date the payment is recorded at the bureau, provided no further arrears are recorded in the meantime. Unpaid debts: ${p.ins} months from the contract’s due date, never more than ${p.insMax} months. Credit applications: at most ${p.rich} days from the application, ${p.rif} days from when the outcome is recorded if refused or withdrawn. Notice: at least ${p.pre} days from the day it was sent (art. 5(6)).</li>
<li><strong>Protests</strong>: removal if the bill is paid, with interest and costs, within ${p.canc} months of the protest (Law 77/1955, art. 4); rehabilitation ${p.riab} year after the protest, for a debtor who has paid and has no further protest (Law 108/1996, art. 17); without removal, ${p.reg} years in the register from the date of registration (Decree-Law 381/1995, art. 3-bis). The calculator counts from the protest date: automatic exit does not happen before the day shown.</li>
<li><strong>No-assets discharge</strong>: yearly income, less the costs of earning it and what the family needs to live on, is compared with the threshold = yearly social allowance × ${p.esd} × ISEE equivalence scale (${p.scala}; plus ${p.extra} for each member beyond ${p.nScala}).</li>
</ul>
<h2>Limits</h2>
<ul>
<li>We have not read the ${p.y} minimum pension (trattamento minimo): in the pension calculator it is an optional field you fill in.</li>
<li>${p.y1} values (first-quarter usury caps, social allowance) had not been published on the reading date; we add them when they appear.</li>
<li>We do not know the date on which a protest or a payment was recorded: you enter it, or the calculation starts from the date you know and says so.</li>
<li>For the no-assets discharge the law does not say how the family’s living needs are measured: in the calculator it is a field you fill in, and the court assesses it.</li>
<li>We do not see your contract: charges, insurance and special clauses can change the result.</li>
<li>The outstanding balance of a running assignment is estimated from the level-payment schedule; the lender’s payoff statement is what counts.</li>
</ul>
<h2>What the site does not do</h2>
<p>It does not lend money, does not put you in touch with banks, finance companies or brokers, and does not give advice. The results are estimates to help you understand a rule: the contract and the Standard European Consumer Credit Information form (SECCI), which you receive before signing, remain the documents that count.</p>`; };
export const METODO = { it: it(helpers('it')), en: en(helpers('en')) };
