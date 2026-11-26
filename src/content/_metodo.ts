/** Testo della pagina Metodo e fonti (HTML), inserito in src/components/MethodPage.astro prima dell'elenco di strumenti e fonti. */
export const METODO = {
  it: `<p>Ogni calcolo del sito parte da un testo ufficiale. Abbiamo letto le fonti il 26 novembre 2026 e scriviamo qui come le usiamo e dove si fermano.</p>
<h2>Da dove vengono i numeri</h2>
<ul>
<li><strong>Leggi</strong>: DPR 180/1950, codice civile, codice di procedura civile, legge 108/1996, legge 77/1955, Testo unico bancario e Codice della crisi d’impresa e dell’insolvenza, nel testo vigente su Normattiva.</li>
<li><strong>Tassi medi (TEGM)</strong>: i decreti trimestrali del Ministero dell’economia e delle finanze pubblicati su dt.mef.gov.it, dal primo al quarto trimestre 2026.</li>
<li><strong>INPS</strong>: le schede su piccolo prestito, prestito pluriennale e cessione del quinto della pensione, le tabelle dei tassi in vigore dal 1° maggio 2020 e l’importo dell’assegno sociale 2026 (546,24 euro al mese, 7.101,12 euro l’anno).</li>
<li><strong>Centrali rischi private</strong>: il codice di condotta per i sistemi di informazioni creditizie (SIC) approvato dal Garante per la protezione dei dati personali.</li>
</ul>
<h2>Come calcoliamo</h2>
<ul>
<li><strong>Rata e capitale</strong>: ammortamento alla francese, a rata costante. Il tasso mensile si ricava dal TAEG annuo in forma composta.</li>
<li><strong>TAEG di un’offerta</strong>: tasso interno di rendimento tra la somma che ricevi e le rate che paghi, espresso su base annua.</li>
<li><strong>Tasso soglia</strong>: TEGM × 1,25 + 4 punti, senza superare TEGM + 8 punti (legge 108/1996, art. 2). Il confronto si fa con il trimestre della firma.</li>
<li><strong>Quinto cedibile</strong>: un quinto del netto, durata fino a 120 mesi (DPR 180/1950, artt. 1, 5 e 52). Con un pignoramento precedente la cessione si ferma a due quinti meno la quota pignorata; con un pignoramento successivo il creditore prende al massimo metà del netto meno la quota ceduta (art. 68). Cessione, delega e pignoramenti insieme non superano metà del netto senza il consenso dell’amministrazione (art. 70).</li>
<li><strong>Centrali rischi e protesti</strong>: 12 mesi dalla regolarizzazione per ritardi fino a 2 rate, 24 mesi oltre, 36 mesi per i debiti non pagati e mai oltre 5 anni; preavviso di almeno 15 giorni; richieste di credito visibili 180 giorni, 90 se rifiutate o ritirate. Il protesto resta 5 anni nel registro; cancellazione se la cambiale è pagata entro 12 mesi; riabilitazione dopo almeno un anno.</li>
<li><strong>Esdebitazione dell’incapiente</strong>: soglia = assegno sociale annuo × 1,5 × scala di equivalenza ISEE (1; 1,57; 2,04; 2,46; 2,85; più 0,35 per ogni componente oltre il quinto).</li>
</ul>
<h2>Limiti</h2>
<ul>
<li>Non abbiamo letto l’importo del trattamento minimo 2026: nel calcolo della pensione è un campo facoltativo che scrivi tu.</li>
<li>I valori 2027 (tassi soglia del primo trimestre, assegno sociale) non erano pubblicati alla data di lettura; li aggiungiamo quando escono.</li>
<li>La soglia dell’esdebitazione letta come parte di reddito che resta al debitore segue la pratica degli organismi di composizione della crisi, non un testo di legge esplicito.</li>
<li>Non vediamo il tuo contratto: spese, assicurazioni e clausole particolari possono cambiare il risultato.</li>
<li>Il debito residuo di una cessione in corso è stimato dal piano a rata costante; il conteggio estintivo del finanziatore fa fede.</li>
</ul>
<h2>Che cosa il sito non fa</h2>
<p>Non presta denaro, non mette in contatto con banche, finanziarie o mediatori e non dà consulenza. I risultati sono stime per capire una regola e preparare le domande giuste: prima di firmare, leggi il modulo SECCI e il contratto.</p>`,
  en: `<p>Every calculation on this site starts from an official text. We read the sources on 26 November 2026, and this page sets out how we use them and where they stop.</p>
<h2>Where the figures come from</h2>
<ul>
<li><strong>Statutes</strong>: Presidential Decree 180/1950, the Civil Code, the Code of Civil Procedure, Law 108/1996, Law 77/1955, the Consolidated Banking Act and the Insolvency Code, in the version in force on Normattiva.</li>
<li><strong>Average rates (TEGM)</strong>: the quarterly decrees of the Ministry of Economy and Finance published on dt.mef.gov.it, from the first to the fourth quarter of 2026.</li>
<li><strong>INPS</strong>: its pages on the small loan, the multi-year loan and pension assignments, the rate tables in force since 1 May 2020, and the 2026 social allowance (€546.24 a month, €7,101.12 a year).</li>
<li><strong>Private credit bureaus</strong>: the code of conduct for credit information systems (SIC) approved by the Italian Data Protection Authority (Garante privacy).</li>
</ul>
<h2>How we calculate</h2>
<ul>
<li><strong>Instalment and amount</strong>: French amortisation, with a level instalment. The monthly rate is derived from the yearly APR (TAEG) by compounding.</li>
<li><strong>APR of an offer</strong>: the internal rate of return between the sum you receive and the instalments you pay, expressed yearly.</li>
<li><strong>Usury cap</strong>: TEGM × 1.25 + 4 points, never above TEGM + 8 points (Law 108/1996, art. 2). The comparison uses the quarter in which the contract is signed.</li>
<li><strong>Assignable fifth</strong>: one fifth of net pay, for up to 120 months (Presidential Decree 180/1950, arts 1, 5 and 52). With an earlier garnishment the assignment stops at two fifths minus the garnished share; with a later one the creditor takes at most half of net pay minus the assigned share (art. 68). Assignment, delegation and garnishments together may not exceed half of net pay without the employer’s consent (art. 70).</li>
<li><strong>Credit records and protests</strong>: 12 months from settlement for arrears of up to 2 instalments, 24 months beyond, 36 months for unpaid debts and never more than 5 years; at least 15 days’ notice; credit applications visible for 180 days, 90 if refused or withdrawn. A protest stays 5 years in the register; removal if the bill is paid within 12 months; rehabilitation after at least one year.</li>
<li><strong>No-assets discharge</strong>: threshold = yearly social allowance × 1.5 × ISEE equivalence scale (1; 1.57; 2.04; 2.46; 2.85; plus 0.35 for each member beyond the fifth).</li>
</ul>
<h2>Limits</h2>
<ul>
<li>We have not read the 2026 minimum pension (trattamento minimo): in the pension calculator it is an optional field you fill in.</li>
<li>2027 values (first-quarter usury caps, social allowance) had not been published on the reading date; we add them when they appear.</li>
<li>Reading the discharge threshold as the share of income left to the debtor follows the practice of crisis settlement bodies (OCC), not an explicit statutory text.</li>
<li>We do not see your contract: charges, insurance and special clauses can change the result.</li>
<li>The outstanding balance of a running assignment is estimated from the level-payment schedule; the lender’s payoff statement is what counts.</li>
</ul>
<h2>What the site does not do</h2>
<p>It does not lend money, does not put you in touch with banks, finance companies or brokers, and does not give advice. The results are estimates to help you understand a rule and ask the right questions: before signing, read the SECCI form and the contract.</p>`,
};
